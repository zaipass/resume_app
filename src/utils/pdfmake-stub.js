/**
 * pdfmake 的占位符 (stub)
 * 在小程序环境中用于替代真实的 pdfmake，避免加载 Node.js 内置模块
 * 此文件仅在小程序构建中使用
 */

module.exports = {
  // 导出一个虚拟的 PdfPrinter 类
  PdfPrinter: class PdfPrinter {
    constructor() {
      throw new Error(
        "PDF generation is not supported in WeChat mini programs. Please use H5 version.",
      );
    }
  },
};

// 导出为默认导出，以支持 ES6 import
module.exports.default = module.exports;
