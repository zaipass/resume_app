import { View, Text } from "@tarojs/components";
import { useState, useEffect } from "react";
import { getLocalDraft } from "../../utils/storage";
import { normalizeResume } from "../../utils/resume";
import { getTemplateById } from "../../services/cloud";
import NavBar from "../../components/NavBar";
import ResumeRenderer from "../../components/ResumeRenderer";
import type { Resume } from "../../types/resume";
import type { TemplateConfig } from "../../types/template";

export default function PreviewPage() {
  const [resume, setResume] = useState<Resume | null>(null);
  const [templateConfig, setTemplateConfig] = useState<
    TemplateConfig | undefined
  >(undefined);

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
    </View>
  );
}
