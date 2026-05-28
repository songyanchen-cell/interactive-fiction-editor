import { useState, useEffect } from 'react';
import { useProjectStore } from '@/stores/projectStore';
import { TiptapEditor } from './TiptapEditor';
import { ChoiceEditor } from './ChoiceEditor';
import { VariableEditor } from './VariableEditor';
import { getNodeTypeLabel, getNodeTypeColor } from '@/utils/helpers';
import { Trash2, X, ChevronDown, ChevronUp } from 'lucide-react';
import type { ChapterNode } from '@/types';

export const NodeEditor = () => {
  const { currentChapter, selectedNodeId, updateNode, deleteNode, setSelectedNode } = useProjectStore();
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeSection, setActiveSection] = useState<'content' | 'choices' | 'variables'>('content');

  const node = currentChapter?.nodes.find(n => n.id === selectedNodeId);

  useEffect(() => {
    if (node) {
      setIsExpanded(true);
    }
  }, [node?.id]);

  if (!node) {
    return (
      <div className="h-full flex items-center justify-center text-novel-muted">
        <div className="text-center">
          <div className="text-4xl mb-4">✏️</div>
          <p>选择一个节点进行编辑</p>
          <p className="text-sm mt-2">点击左侧图谱中的节点或右键创建新节点</p>
        </div>
      </div>
    );
  }

  const handleUpdate = (updates: Partial<ChapterNode>) => {
    updateNode(node.id, updates);
  };

  const handleDelete = () => {
    if (confirm('确定要删除这个节点吗？此操作不可撤销。')) {
      deleteNode(node.id);
    }
  };

  const typeColor = getNodeTypeColor(node.type);
  const typeLabel = getNodeTypeLabel(node.type);

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-novel-border">
        <div className="flex items-center gap-3">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: typeColor }}
          />
          <div>
            <div className="text-xs text-novel-muted uppercase tracking-wide">{typeLabel}节点</div>
            <input
              type="text"
              value={node.title}
              onChange={(e) => handleUpdate({ title: e.target.value })}
              className="font-medium text-lg bg-transparent border-none outline-none focus:ring-0 p-0 w-full"
              placeholder="节点标题"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 hover:bg-novel-bg rounded-lg text-novel-muted"
          >
            {isExpanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
          </button>
          <button
            onClick={() => setSelectedNode(null)}
            className="p-2 hover:bg-novel-bg rounded-lg text-novel-muted"
          >
            <X size={18} />
          </button>
          {node.type !== 'start' && (
            <button
              onClick={handleDelete}
              className="p-2 hover:bg-red-50 text-red-500 rounded-lg"
            >
              <Trash2 size={18} />
            </button>
          )}
        </div>
      </div>

      {isExpanded && (
        <>
          {/* Tabs */}
          <div className="flex border-b border-novel-border">
            {[
              { id: 'content', label: '内容' },
              ...(node.type !== 'end' ? [{ id: 'choices', label: '分支' }] : []),
              { id: 'variables', label: '变量' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as typeof activeSection)}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  activeSection === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-novel-muted hover:text-novel-text'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {activeSection === 'content' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-novel-text mb-2">
                    节点内容
                  </label>
                  <TiptapEditor
                    content={node.content}
                    onChange={(content) => handleUpdate({ content })}
                    placeholder="在此输入节点内容，可以使用富文本格式..."
                  />
                </div>

                {node.condition && (
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="text-sm font-medium text-purple-800 mb-1">进入条件</div>
                    <div className="text-sm text-purple-700">
                      {node.condition.variableId} {node.condition.operator} {String(node.condition.value)}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeSection === 'choices' && node.type !== 'end' && (
              <ChoiceEditor
                choices={node.choices || []}
                nodes={currentChapter?.nodes || []}
                variables={currentChapter?.variables || []}
                onChange={(choices) => handleUpdate({ choices })}
              />
            )}

            {activeSection === 'variables' && (
              <VariableEditor
                assignments={node.variables || []}
                variables={currentChapter?.variables || []}
                onChange={(variables) => handleUpdate({ variables })}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
};
