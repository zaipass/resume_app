import { View, Text, Button } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { useState, useEffect } from "react";
import { listResumes } from "../../services/cloud";
import EmptyState from "../../components/EmptyState";
import NavBar from "../../components/NavBar";
import type { Resume } from "../../types/resume";

export default function IndexPage() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = async () => {
    try {
      const res = await listResumes();
      if (res.code === 0 && res.data) {
        setResumes(res.data as Resume[]);
      }
    } catch (e) {
      // Cloud not initialized in dev mode, silently ignore
    }
    setLoading(false);
  };

  const handleCreate = () => {
    Taro.navigateTo({ url: "/pages/templates/index" });
  };

  const handleOpenResume = (id: string) => {
    Taro.navigateTo({ url: `/pages/editor/index?id=${id}` });
  };

  return (
    <View className="min-h-screen">
      <NavBar title="求职简历在线制作" showBack={false} />

      <View className="mx-3 mt-4 p-8 rounded-3xl bg-white shadow-card text-center">
        <Text className="text-2xl font-bold block mb-2 text-gray-800">
          欢迎使用
        </Text>
        <Text className="text-gray-500 text-sm block mb-6">
          求职简历在线制作，轻松创建专业简历，支持丰富的模板和 AI
          智能优化，助你拿到心仪 offer。
        </Text>
        <View
          className="inline-block px-8 py-3 bg-gray-800 text-white rounded-full font-medium text-sm"
          style="box-shadow: 0 4px 12px rgba(0,0,0,0.15)"
          onClick={handleCreate}
        >
          <Text>制作简历</Text>
        </View>
      </View>

      <View className="mx-3 mt-5">
        <Text className="text-base font-semibold mb-3 block text-gray-800">
          我的简历
        </Text>
        {resumes.length === 0 ? (
          <EmptyState
            text="暂无简历，立即创建一份吧"
            actionText="新建简历"
            onAction={handleCreate}
          />
        ) : (
          resumes.map((r) => (
            <View
              key={r._id}
              className="bg-white p-4 mb-3 rounded-2xl shadow-card flex items-center justify-between"
              onClick={() => handleOpenResume(r._id!)}
            >
              <View>
                <Text className="font-medium text-gray-800 block">
                  {r.title}
                </Text>
                <Text className="text-gray-400 text-xs mt-1">
                  {r.updatedAt
                    ? new Date(r.updatedAt).toLocaleDateString()
                    : ""}{" "}
                  · {r.status === "draft" ? "草稿" : "已生成"}
                </Text>
              </View>
              <Text className="text-gray-500 text-sm font-medium">编辑</Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
}
