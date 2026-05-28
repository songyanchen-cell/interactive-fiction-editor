import { Plus, Trash2, Variable as VariableIcon } from 'lucide-react';
import type { VariableAssignment, Variable } from '@/types';

interface VariableEditorProps {
  assignments: VariableAssignment[];
  variables: Variable[];
  onChange: (assignments: VariableAssignment[]) => void;
}

export const VariableEditor = ({ assignments, variables, onChange }: VariableEditorProps) => {
  const addAssignment = () => {
    if (variables.length === 0) return;
    const variable = variables[0];
    const newAssignment: VariableAssignment = {
      variableId: variable.id,
      operation: 'set',
      value: variable.type === 'boolean' ? true : variable.type === 'number' ? 0 : '',
    };
    onChange([...assignments, newAssignment]);
  };

  const updateAssignment = (index: number, updates: Partial<VariableAssignment>) => {
    const newAssignments = [...assignments];
    newAssignments[index] = { ...newAssignments[index], ...updates };
    onChange(newAssignments);
  };

  const deleteAssignment = (index: number) => {
    onChange(assignments.filter((_, i) => i !== index));
  };

  const getVariableById = (id: string) => variables.find(v => v.id === id);

  if (variables.length === 0) {
    return (
      <div className="text-center py-8 text-novel-muted">
        <VariableIcon size={32} className="mx-auto mb-2 opacity-50" />
        <p>暂无变量定义</p>
        <p className="text-sm">请在素材面板中创建变量</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {assignments.length === 0 ? (
        <div className="text-center py-8 text-novel-muted">
          <p>此节点不会修改变量</p>
          <p className="text-sm">点击下方按钮添加变量操作</p>
        </div>
      ) : (
        assignments.map((assignment, index) => {
          const variable = getVariableById(assignment.variableId);
          if (!variable) return null;

          return (
            <div key={index} className="flex items-center gap-2 p-3 bg-white border border-novel-border rounded-lg">
              <select
                value={assignment.variableId}
                onChange={(e) => updateAssignment(index, { variableId: e.target.value })}
                className="flex-1 text-sm border border-novel-border rounded px-2 py-1.5"
              >
                {variables.map(v => (
                  <option key={v.id} value={v.id}>{v.name}</option>
                ))}
              </select>

              <select
                value={assignment.operation}
                onChange={(e) => updateAssignment(index, { operation: e.target.value as VariableAssignment['operation'] })}
                className="text-sm border border-novel-border rounded px-2 py-1.5"
                disabled={variable.type !== 'number'}
              >
                <option value="set">设为</option>
                {variable.type === 'number' && (
                  <>
                    <option value="add">增加</option>
                    <option value="sub">减少</option>
                  </>
                )}
              </select>

              {variable.type === 'boolean' ? (
                <select
                  value={String(assignment.value)}
                  onChange={(e) => updateAssignment(index, { value: e.target.value === 'true' })}
                  className="w-24 text-sm border border-novel-border rounded px-2 py-1.5"
                >
                  <option value="true">是</option>
                  <option value="false">否</option>
                </select>
              ) : variable.type === 'number' ? (
                <input
                  type="number"
                  value={Number(assignment.value)}
                  onChange={(e) => updateAssignment(index, { value: Number(e.target.value) })}
                  className="w-24 text-sm border border-novel-border rounded px-2 py-1.5"
                />
              ) : (
                <input
                  type="text"
                  value={String(assignment.value)}
                  onChange={(e) => updateAssignment(index, { value: e.target.value })}
                  className="w-24 text-sm border border-novel-border rounded px-2 py-1.5"
                />
              )}

              <button
                onClick={() => deleteAssignment(index)}
                className="p-1.5 text-red-400 hover:bg-red-50 rounded"
              >
                <Trash2 size={14} />
              </button>
            </div>
          );
        })
      )}

      <button
        onClick={addAssignment}
        className="w-full flex items-center justify-center gap-2 p-3 border-2 border-dashed border-novel-border rounded-lg text-novel-muted hover:border-primary-300 hover:text-primary-600 transition-colors"
      >
        <Plus size={18} />
        <span>添加变量操作</span>
      </button>
    </div>
  );
};
