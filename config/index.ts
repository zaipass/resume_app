import { defineConfig, type UserConfigExport } from "@tarojs/cli";
import devConfig from "./dev";
import prodConfig from "./prod";
import { UnifiedWebpackPluginV5 } from "weapp-tailwindcss/webpack";
import path from "path";
import fs from "fs";
import type { Compiler, WebpackPluginInstance } from "webpack";

// Prevent Taro from generating a nested project.config.json inside dist/,
// which conflicts with the root project.config.json in WeChat DevTools.
class CleanupProjectConfigPlugin implements WebpackPluginInstance {
  apply(compiler: Compiler) {
    compiler.hooks.done.tap("CleanupProjectConfigPlugin", () => {
      const dest = path.resolve(__dirname, "../dist/project.config.json");
      if (fs.existsSync(dest)) {
        fs.unlinkSync(dest);
      }
    });
  }
}

// https://taro-docs.jd.com/docs/next/config#defineconfig-辅助函数
export default defineConfig(async (merge, { command, mode }) => {
  const baseConfig: UserConfigExport = {
    projectName: "resume_app",
    date: "2026-5-29",
    designWidth: 375,
    deviceRatio: {
      640: 2.34 / 2,
      750: 1,
      828: 1.81 / 2,
      375: 2 / 1,
    },
    sourceRoot: "src",
    outputRoot: "dist",
    plugins: [],
    defineConstants: {},
    copy: {
      patterns: [],
      options: {},
    },
    framework: "react",
    compiler: "webpack5",
    cache: {
      enable: false,
    },
    mini: {
      postcss: {
        pxtransform: {
          enable: true,
          config: {},
        },
        url: {
          enable: true,
          config: {
            limit: 1024,
          },
        },
        cssModules: {
          enable: false,
          config: {
            namingPattern: "module",
            generateScopedName: "[name]__[local]___[hash:base64:5]",
          },
        },
      },
      webpackChain(chain) {
        chain.merge({
          plugin: {
            cleanupProjectConfig: {
              plugin: CleanupProjectConfigPlugin,
            },
            install: {
              plugin: UnifiedWebpackPluginV5,
              args: [
                {
                  appType: "taro",
                  cssEntries: [path.resolve(__dirname, "../src/tailwind.css")],
                  rem2rpx: true,
                },
              ],
            },
          },
        });
        // 在小程序构建中，将 pdfmake 及其子包标记为 external
        // 这样它们就不会被 Webpack 打包，而是在运行时被跳过
        chain.externals((context, request, callback) => {
          if (request && request.startsWith("pdfmake")) {
            return callback(null, `commonjs2 ${request}`);
          }
          callback();
        });
      },
    },
    h5: {
      publicPath: "/",
      staticDirectory: "static",
      postcss: {
        autoprefixer: {
          enable: true,
          config: {},
        },
        cssModules: {
          enable: false,
          config: {
            namingPattern: "module",
            generateScopedName: "[name]__[local]___[hash:base64:5]",
          },
        },
      },
    },
  };

  if (process.env.NODE_ENV === "development") {
    // 本地开发构建配置（不混淆压缩）
    return merge({}, baseConfig, devConfig);
  }
  // 生产构建配置（默认开启压缩混淆等）
  return merge({}, baseConfig, prodConfig);
});
