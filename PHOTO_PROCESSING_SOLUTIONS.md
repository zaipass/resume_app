# 证件照处理优化方案

## 🔍 当前问题分析

### 1. **环境变量缺失**

```javascript
// 📍 cloud/processPhoto/index.js
const API_KEY = process.env.PHOTO_API_KEY;
const REMOVE_BG_URL = process.env.PHOTO_API_URL;

if (!API_KEY || !REMOVE_BG_URL) {
  // 功能不可用
}
```

**现状**：没有配置这两个环境变量，AI 背景移除功能无法工作

---

## ✅ 解决方案

### 方案 A：配置第三方 API（推荐专业应用）

如需真实的 AI 背景移除功能：

**1. 选择 API 提供商**

- [remove.bg](https://www.remove.bg/api) - 最流行，准确度高
- [Hugging Face](https://huggingface.co/models?task=image-segmentation)
- [百度云](https://cloud.baidu.com/product/ocr/general) - 国内服务

**2. WeChat DevTools 中配置**

```
云开发 → 环境 → 环境变量 → 新增

PHOTO_API_URL = https://api.remove.bg/v1.0/removebg
PHOTO_API_KEY = your_api_key_here
```

**3. 修改云函数代码**

```javascript
// cloud/processPhoto/index.js
const API_KEY = process.env.PHOTO_API_KEY;
const REMOVE_BG_URL = process.env.PHOTO_API_URL;

if (!API_KEY || !REMOVE_BG_URL) {
  console.warn("未配置 AI 背景移除，仅进行尺寸调整");
  // 继续执行尺寸调整，不中断
}
```

---

### 方案 B：本地开源方案（推荐当前项目）

使用开源库代替第三方 API，无需额外成本。

#### **Option 1：使用 OpenCV + Node.js**

```bash
# cloud/processPhoto/package.json
{
  "dependencies": {
    "wx-server-sdk": "latest",
    "sharp": "^0.32.0",
    "opencv4nodejs": "^6.0.0"  # 新增
  }
}
```

```javascript
// cloud/processPhoto/index.js
const cv = require("opencv4nodejs");

// 简单的背景移除（基于颜色分割）
const removeBackgroundLocal = async (imageBuffer) => {
  const mat = cv.imdecode(imageBuffer);
  const hsv = cv.cvtColor(mat, cv.COLOR_BGR2HSV);

  // 提取前景（简单方案）
  const mask = cv.inRange(hsv, cv.Vec(0, 0, 0), cv.Vec(180, 255, 100));
  const result = cv.bitwise_and(mat, mat, mask);

  return cv.imencode(".jpg", result);
};
```

**优点**：完全免费，本地处理，隐私友好
**缺点**：准确度不如 AI，需要调参

---

#### **Option 2：使用 Python 版本（最简单）**

如果云函数支持 Python（部分云平台支持），可用 `rembg` 库：

```python
# cloud/processPhoto/index.py
from rembg import remove
from PIL import Image
import io

def handler(event, context):
    image = Image.open(io.BytesIO(event['image_buffer']))
    output = remove(image)
    return io.BytesIO(output).getvalue()
```

**优点**：最佳准确度，代码简洁
**缺点**：云函数需支持 Python

---

### 方案 C：前端本地处理（最新推荐）

**使用浏览器 AI 模型**（H5 环境），无需后端处理。

```bash
npm install @imgly/background-removal
```

```typescript
// src/pages/photo/index.tsx
import { removeBackground } from "@imgly/background-removal";

const handleProcessFrontend = async (imagePath: string) => {
  const image = await fetch(imagePath);
  const blob = await image.blob();

  // 本地处理，无需上传
  const result = await removeBackground(blob);

  // 调整尺寸
  const resized = await resizeImage(result, dimensions);

  return resized;
};
```

**优点**：

- ✅ 无需云函数或 API
- ✅ 速度快（本地处理）
- ✅ 隐私安全（不上传）
- ✅ 离线可用

**缺点**：

- H5 环境专属
- 小程序需降级

---

## 📋 当前项目推荐方案

### 短期（立即可用）✅

1. **禁用 AI 背景移除**（暂时）
2. **只提供尺寸调整 + 底色功能**
3. **显示"仅支持尺寸调整"的提示**

**修改代码**：

```javascript
// cloud/processPhoto/index.js
exports.main = async (event) => {
  const { fileID, size, bgColor } = event;

  try {
    // 1. 下载原始图片
    const downloadRes = await cloud.downloadFile({ fileID });
    let processedBuffer = downloadRes.fileContent;

    // 2. 跳过 AI 背景移除
    // if (API_KEY && REMOVE_BG_URL) { ... } 改为：
    if (false) {
      // 临时禁用
      // 后续再启用
    }

    // 3. 直接调整尺寸 + 背景色
    const sharp = require("sharp");
    const dimensions = SIZE_MAP[size] || SIZE_MAP["one-inch"];
    const bgRgb = BG_COLOR_MAP[bgColor] || BG_COLOR_MAP.white;

    processedBuffer = await sharp(processedBuffer)
      .resize(dimensions.width, dimensions.height, {
        fit: "cover",
        position: "center",
      })
      .flatten({ background: bgRgb })
      .jpeg({ quality: 95 })
      .toBuffer();

    // 4. 上传结果
    const uploadRes = await cloud.uploadFile({
      cloudPath: `photos/processed/${Date.now()}-${size}.jpg`,
      fileContent: processedBuffer,
    });

    return { code: 0, data: { fileID: uploadRes.fileID }, message: "处理成功" };
  } catch (err) {
    console.error("processPhoto error:", err);
    return { code: -1, message: "证件照处理失败" };
  }
};
```

### 中期（推荐）🌟

采用 **方案 B + Option 1**（OpenCV）或 **方案 C**（前端处理）

### 长期（专业应用）

集成 **remove.bg API**，提供最佳用户体验

---

## 🛠️ 快速实施步骤

### Step 1：禁用 AI 背景移除

```bash
# 编辑云函数
vim cloud/processPhoto/index.js
# 修改第 44 行：if (false) { 而不是 if (API_KEY && REMOVE_BG_URL) {
```

### Step 2：重新部署云函数

```bash
# WeChat DevTools
右键 cloud/processPhoto → 上传并部署
```

### Step 3：更新前端提示

```typescript
// src/pages/photo/index.tsx
// 在尺寸/底色选项下方添加：
<Text className="text-xs text-gray-500 mt-2">
  💡 当前仅支持尺寸调整和底色设置
</Text>
```

### Step 4：后续启用 AI（可选）

当配置好 API 后，修改云函数并重新部署即可

---

## 📊 对比表

| 方案             | 成本    | 准确度     | 速度    | 维护    | 推荐        |
| ---------------- | ------- | ---------- | ------- | ------- | ----------- |
| A: remove.bg API | 💰 付费 | ⭐⭐⭐⭐⭐ | 🐢 慢   | 📋 简单 | 企业版      |
| B1: OpenCV       | 🆓 免费 | ⭐⭐⭐     | ⚡ 快   | 🔧 中等 | 中小型      |
| B2: Python rembg | 🆓 免费 | ⭐⭐⭐⭐   | 🐢 中等 | 📋 简单 | **推荐**    |
| C: 前端处理      | 🆓 免费 | ⭐⭐⭐⭐   | ⚡ 快   | 📋 简单 | **最佳**    |
| 当前 (仅尺寸)    | 🆓 免费 | -          | ⚡ 快   | 📋 简单 | 临时方案 ✅ |

---

## 🎯 总结

**现在你可以**：

1. ✅ 使用尺寸调整 + 底色功能（立即可用）
2. ✅ 未来轻松升级到 AI 背景移除

**建议**：

- 短期：保持当前方案，提示用户功能限制
- 中期：评估是否需要 AI 功能，选择方案 B 或 C
- 长期：集成专业 API（方案 A）

---

## 📚 相关文档

- 云函数代码：[cloud/processPhoto/index.js](cloud/processPhoto/index.js)
- 前端代码：[src/pages/photo/index.tsx](src/pages/photo/index.tsx)
- 类型定义：[src/types/cloud.ts](src/types/cloud.ts)
