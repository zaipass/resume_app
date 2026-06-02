import Taro from "@tarojs/taro";
import type {
  AiOptimizeParams,
  CloudCallResult,
  GeneratePDFParams,
  ProcessPhotoParams,
} from "../../types/cloud";
import { resolveFileSrc, saveLocalFile } from "../../utils/fileStorage";
import { getResumeLocal } from "./resumeStore";

const SIZE_MAP = {
  "one-inch": { width: 295, height: 413 },
  "two-inch": { width: 413, height: 579 },
} as const;

const BG_COLOR_MAP = {
  white: "#FFFFFF",
  blue: "#438EDB",
  red: "#FF0000",
} as const;

type RgbTuple = [number, number, number];

interface Canvas2DContext {
  drawImage(
    image: unknown,
    dx: number,
    dy: number,
    dw: number,
    dh: number
  ): void;
  getImageData(sx: number, sy: number, sw: number, sh: number): ImageData;
  putImageData(imageData: ImageData, dx: number, dy: number): void;
  fillStyle: string;
  fillRect(x: number, y: number, w: number, h: number): void;
  clearRect(x: number, y: number, w: number, h: number): void;
}

// ---- Flood fill helpers ----

function hexToRgb(hex: string): RgbTuple {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!match) return [255, 255, 255];
  return [
    parseInt(match[1], 16),
    parseInt(match[2], 16),
    parseInt(match[3], 16),
  ];
}

const colorDist = (
  r1: number,
  g1: number,
  b1: number,
  r2: number,
  g2: number,
  b2: number
): number => Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);

/**
 * Sample 3×3 patches at all four corners and return the median RGB.
 * This gives a robust estimate of the original background color.
 */
function sampleBgColor(
  data: Uint8ClampedArray,
  width: number,
  height: number
): RgbTuple {
  const corners: Array<[number, number]> = [
    [0, 0],
    [width - 1, 0],
    [0, height - 1],
    [width - 1, height - 1],
  ];
  const samples: RgbTuple[] = [];

  for (const [cx, cy] of corners) {
    const x0 = Math.max(0, cx - 1);
    const y0 = Math.max(0, cy - 1);
    const x1 = Math.min(width - 1, cx + 1);
    const y1 = Math.min(height - 1, cy + 1);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const idx = (y * width + x) * 4;
        samples.push([data[idx], data[idx + 1], data[idx + 2]]);
      }
    }
  }

  const r = samples.map((s) => s[0]).sort((a, b) => a - b);
  const g = samples.map((s) => s[1]).sort((a, b) => a - b);
  const b = samples.map((s) => s[2]).sort((a, b) => a - b);
  const mid = Math.floor(samples.length / 2);
  return [r[mid], g[mid], b[mid]];
}

/**
 * BFS flood fill starting from all edge pixels.
 * Replaces pixels whose Euclidean color distance from bgRef is ≤ threshold.
 * Returns the set of replaced pixel indices (y * width + x).
 */
function floodFill(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  bgRef: RgbTuple,
  targetRgb: RgbTuple,
  threshold: number
): Set<number> {
  const visited = new Set<number>();
  const queue: Array<[number, number]> = [];

  // Seed every edge pixel
  for (let x = 0; x < width; x++) {
    queue.push([x, 0]);
    queue.push([x, height - 1]);
  }
  for (let y = 1; y < height - 1; y++) {
    queue.push([0, y]);
    queue.push([width - 1, y]);
  }

  const [bgR, bgG, bgB] = bgRef;
  const [tR, tG, tB] = targetRgb;
  let head = 0;

  while (head < queue.length) {
    const [x, y] = queue[head++];
    if (x < 0 || x >= width || y < 0 || y >= height) continue;

    const key = y * width + x;
    if (visited.has(key)) continue;

    const idx = key * 4;
    if (
      colorDist(data[idx], data[idx + 1], data[idx + 2], bgR, bgG, bgB) <=
      threshold
    ) {
      data[idx] = tR;
      data[idx + 1] = tG;
      data[idx + 2] = tB;
      visited.add(key);

      queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
  }

  return visited;
}

/**
 * 1 px feather: for every replaced pixel that borders a non-replaced pixel,
 * blend 50% original colour + 50% target colour to soften the edge.
 */
function feather(
  data: Uint8ClampedArray,
  original: Uint8ClampedArray,
  width: number,
  height: number,
  visited: Set<number>,
  targetRgb: RgbTuple
): void {
  const [tR, tG, tB] = targetRgb;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const key = y * width + x;
      if (!visited.has(key)) continue;

      let hasEdge = false;
      for (let dy = -1; dy <= 1 && !hasEdge; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
          if (!visited.has(ny * width + nx)) {
            hasEdge = true;
            break;
          }
        }
      }

      if (hasEdge) {
        const idx = key * 4;
        data[idx] = Math.round((original[idx] + tR) / 2);
        data[idx + 1] = Math.round((original[idx + 1] + tG) / 2);
        data[idx + 2] = Math.round((original[idx + 2] + tB) / 2);
      }
    }
  }
}

export const aiOptimizeLocal = (
  params: AiOptimizeParams
): CloudCallResult<string> => {
  const text = params.text?.trim();
  if (!text) return { code: -1, message: "文本不能为空" };
  return {
    code: -1,
    message: "本地模式暂不支持 AI 优化，请手动编辑内容",
  };
};

export const generatePDFLocal = async (
  params: GeneratePDFParams
): Promise<CloudCallResult<{ fileID: string }>> => {
  const { resumeId } = params;
  if (!resumeId) return { code: -1, message: "缺少 resumeId" };

  const resumeRes = getResumeLocal(resumeId);
  if (resumeRes.code !== 0 || !resumeRes.data) {
    return { code: -1, message: resumeRes.message || "简历不存在" };
  }

  return {
    code: -1,
    message: "本地模式暂不支持 PDF 生成，请使用预览截图或后续接入服务端导出",
  };
};

const drawCoverImage = (
  ctx: Canvas2DContext,
  image: unknown,
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number
) => {
  const scale = Math.max(
    targetWidth / sourceWidth,
    targetHeight / sourceHeight
  );
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  const offsetX = (targetWidth - drawWidth) / 2;
  const offsetY = (targetHeight - drawHeight) / 2;
  ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
};

export const processPhotoLocal = async (
  params: ProcessPhotoParams
): Promise<CloudCallResult<{ fileID: string }>> => {
  const { fileID, size, bgColor } = params;
  if (!fileID) return { code: -1, message: "缺少图片文件" };

  const srcPath = resolveFileSrc(fileID);
  if (!srcPath) return { code: -1, message: "图片不存在" };

  const dimensions = SIZE_MAP[size] || SIZE_MAP["one-inch"];
  const background = BG_COLOR_MAP[bgColor] || BG_COLOR_MAP.white;

  try {
    const imageInfo = await Taro.getImageInfo({ src: srcPath });
    const canvas = Taro.createOffscreenCanvas({
      type: "2d",
      width: dimensions.width,
      height: dimensions.height,
    });
    const ctx = canvas.getContext("2d") as Canvas2DContext;
    if (!ctx) return { code: -1, message: "画布初始化失败" };

    const image = canvas.createImage();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error("图片加载失败"));
      image.src = srcPath;
    });

    // Draw the original photo onto the canvas at target size (cover fill)
    drawCoverImage(
      ctx,
      image,
      imageInfo.width,
      imageInfo.height,
      dimensions.width,
      dimensions.height
    );

    // ---- Edge flood fill background removal ----
    try {
      const imageData = ctx.getImageData(
        0,
        0,
        dimensions.width,
        dimensions.height
      );
      const { data } = imageData;

      const bgRef = sampleBgColor(data, dimensions.width, dimensions.height);
      const targetRgb = hexToRgb(background);

      // Preserve a copy of the original pixel data for feather blending
      const original = new Uint8ClampedArray(data);

      // Threshold of 60 works well for natural photo backgrounds
      const visited = floodFill(
        data,
        dimensions.width,
        dimensions.height,
        bgRef,
        targetRgb,
        60
      );
      feather(
        data,
        original,
        dimensions.width,
        dimensions.height,
        visited,
        targetRgb
      );

      ctx.putImageData(imageData, 0, 0);
    } catch (floodErr) {
      // OffscreenCanvas pixel API not available — fall back to simple overlay
      console.warn(
        "[processPhotoLocal] Flood fill unavailable, using simple overlay:",
        floodErr
      );
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);
      drawCoverImage(
        ctx,
        image,
        imageInfo.width,
        imageInfo.height,
        dimensions.width,
        dimensions.height
      );
    }

    const temp = await Taro.canvasToTempFilePath({
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      canvas: canvas as any,
      fileType: "jpg",
      quality: 0.95,
      destWidth: dimensions.width,
      destHeight: dimensions.height,
    });

    const saved = await saveLocalFile(temp.tempFilePath, "photo", {
      name: `证件照-${size}`,
      ext: "jpg",
    });

    return { code: 0, data: { fileID: saved.id }, message: "处理成功" };
  } catch (err) {
    console.error("[processPhotoLocal]", err);
    return { code: -1, message: "证件照处理失败" };
  }
};
