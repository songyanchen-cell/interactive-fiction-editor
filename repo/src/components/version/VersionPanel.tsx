import { useState } from 'react';
import { useProjectStore } from '@/stores/projectStore';
import { formatDate, formatRelativeTime } from '@/utils/helpers';
import { Plus, RotateCcw, Trash2, Clock, GitBranch, ChevronRight, X, Save } from 'lucide-react';

export const VersionPanel = () => {
  const { 
    project, 
    currentChapter, 
    createVersion, 
    restoreVersion, 
    deleteVersion 
  } = useProjectStore();

  const [isCreating, setIsCreating] = useState(false);
  const [versionName, setVersionName] = useState('');
  const [versionDescription, setVersionDescription] = useState('');
  const [expandedVersion, setExpandedVersion] = useState<string | null>(null);

  const chapterVersions = project?.versions.filter(v => v.chapterId === currentChapter?.id) || [];

  const handleCreateVersion = () => {
    if (!versionName.trim()) return;
    createVersion(versionName.trim(), versionDescription.trim());
    setVersionName('');
    setVersionDescription('');
    setIsCreating(false);
  };

  const handleRestore = (versionId: string) => {
    if (confirm('确定要恢复到此版本吗？当前内容将被覆盖。')) {
      restoreVersion(versionId);
    }
  };

  if (!currentChapter) {
    return (
      <div className="h-full flex items-center justify-center text-novel-muted">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <p>请选择一个章节</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex">
      {/* 左侧版本列表 */}
      <div className="w-96 border-r border-novel-border flex flex-col bg-novel-bg/30">
        {/* 头部 */}
        <div className="p-4 border-b border-novel-border bg-white">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium">版本历史</h3>
            <button
              onClick={() => setIsCreating(true)}
              className="flex items-center gap-1 px-3 py-1.5 bg-primary-500 text-white rounded-lg text-sm hover:bg-primary-600"
            >
              <Plus size={14} />
              保存版本
            </button>
          </div>
          <p className="text-xs text-novel-muted">
            当前章节共有 {chapterVersions.length} 个历史版本
          </p>
        </div>

        {/* 版本列表 */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {chapterVersions.length === 0 ? (
            <div className="text-center py-8 text-novel-muted">
              <Clock size={32} className="mx-auto mb-2 opacity-50" />
              <p>暂无版本历史</p>
              <p className="text-sm mt-1">保存一个版本来记录当前进度</p>
            </div>
          ) : (
            chapterVersions
              .sort((a, b) => b.createdAt - a.createdAt)
              .map((version, index) => (
                <div
                  key={version.id}
                  className="bg-white rounded-lg border border-novel-border overflow-hidden"
                >
                  <div
                    onClick={() => setExpandedVersion(expandedVersion === version.id ? null : version.id)}
                    className="p-3 cursor-pointer hover:bg-novel-bg/50"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-sm font-medium">
                          {chapterVersions.length - index}
                        </div>
                        {index < chapterVersions.length - 1 && (
                          <div className="w-0.5 h-full bg-novel-border mt-1" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{version.name}</div>
                        <div className="text-xs text-novel-muted mt-0.5">
                          {formatRelativeTime(version.createdAt)}
                        </div>
                        {version.description && (
                          <div className="text-xs text-novel-muted mt-1 line-clamp-2">
                            {version.description}
                          </div>
                        )}
                      </div>
                      <ChevronRight 
                        size={16} 
                        className={`text-novel-muted transition-transform ${
                          expandedVersion === version.id ? 'rotate-90' : ''
                        }`}
                      />
                    </div>
                  </div>

                  {expandedVersion === version.id && (
                    <div className="px-3 pb-3 border-t border-novel-border bg-novel-bg/30">
                      <div className="pt-3 space-y-2">
                        <div className="text-xs text-novel-muted">
                          <span className="font-medium">节点数:</span> {version.data.nodes.length}
                        </div>
                        <div className="text-xs text-novel-muted">
                          <span className="font-medium">创建时间:</span> {formatDate(version.createdAt)}
                        </div>
                        
                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={() => handleRestore(version.id)}
                            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-primary-50 text-primary-600 rounded-lg text-xs hover:bg-primary-100"
                          >
                            <RotateCcw size={12} />
                            恢复此版本
                          </button>
                          <button
                            onClick={() => deleteVersion(version.id)}
                            className="px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
          )}
        </div>
      </div>

      {/* 右侧：创建版本表单或详情 */}
      <div className="flex-1 bg-white p-6">
        {isCreating ? (
          <div className="max-w-lg mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium">保存新版本</h3>
              <button
                onClick={() => setIsCreating(false)}
                className="p-2 hover:bg-novel-bg rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-novel-text mb-2">
                  版本名称 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={versionName}
                  onChange={(e) => setVersionName(e.target.value)}
                  placeholder="例如：初稿、添加分支、最终版..."
                  className="w-full p-3 border border-novel-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-novel-text mb-2">
                  版本描述
                </label>
                <textarea
                  value={versionDescription}
                  onChange={(e) => setVersionDescription(e.target.value)}
                  placeholder="描述此版本的主要变更..."
                  rows={4}
                  className="w-full p-3 border border-novel-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="p-4 bg-novel-bg/50 rounded-lg">
                <div className="text-sm font-medium text-novel-text mb-2">即将保存的内容：</div>
                <div className="space-y-1 text-sm text-novel-muted">
                  <div>节点数量: {currentChapter.nodes.length}</div>
                  <div>连接数量: {currentChapter.edges.length}</div>
                  <div>变量数量: {currentChapter.variables.length}</div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleCreateVersion}
                  disabled={!versionName.trim()}
                  className="flex-1 flex items-center justify-center gap-2 p-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save size={18} />
                  保存版本
                </button>
                <button
                  onClick={() => setIsCreating(false)}
                  className="px-6 py-3 border border-novel-border rounded-lg text-novel-text hover:bg-novel-bg"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-novel-muted">
            <div className="text-center">
              <GitBranch size={48} className="mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium text-novel-text mb-2">版本管理</h3>
              <p>保存版本可以随时回到之前的创作状态</p>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex items-center gap-2 justify-center">
                  <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-medium">1</div>
                  <span>点击"保存版本"记录当前进度</span>
                </div>
                <div className="flex items-center gap-2 justify-center">
                  <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-medium">2</div>
                  <span>在左侧查看所有历史版本</span>
                </div>
                <div className="flex items-center gap-2 justify-center">
                  <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-medium">3</div>
                  <span>随时恢复到任意版本</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
