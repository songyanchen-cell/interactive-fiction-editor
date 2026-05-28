import { useProjectStore } from '@/stores/projectStore';
import { BookOpen, FolderOpen, Sparkles } from 'lucide-react';

export const WelcomeScreen = () => {
  const { createNewProject, resetToSample } = useProjectStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-novel-bg to-white flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl shadow-lg mb-6">
            <span className="text-4xl">📖</span>
          </div>
          <h1 className="text-4xl font-bold text-novel-text mb-4">
            互动小说章节编辑器
          </h1>
          <p className="text-lg text-novel-muted max-w-xl mx-auto">
            创建分支剧情、管理角色变量、可视化大纲结构，让你的互动故事栩栩如生
          </p>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 新建项目 */}
          <button
            onClick={() => {
              const name = prompt('输入项目名称:');
              if (name) createNewProject(name);
            }}
            className="group p-6 bg-white rounded-2xl border border-novel-border shadow-sm hover:shadow-md hover:border-primary-300 transition-all text-left"
          >
            <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-100 transition-colors">
              <Sparkles className="text-primary-600" size={24} />
            </div>
            <h3 className="font-semibold text-novel-text mb-2">新建项目</h3>
            <p className="text-sm text-novel-muted">
              从零开始创建一个全新的互动小说项目
            </p>
          </button>

          {/* 加载示例 */}
          <button
            onClick={resetToSample}
            className="group p-6 bg-white rounded-2xl border border-novel-border shadow-sm hover:shadow-md hover:border-primary-300 transition-all text-left"
          >
            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-100 transition-colors">
              <BookOpen className="text-amber-600" size={24} />
            </div>
            <h3 className="font-semibold text-novel-text mb-2">查看示例</h3>
            <p className="text-sm text-novel-muted">
              探索预置的《失落的宝藏》示例项目
            </p>
          </button>

          {/* 导入项目 */}
          <label className="group p-6 bg-white rounded-2xl border border-novel-border shadow-sm hover:shadow-md hover:border-primary-300 transition-all text-left cursor-pointer">
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const text = await file.text();
                  try {
                    useProjectStore.getState().importProject(text);
                  } catch {
                    alert('导入失败：无效的项目文件');
                  }
                }
              }}
            />
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
              <FolderOpen className="text-green-600" size={24} />
            </div>
            <h3 className="font-semibold text-novel-text mb-2">导入项目</h3>
            <p className="text-sm text-novel-muted">
              从 JSON 文件加载已有的项目数据
            </p>
          </label>
        </div>

        {/* Features */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: '📝', label: '富文本编辑' },
            { icon: '🗺️', label: '可视化大纲' },
            { icon: '🔀', label: '分支剧情' },
            { icon: '🔧', label: '变量系统' },
            { icon: '📦', label: '素材管理' },
            { icon: '📚', label: '版本历史' },
            { icon: '📤', label: '多种导出' },
            { icon: '💾', label: '自动保存' },
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-novel-muted">
              <span>{feature.icon}</span>
              <span>{feature.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
