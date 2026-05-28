import { useProjectStore } from '@/stores/projectStore';
import { useAutoSave } from '@/hooks/useAutoSave';
import { Header } from '@/components/common/Header';
import { WelcomeScreen } from '@/components/common/WelcomeScreen';
import { OutlinePanel } from '@/components/outline/OutlinePanel';
import { MaterialPanel } from '@/components/material/MaterialPanel';
import { VersionPanel } from '@/components/version/VersionPanel';
import { ExportPanel } from '@/components/export/ExportPanel';
import './index.css';

function App() {
  const { project, activeTab } = useProjectStore();

  // 自动保存
  useAutoSave(30000);

  // 如果没有项目，显示欢迎界面
  if (!project) {
    return <WelcomeScreen />;
  }

  return (
    <div className="h-screen flex flex-col bg-novel-bg">
      <Header />
      
      <main className="flex-1 overflow-hidden">
        {activeTab === 'editor' && <OutlinePanel />}
        {activeTab === 'outline' && <OutlinePanel />}
        {activeTab === 'material' && <MaterialPanel />}
        {activeTab === 'version' && <VersionPanel />}
        {activeTab === 'export' && <ExportPanel />}
      </main>

      {/* 状态栏 */}
      <footer className="h-8 bg-white border-t border-novel-border flex items-center px-4 text-xs text-novel-muted">
        <div className="flex items-center gap-4">
          <span>💾 自动保存已启用</span>
          <span>📝 {project.chapters.length} 个章节</span>
          <span>📦 {project.materials.length} 个素材</span>
          <span>🔀 {project.chapters.reduce((acc, c) => acc + c.nodes.filter(n => n.type === 'end').length, 0)} 个结局</span>
        </div>
        <div className="ml-auto">
          按 Ctrl+S 手动保存
        </div>
      </footer>
    </div>
  );
}

export default App;
