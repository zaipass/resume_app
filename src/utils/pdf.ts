import Taro from "@tarojs/taro";
import type { Resume } from "../types/resume";
import type { TemplateConfig } from "../types/template";

/**
 * 前端生成 PDF
 * H5 环境使用 pdfmake 库
 * 小程序环境回退到云函数
 */
export const generatePDFFrontend = async (
  resume: Resume,
  templateConfig?: TemplateConfig,
) => {
  // 检查运行环境 - Taro 在编译时会替换 process.env.TARO_ENV
  const isH5 = process.env.TARO_ENV === "h5";

  if (!isH5) {
    // 小程序环境：不加载 pdfmake，直接返回
    Taro.showToast({
      title: "小程序请在 H5 版本中使用此功能",
      icon: "none",
      duration: 2000,
    });
    return null;
  }

  // 仅在 H5 中执行 PDF 生成
  return generatePDFWithPdfmake(resume, templateConfig);
};

/**
 * 使用 pdfmake 生成 PDF（仅 H5 环境）
 */
const generatePDFWithPdfmake = async (
  resume: Resume,
  templateConfig?: TemplateConfig,
) => {
  try {
    // 仅在 H5 环境中动态导入 pdfmake
    // 小程序环境会在 generatePDFFrontend 中提前返回，不会执行这个函数
    let PdfPrinter: any;
    let pdfFonts: any;

    try {
      const printerModule = await import("pdfmake/src/printer");
      PdfPrinter = printerModule.default || printerModule;

      const fontsModule = await import("pdfmake/build/vfs_fonts");
      pdfFonts = fontsModule;
    } catch (importErr) {
      console.error("Failed to import pdfmake:", importErr);
      throw new Error(
        "PDF generation library not available. Please use H5 version.",
      );
    }

    // 初始化字体
    const docGenerator = new PdfPrinter({
      Roboto: {
        normal: pdfFonts.pdfMake.vfs["Roboto-Regular.ttf"],
        bold: pdfFonts.pdfMake.vfs["Roboto-Medium.ttf"],
        italics: pdfFonts.pdfMake.vfs["Roboto-Italic.ttf"],
        bolditalics: pdfFonts.pdfMake.vfs["Roboto-MediumItalic.ttf"],
      },
    });

    const config = templateConfig || {
      primaryColor: "#1d4ed8",
      fontFamily: "Roboto",
      layout: "single-column" as const,
      spacing: 8,
      fontSize: 11,
    };

    // 构建 PDF 文档内容
    const pdfContent = buildPDFContent(resume, config);
    const docDefinition = buildDocDefinition(pdfContent, config);

    // 生成 PDF
    return new Promise((resolve, reject) => {
      const pdfDoc = docGenerator.createPdfKitDocument(docDefinition);
      const chunks: Uint8Array[] = [];

      pdfDoc.on("data", (chunk: Uint8Array) => {
        chunks.push(chunk);
      });

      pdfDoc.on("end", () => {
        const pdfBuffer = Buffer.concat(chunks);
        const blob = new Blob([pdfBuffer], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        resolve({ url, blob });
      });

      pdfDoc.on("error", (err: Error) => {
        reject(err);
      });

      pdfDoc.end();
    });
  } catch (err) {
    console.error("PDF generation error:", err);
    throw err;
  }
};

/**
 * 构建 PDF 文档内容
 */
const buildPDFContent = (resume: Resume, config: TemplateConfig) => {
  const { basicInfo, modules } = resume;
  const sorted = [...modules].sort((a, b) => a.order - b.order);

  const content: any[] = [
    {
      text: resume.title || basicInfo.name || "个人简历",
      style: "header",
    },
    {
      text: basicInfo.name || "",
      style: "name",
      color: config.primaryColor,
    },
    {
      text: [
        basicInfo.age && `${basicInfo.age}岁`,
        basicInfo.gender,
        basicInfo.location,
      ]
        .filter(Boolean)
        .join(" · "),
      style: "subtitle",
    },
    {
      text: [basicInfo.phone, basicInfo.email].filter(Boolean).join(" | "),
      style: "subtitle",
    },
    { text: "", margin: [0, 5, 0, 0] },
  ];

  // 添加模块内容
  sorted.forEach((mod) => {
    content.push({
      text: mod.title || "",
      style: "sectionHeader",
      color: config.primaryColor,
    });

    // 处理数组字段（教育经历、工作经历等）
    if (Array.isArray(mod.fields)) {
      mod.fields.forEach((item) => {
        if (typeof item === "object" && item !== null) {
          const line = Object.values(item)
            .filter((v) => v !== undefined && v !== null && v !== "")
            .join(" | ");
          if (line) {
            content.push({
              text: line,
              margin: [0, 2, 0, 6],
              fontSize: config.fontSize,
            });
          }
        } else if (typeof item === "string" && item) {
          content.push({
            text: item,
            margin: [0, 2, 0, 2],
            fontSize: config.fontSize,
          });
        }
      });
    } else if (typeof mod.fields === "object" && mod.fields !== null) {
      // 处理单个对象字段
      Object.entries(mod.fields).forEach(([, val]) => {
        if (val && typeof val === "string") {
          if (val.length > 80) {
            content.push({
              text: val,
              margin: [0, 2, 0, 6],
              lineHeight: 1.5,
              fontSize: config.fontSize,
            });
          } else {
            content.push({
              text: val,
              margin: [0, 2, 0, 2],
              fontSize: config.fontSize,
            });
          }
        }
      });
    }

    content.push({ text: "", margin: [0, 3, 0, 0] });
  });

  return content;
};

/**
 * 构建完整的 PDF 文档定义
 */
const buildDocDefinition = (content: any[], config: TemplateConfig) => {
  return {
    pageSize: "A4",
    pageMargins: [40, 40, 40, 40],
    defaultStyle: {
      font: config.fontFamily || "Roboto",
      fontSize: config.fontSize || 11,
      lineHeight: 1.5,
    },
    content,
    styles: {
      header: {
        fontSize: 22,
        bold: true,
        margin: [0, 0, 0, 10],
        alignment: "center" as const,
      },
      name: {
        fontSize: 18,
        bold: true,
        margin: [0, 0, 0, 4],
      },
      subtitle: {
        fontSize: 10,
        color: "#666",
        margin: [0, 0, 0, 2],
      },
      sectionHeader: {
        fontSize: 14,
        bold: true,
        margin: [0, 10, 0, 4],
        decoration: "underline",
      },
    },
  };
};

/**
 * 下载 PDF 文件
 */
export const downloadPDF = (blob: Blob, filename: string = "resume.pdf") => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
