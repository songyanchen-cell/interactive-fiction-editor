import { useState } from 'react';
import { useProjectStore } from '@/stores/projectStore';
import { downloadFile, copyToClipboard } from '@/utils/helpers';
import { Download, Copy, Check, FileJson, FileText, FileCode } from 'lucide-react';

export const ExportPanel = () => {
  const { project, currentChapter, exportProject, exportChapter } = useProjectStore();
  const [copied, setCopied] = useState(false);
  const [previewFormat, setPreviewFormat] = useState<'json' | 'markdown' | 'html'>('json');

  const handleCopy = async (text: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = (content: string, filename: string, type: string) => {
    downloadFile(content, filename, type);
  };

  const getPreviewContent = () => {
    if (!currentChapter) return '';
    
    switch (previewFormat) {
      case 'json':
        return exportChapter(currentChapter.id, 'json');
      case 'markdown':
        return exportChapter(currentChapter.id, 'markdown');
      case 'html': {
        const md = exportChapter(currentChapter.id, 'markdown');
        return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${currentChapter.title}</title>
  <style>
    body { max-width: 800px; margin: 40px auto; padding: 20px; font-family: system-ui, sans-serif; line-height: 1.6; }
    h1 { border-bottom: 2px solid #333; padding-bottom: 10px; }
    h2 { margin-top: 30px; color: #444; }
  </style>
</head>
<body>
  ${md.replace(/# (.*)/, '<h1>$1</h1>').replace(/## (.*)/g, '<h2>$1</h2>').replace(/\n\n/g, '</p><p>')}
</body>
</html>`;
      }
      default:
        return '';
    }
  };

  if (!project) {
    return (
      <div className="h-full flex items-center justify-center text-novel-muted">
        <div className="text-center">
          <div className="text-4xl mb-4">📤</div>
          <p>请加载一个项目</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex">
      {/* 左侧选项 */}
      <div className="w-80 border-r border-novel-border bg-novel-bg/30 p-4 space-y-4">
        {/* 项目导出 */}
        <div className="bg-white rounded-lg border border-novel-border p-4">
          <h4 className="font-medium mb-3">导出项目</h4>
          <p className="text-xs text-novel-muted mb-3">
            导出完整项目数据，包含所有章节、素材和版本历史
          </p>
          <button
            onClick={() => handleDownload(exportProject(), `${project.name}.json`, 'application/json')}
            className="w-full flex items-center justify-center gap-2 p-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100"
          >
            <FileJson size={16} />
            导出 JSON
          </button>
        </div>

        {/* 章节导出 */}
        {currentChapter && (
          <div className="bg-white rounded-lg border border-novel-border p-4">
            <h4 className="font-medium mb-3">导出当前章节</h4>
            <p className="text-xs text-novel-muted mb-3">
              {currentChapter.title}
            </p>
            <div className="space-y-2">
              <button
                onClick={() => handleDownload(exportChapter(currentChapter.id, 'json'), `${currentChapter.title}.json`, 'application/json')}
                className="w-full flex items-center justify-center gap-2 p-2 border border-novel-border rounded-lg hover:bg-novel-bg"
              >
                <FileJson size={16} />
                JSON 格式
              </button>
              <button
                onClick={() => handleDownload(exportChapter(currentChapter.id, 'markdown'), `${currentChapter.title}.md`, 'text/markdown')}
                className="w-full flex items-center justify-center gap-2 p-2 border border-novel-border rounded-lg hover:bg-novel-bg"
              >
                <FileText size={16} />
                Markdown 格式
              </button>
            </div>
          </div>
        )}

        {/* 导入 */}
        <div className="bg-white rounded-lg border border-novel-border p-4">
          <h4 className="font-medium mb-3">导入项目</h4>
          <p className="text-xs text-novel-muted mb-3">
            从 JSON 文件导入项目数据
          </p>
          <label className="w-full flex items-center justify-center gap-2 p-2 border border-dashed border-novel-border rounded-lg hover:bg-novel-bg cursor-pointer">
            <Download size={16} />
            选择文件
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
                    alert('项目导入成功！');
                  } catch {
                    alert('导入失败：无效的项目文件');
                  }
                }
              }}
            />
          </label>
        </div>
      </div>

      {/* 右侧预览 */}
      <div className="flex-1 flex flex-col bg-white">
        {/* 预览工具栏 */}
        <div className="flex items-center justify-between p-4 border-b border-novel-border">
          <div className="flex items-center gap-2">
            {[
              { id: 'json', label: 'JSON', icon: FileJson },
              { id: 'markdown', label: 'Markdown', icon: FileText },
              { id: 'html', label: 'HTML', icon: FileCode },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setPreviewFormat(id as typeof previewFormat)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm ${
                  previewFormat === id
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-novel-muted hover:bg-novel-bg'
                }`}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleCopy(getPreviewContent())}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-novel-muted hover:bg-novel-bg rounded-lg"
            >
              {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
              {copied ? '已复制' : '复制'}
            </button>
            <button
              onClick={() => {
                const content = getPreviewContent();
                const extension = previewFormat === 'json' ? 'json' : previewFormat === 'markdown' ? 'md' : 'html';
                const type = previewFormat === 'json' ? 'application/json' : previewFormat === 'markdown' ? 'text/markdown' : 'text/html';
                handleDownload(content, `${currentChapter?.title || 'export'}.${extension}`, type);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-primary-500 text-white rounded-lg hover:bg-primary-600"
            >
              <Download size={14} />
              下载
            </button>
          </div>
        </div>

        {/* 预览内容 */}
        <div className="flex-1 overflow-auto p-4">
          {currentChapter ? (
            <pre className="font-mono text-sm text-novel-text whitespace-pre-wrap">
              {getPreviewContent()}
            </pre>
          ) : (
            <div className="h-full flex items-center justify-center text-novel-muted">
              请选择一个章节以预览导出内容
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
