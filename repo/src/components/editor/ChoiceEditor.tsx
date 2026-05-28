import { Plus, Trash2, GitBranch } from 'lucide-react';
import type { Choice, ChapterNode, Variable, Condition } from '@/types';
import { useState } from 'react';

interface ChoiceEditorProps {
  choices: Choice[];
  nodes: ChapterNode[];
  variables: Variable[];
  onChange: (choices: Choice[]) => void;
}

export const ChoiceEditor = ({ choices, nodes, variables, onChange }: ChoiceEditorProps) => {
  const [expandedChoice, setExpandedChoice] = useState<string | null>(null);

  const addChoice = () => {
    const newChoice: Choice = {
      id: `choice_${Date.now()}`,
      text: '新选项',
      targetNodeId: null,
    };
    onChange([...choices, newChoice]);
    setExpandedChoice(newChoice.id);
  };

  const updateChoice = (id: string, updates: Partial<Choice>) => {
    onChange(choices.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const deleteChoice = (id: string) => {
    onChange(choices.filter(c => c.id !== id));
  };

  const addCondition = (choiceId: string) => {
    if (variables.length === 0) return;
    const condition: Condition = {
      variableId: variables[0].id,
      operator: 'eq',
      value: variables[0].type === 'boolean' ? true : '',
    };
    updateChoice(choiceId, { condition });
  };

  return (
    <div className="space-y-3">
      {choices.length === 0 ? (
        <div className="text-center py-8 text-novel-muted">
          <GitBranch size={32} className="mx-auto mb-2 opacity-50" />
          <p>暂无分支选项</p>
          <p className="text-sm">点击下方按钮添加第一个选项</p>
        </div>
      ) : (
        choices.map((choice, index) => (
          <div 
            key={choice.id} 
            className="border border-novel-border rounded-lg bg-novel-bg/30 overflow-hidden"
          >
            <div 
              className="flex items-center gap-3 p-3 cursor-pointer hover:bg-novel-bg"
              onClick={() => setExpandedChoice(expandedChoice === choice.id ? null : choice.id)}
            >
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-100 text-primary-600 text-xs font-medium">
                {index + 1}
              </div>
              <input
                type="text"
                value={choice.text}
                onChange={(e) => updateChoice(choice.id, { text: e.target.value })}
                onClick={(e) => e.stopPropagation()}
                className="flex-1 bg-transparent border-none outline-none text-sm"
                placeholder="选项文本"
              />
              <select
                value={choice.targetNodeId || ''}
                onChange={(e) => updateChoice(choice.id, { targetNodeId: e.target.value || null })}
                onClick={(e) => e.stopPropagation()}
                className="text-sm border border-novel-border rounded px-2 py-1 bg-white"
              >
                <option value="">选择目标节点</option>
                {nodes.filter(n => n.id !== choice.id).map(node => (
                  <option key={node.id} value={node.id}>{node.title}</option>
                ))}
              </select>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteChoice(choice.id);
                }}
                className="p-1.5 text-red-400 hover:bg-red-50 rounded"
              >
                <Trash2 size={14} />
              </button>
            </div>

            {expandedChoice === choice.id && (
              <div className="px-3 pb-3 border-t border-novel-border">
                {/* 显示条件 */}
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-novel-muted">显示条件（可选）</span>
                    {!choice.condition && variables.length > 0 && (
                      <button
                        onClick={() => addCondition(choice.id)}
                        className="text-xs text-primary-600 hover:text-primary-700"
                      >
                        + 添加条件
                      </button>
                    )}
                  </div>
                  
                  {choice.condition && (
                    <div className="flex items-center gap-2 p-2 bg-white rounded border border-novel-border">
                      <select
                        value={choice.condition.variableId}
                        onChange={(e) => updateChoice(choice.id, {
                          condition: { ...choice.condition!, variableId: e.target.value }
                        })}
                        className="text-sm border border-novel-border rounded px-2 py-1"
                      >
                        {variables.map(v => (
                          <option key={v.id} value={v.id}>{v.name}</option>
                        ))}
                      </select>
                      <select
                        value={choice.condition.operator}
                        onChange={(e) => updateChoice(choice.id, {
                          condition: { ...choice.condition!, operator: e.target.value as Condition['operator'] }
                        })}
                        className="text-sm border border-novel-border rounded px-2 py-1"
                      >
                        <option value="eq">等于</option>
                        <option value="neq">不等于</option>
                        <option value="gt">大于</option>
                        <option value="gte">大于等于</option>
                        <option value="lt">小于</option>
                        <option value="lte">小于等于</option>
                      </select>
                      <input
                        type="text"
                        value={String(choice.condition.value)}
                        onChange={(e) => updateChoice(choice.id, {
                          condition: { ...choice.condition!, value: e.target.value }
                        })}
                        className="text-sm border border-novel-border rounded px-2 py-1 flex-1"
                        placeholder="值"
                      />
                      <button
                        onClick={() => updateChoice(choice.id, { condition: undefined })}
                        className="p-1 text-red-400 hover:bg-red-50 rounded"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </div>

                {/* 变量修改 */}
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-novel-muted">选择后修改变量（可选）</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))
      )}

      <button
        onClick={addChoice}
        className="w-full flex items-center justify-center gap-2 p-3 border-2 border-dashed border-novel-border rounded-lg text-novel-muted hover:border-primary-300 hover:text-primary-600 transition-colors"
      >
        <Plus size={18} />
        <span>添加选项</span>
      </button>
    </div>
  );
};
