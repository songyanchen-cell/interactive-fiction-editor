// 章节节点类型
export type NodeType = 'start' | 'scene' | 'choice' | 'condition' | 'end';

// 章节节点
export interface ChapterNode {
  id: string;
  type: NodeType;
  title: string;
  content: string;
  choices?: Choice[];
  condition?: Condition;
  position: { x: number; y: number };
  variables?: VariableAssignment[];
}

// 分支选项
export interface Choice {
  id: string;
  text: string;
  targetNodeId: string | null;
  condition?: Condition;
  variables?: VariableAssignment[];
}

// 条件判断
export interface Condition {
  variableId: string;
  operator: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'contains';
  value: string | number | boolean;
}

// 变量赋值
export interface VariableAssignment {
  variableId: string;
  value: string | number | boolean;
  operation: 'set' | 'add' | 'sub';
}

// 角色变量
export interface Variable {
  id: string;
  name: string;
  type: 'string' | 'number' | 'boolean';
  defaultValue: string | number | boolean;
  description?: string;
  category?: string;
}

// 素材
export interface Material {
  id: string;
  name: string;
  type: 'character' | 'item' | 'location' | 'note';
  content: string;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

// 章节
export interface Chapter {
  id: string;
  title: string;
  description: string;
  nodes: ChapterNode[];
  edges: Edge[];
  startNodeId: string | null;
  variables: Variable[];
  createdAt: number;
  updatedAt: number;
}

// 连接线
export interface Edge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  label?: string;
}

// 版本历史
export interface Version {
  id: string;
  chapterId: string;
  name: string;
  description: string;
  data: Chapter;
  createdAt: number;
}

// 项目
export interface Project {
  id: string;
  name: string;
  description: string;
  chapters: Chapter[];
  materials: Material[];
  versions: Version[];
  settings: ProjectSettings;
  createdAt: number;
  updatedAt: number;
}

// 项目设置
export interface ProjectSettings {
  autoSave: boolean;
  autoSaveInterval: number;
  defaultNodeSpacing: number;
  theme: 'light' | 'dark';
}

// 导出格式
export type ExportFormat = 'json' | 'markdown' | 'html';

// 编辑器状态
export interface EditorState {
  currentProject: Project | null;
  currentChapter: Chapter | null;
  selectedNodeId: string | null;
  selectedMaterialId: string | null;
  activeTab: 'editor' | 'outline' | 'material' | 'version' | 'export';
  isDirty: boolean;
  history: Chapter[];
  historyIndex: number;
}

// 预览状态
export interface PreviewState {
  currentNodeId: string;
  variables: Record<string, string | number | boolean>;
  history: string[];
}
