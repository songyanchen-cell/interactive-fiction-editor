import { useState } from 'react';
import { useProjectStore } from '@/stores/projectStore';
import { getMaterialTypeIcon, formatRelativeTime } from '@/utils/helpers';
import { Plus, Search, Trash2, Edit2, X, Save } from 'lucide-react';
import type { Material, Variable } from '@/types';

const materialTypes = [
  { id: 'character', label: '角色', icon: '👤' },
  { id: 'item', label: '物品', icon: '📦' },
  { id: 'location', label: '地点', icon: '📍' },
  { id: 'note', label: '笔记', icon: '📝' },
];

export const MaterialPanel = () => {
  const { 
    project, 
    currentChapter,
    selectedMaterialId, 
    setSelectedMaterial,
    createMaterial, 
    updateMaterial, 
    deleteMaterial,
    createVariable,
    deleteVariable,
  } = useProjectStore();

  const [activeTab, setActiveTab] = useState<'materials' | 'variables'>('materials');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<Partial<Material>>({});

  const materials = project?.materials || [];
  const variables = currentChapter?.variables || [];

  const filteredMaterials = materials.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         m.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = !filterType || m.type === filterType;
    return matchesSearch && matchesType;
  });

  const selectedMaterial = materials.find(m => m.id === selectedMaterialId);

  const handleCreateMaterial = () => {
    const newMaterial: Partial<Material> = {
      name: '新建素材',
      type: 'note',
      content: '',
      tags: [],
    };
    const created = createMaterial(newMaterial as Omit<Material, 'id' | 'createdAt' | 'updatedAt'>);
    setSelectedMaterial(created.id);
    setEditingMaterial(created);
    setIsEditing(true);
  };

  const handleCreateVariable = () => {
    const newVariable: Partial<Variable> = {
      name: 'newVariable',
      type: 'number',
      defaultValue: 0,
      description: '',
    };
    createVariable(newVariable as Omit<Variable, 'id'>);
  };

  const handleSaveMaterial = () => {
    if (selectedMaterial && editingMaterial) {
      updateMaterial(selectedMaterial.id, editingMaterial);
      setIsEditing(false);
    }
  };

  return (
    <div className="h-full flex">
      {/* 左侧列表 */}
      <div className="w-80 border-r border-novel-border flex flex-col bg-novel-bg/30">
        {/* Tabs */}
        <div className="flex border-b border-novel-border bg-white">
          <button
            onClick={() => setActiveTab('materials')}
            className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'materials'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-novel-muted hover:text-novel-text'
            }`}
          >
            素材 ({materials.length})
          </button>
          <button
            onClick={() => setActiveTab('variables')}
            className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'variables'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-novel-muted hover:text-novel-text'
            }`}
          >
            变量 ({variables.length})
          </button>
        </div>

        {activeTab === 'materials' ? (
          <>
            {/* 搜索和筛选 */}
            <div className="p-3 space-y-2 bg-white border-b border-novel-border">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 text-novel-muted" size={16} />
                <input
                  type="text"
                  placeholder="搜索素材..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-novel-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex gap-1 flex-wrap">
                <button
                  onClick={() => setFilterType(null)}
                  className={`px-2 py-1 text-xs rounded-full border ${
                    filterType === null
                      ? 'bg-primary-100 border-primary-300 text-primary-700'
                      : 'border-novel-border text-novel-muted hover:bg-novel-bg'
                  }`}
                >
                  全部
                </button>
                {materialTypes.map(type => (
                  <button
                    key={type.id}
                    onClick={() => setFilterType(type.id)}
                    className={`px-2 py-1 text-xs rounded-full border ${
                      filterType === type.id
                        ? 'bg-primary-100 border-primary-300 text-primary-700'
                        : 'border-novel-border text-novel-muted hover:bg-novel-bg'
                    }`}
                  >
                    {type.icon} {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 素材列表 */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredMaterials.map(material => (
                <div
                  key={material.id}
                  onClick={() => {
                    setSelectedMaterial(material.id);
                    setEditingMaterial(material);
                    setIsEditing(false);
                  }}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedMaterialId === material.id
                      ? 'bg-primary-50 border border-primary-200'
                      : 'hover:bg-white border border-transparent'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <span className="text-lg">{getMaterialTypeIcon(material.type)}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{material.name}</div>
                      <div className="text-xs text-novel-muted line-clamp-2">
                        {material.content.slice(0, 50)}...
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        {material.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-novel-bg rounded-full text-novel-muted">
                            {tag}
                          </span>
                        ))}
                        <span className="text-[10px] text-novel-muted ml-auto">
                          {formatRelativeTime(material.updatedAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 添加按钮 */}
            <div className="p-3 border-t border-novel-border bg-white">
              <button
                onClick={handleCreateMaterial}
                className="w-full flex items-center justify-center gap-2 p-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
              >
                <Plus size={16} />
                <span className="text-sm font-medium">新建素材</span>
              </button>
            </div>
          </>
        ) : (
          <>
            {/* 变量列表 */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {variables.map(variable => (
                <div
                  key={variable.id}
                  className="p-3 rounded-lg bg-white border border-novel-border"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        variable.type === 'number' ? 'bg-blue-100 text-blue-700' :
                        variable.type === 'boolean' ? 'bg-purple-100 text-purple-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {variable.type === 'number' ? '#' : variable.type === 'boolean' ? '○' : 'T'}
                      </span>
                      <span className="font-medium text-sm">{variable.name}</span>
                    </div>
                    <button
                      onClick={() => deleteVariable(variable.id)}
                      className="p-1 text-red-400 hover:bg-red-50 rounded"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  {variable.description && (
                    <div className="text-xs text-novel-muted mt-1">{variable.description}</div>
                  )}
                  <div className="text-xs text-novel-muted mt-1">
                    默认值: {String(variable.defaultValue)}
                  </div>
                </div>
              ))}
            </div>

            {/* 添加按钮 */}
            <div className="p-3 border-t border-novel-border bg-white">
              <button
                onClick={handleCreateVariable}
                className="w-full flex items-center justify-center gap-2 p-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
              >
                <Plus size={16} />
                <span className="text-sm font-medium">新建变量</span>
              </button>
            </div>
          </>
        )}
      </div>

      {/* 右侧编辑区 */}
      <div className="flex-1 bg-white">
        {activeTab === 'materials' ? (
          selectedMaterial ? (
            <div className="h-full flex flex-col">
              {/* 头部 */}
              <div className="flex items-center justify-between p-4 border-b border-novel-border">
                {isEditing ? (
                  <input
                    type="text"
                    value={editingMaterial.name || ''}
                    onChange={(e) => setEditingMaterial({ ...editingMaterial, name: e.target.value })}
                    className="text-lg font-medium bg-transparent border-none outline-none focus:ring-0 p-0 flex-1"
                  />
                ) : (
                  <h3 className="text-lg font-medium">{selectedMaterial.name}</h3>
                )}
                <div className="flex items-center gap-2">
                  {isEditing ? (
                    <>
                      <button
                        onClick={handleSaveMaterial}
                        className="flex items-center gap-1 px-3 py-1.5 bg-primary-500 text-white rounded-lg text-sm hover:bg-primary-600"
                      >
                        <Save size={14} />
                        保存
                      </button>
                      <button
                        onClick={() => {
                          setIsEditing(false);
                          setEditingMaterial(selectedMaterial);
                        }}
                        className="p-2 hover:bg-novel-bg rounded-lg"
                      >
                        <X size={18} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => setIsEditing(true)}
                        className="p-2 hover:bg-novel-bg rounded-lg text-novel-muted"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => deleteMaterial(selectedMaterial.id)}
                        className="p-2 hover:bg-red-50 text-red-500 rounded-lg"
                      >
                        <Trash2 size={18} />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* 内容 */}
              <div className="flex-1 p-4 overflow-y-auto">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-novel-muted mb-1">类型</label>
                    {isEditing ? (
                      <select
                        value={editingMaterial.type || 'note'}
                        onChange={(e) => setEditingMaterial({ ...editingMaterial, type: e.target.value as Material['type'] })}
                        className="w-full p-2 border border-novel-border rounded-lg text-sm"
                      >
                        {materialTypes.map(type => (
                          <option key={type.id} value={type.id}>{type.icon} {type.label}</option>
                        ))}
                      </select>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getMaterialTypeIcon(selectedMaterial.type)}</span>
                        <span>{materialTypes.find(t => t.id === selectedMaterial.type)?.label}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-novel-muted mb-1">内容</label>
                    {isEditing ? (
                      <textarea
                        value={editingMaterial.content || ''}
                        onChange={(e) => setEditingMaterial({ ...editingMaterial, content: e.target.value })}
                        className="w-full h-64 p-3 border border-novel-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="输入素材内容..."
                      />
                    ) : (
                      <div className="p-3 bg-novel-bg/50 rounded-lg whitespace-pre-wrap">
                        {selectedMaterial.content}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-novel-muted mb-1">标签</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editingMaterial.tags?.join(', ') || ''}
                        onChange={(e) => setEditingMaterial({ 
                          ...editingMaterial, 
                          tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
                        })}
                        className="w-full p-2 border border-novel-border rounded-lg text-sm"
                        placeholder="用逗号分隔标签"
                      />
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {selectedMaterial.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-novel-muted">
              <div className="text-center">
                <div className="text-4xl mb-4">📦</div>
                <p>选择一个素材进行编辑</p>
              </div>
            </div>
          )
        ) : (
          <div className="h-full flex items-center justify-center text-novel-muted">
            <div className="text-center">
              <div className="text-4xl mb-4">🔧</div>
              <p>变量管理</p>
              <p className="text-sm mt-2">在左侧面板管理章节变量</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
