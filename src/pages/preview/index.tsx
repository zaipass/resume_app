import { View, Text } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { useState, useEffect } from "react";
import { getLocalDraft } from "../../utils/storage";
import { normalizeResume } from "../../utils/resume";
import { generatePDF, getTemplateById } from "../../services/cloud";
import { generatePDFFrontend, downloadPDF } from "../../utils/pdf";
import NavBar from "../../components/NavBar";
import ResumeRenderer from "../../components/ResumeRenderer";
import type { Resume } from "../../types/resume";
import type { TemplateConfig } from "../../types/template";

export default function PreviewPage() {
  const [resume, setResume] = useState<Resume | null>(null);
  const [templateConfig, setTemplateConfig] = useState<
    TemplateConfig | undefined
  >(undefined);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    const draft = getLocalDraft();
    if (draft) {
      try {
        setResume(normalizeResume(draft));
        if (draft.templateId && draft.templateId !== "default") {
          getTemplateById(draft.templateId)
            .then((res) => {
              if (res.code === 0 && res.data) {
                setTemplateConfig(res.data.config);
              }
            })
            .catch(() => {});
        }
      } catch (e) {
        console.error("[Preview] failed to load draft:", e);
      }
    }
  }, []);

  const handleGeneratePDF = async () => {
    if (!resume) {
      Taro.showToast({ title: "请先编辑简历", icon: "none" });
      return;
    }

    setGenerating(true);
    try {
      // 尝试前端生成 PDF（H5 环境）
      const result = await generatePDFFrontend(resume, templateConfig);
      setGenerating(false);

      if (result) {
        // H5 环境：直接下载
        downloadPDF(result.blob, `${resume.title || "resume"}.pdf`);
        Taro.showToast({ title: "生成成功！", icon: "success" });
      } else if (resume._id) {
        // 小程序环境：降级到云函数
        const res = await generatePDF({ resumeId: resume._id });
        if (res.code === 0 && res.data) {
          const fileInfo = await Taro.cloud.downloadFile({
            fileID: res.data.fileID,
          });
          Taro.openDocument({
            filePath: fileInfo.tempFilePath,
            fileType: "pdf",
          });
          Taro.showToast({ title: "生成成功！", icon: "success" });
        } else {
          Taro.showToast({ title: res.message || "生成失败", icon: "none" });
        }
      }
    } catch (e) {
      setGenerating(false);
      console.error("PDF generation error:", e);
      Taro.showToast({ title: "PDF 生成失败，请重试", icon: "none" });
    }
  };

  if (!resume) {
    return (
      <View className="min-h-screen">
        <NavBar title="简历预览" />
        <View className="p-10 text-center">
          <Text className="text-gray-400">暂无简历数据，请先编辑简历</Text>
        </View>
      </View>
    );
  }

  return (
    <View className="min-h-screen">
      <NavBar title="简历预览" />
      <View className="py-3">
        <ResumeRenderer resume={resume} templateConfig={templateConfig} />
      </View>
      <View className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-3">
        <View
          className="w-full text-white text-center rounded-full py-3 font-medium bg-coral-500"
          style="box-shadow: 0 4px 12px rgba(255,107,74,0.3)"
          onClick={handleGeneratePDF}
        >
          <Text>{generating ? "生成中..." : "生成 PDF"}</Text>
        </View>
      </View>
    </View>
  );
}
