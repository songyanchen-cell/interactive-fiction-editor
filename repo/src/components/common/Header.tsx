import { useProjectStore } from '@/stores/projectStore';
import { Save, Plus, RotateCcw, BookOpen, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { Chapter } from '@/types';

export const Header = () => {
  const { 
    project, 
    currentChapter, 
    isDirty, 
    activeTab,
    setActiveTab,
    setCurrentChapter,
    saveProject,
    resetToSample,
    createNewProject,
  } = useProjectStore();
  
  const chapters = project?.chapters || [];

  const [showChapterMenu, setShowChapterMenu] = useState(false);
  const [showProjectMenu, setShowProjectMenu] = useState(false);

  const tabs = [
    { id: 'editor' as const, label: '编辑器', icon: '📝' },
    { id: 'outline' as const, label: '大纲', icon: '🗺️' },
    { id: 'material' as const, label: '素材', icon: '📦' },
    { id: 'version' as const, label: '版本', icon: '📚' },
    { id: 'export' as const, label: '导出', icon: '📤' },
  ];

  return (
    <header className="h-14 bg-white border-b border-novel-border flex items-center px-4">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-6">
        <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
          N
        </div>
        <span className="font-semibold text-novel-text">小说编辑器</span>
      </div>

      {/* Project Selector */}
      <div className="relative mr-4">
        <button
          onClick={() => setShowProjectMenu(!showProjectMenu)}
          className="flex items-center gap-2 px-3 py-1.5 hover:bg-novel-bg rounded-lg text-sm"
        >
          <BookOpen size={16} className="text-novel-muted" />
          <span className="max-w-[120px] truncate">{project?.name || '未命名项目'}</span>
          {isDirty && <span className="w-2 h-2 bg-novel-accent rounded-full" />}
          <ChevronDown size={14} className="text-novel-muted" />
        </button>

        {showProjectMenu && (
          <>
            <div 
              className="fixed inset-0 z-40"
              onClick={() => setShowProjectMenu(false)}
            />
            <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-novel-border py-1 z-50">
              <button
                onClick={() => {
                  const name = prompt('输入项目名称:');
                  if (name) createNewProject(name);
                  setShowProjectMenu(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-novel-bg text-left"
              >
                <Plus size={14} />
                新建项目
              </button>
              <button
                onClick={() => {
                  resetToSample();
                  setShowProjectMenu(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-novel-bg text-left"
              >
                <RotateCcw size={14} />
                加载示例项目
              </button>
              {isDirty && (
                <>
                  <div className="border-t border-novel-border my-1" />
                  <button
                    onClick={() => {
                      saveProject();
                      setShowProjectMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-novel-bg text-left text-primary-600"
                  >
                    <Save size={14} />
                    保存项目
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>

      {/* Chapter Selector */}
      {project && (
        <div className="relative mr-auto">
          <button
            onClick={() => setShowChapterMenu(!showChapterMenu)}
            className="flex items-center gap-2 px-3 py-1.5 hover:bg-novel-bg rounded-lg text-sm"
          >
            <span className="max-w-[150px] truncate">{currentChapter?.title || '选择章节'}</span>
            <ChevronDown size={14} className="text-novel-muted" />
          </button>

          {showChapterMenu && (
            <>
              <div 
                className="fixed inset-0 z-40"
                onClick={() => setShowChapterMenu(false)}
              />
              <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-novel-border py-1 z-50">
                {chapters.map((chapter: Chapter) => (
                  <button
                    key={chapter.id}
                    onClick={() => {
                      setCurrentChapter(chapter);
                      setShowChapterMenu(false);
                    }}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-novel-bg text-left ${
                      currentChapter?.id === chapter.id ? 'bg-primary-50 text-primary-600' : ''
                    }`}
                  >
                    <BookOpen size={14} />
                    {chapter.title}
                  </button>
                ))}
                <div className="border-t border-novel-border my-1" />
                <button
                  onClick={() => {
                    const title = prompt('输入章节标题:');
                    if (title) {
                      useProjectStore.getState().createChapter(title);
                    }
                    setShowChapterMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-novel-bg text-left"
                >
                  <Plus size={14} />
                  新建章节
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Tabs */}
      <nav className="flex items-center gap-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-primary-50 text-primary-600'
                : 'text-novel-muted hover:text-novel-text hover:bg-novel-bg'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>
    </header>
  );
};
