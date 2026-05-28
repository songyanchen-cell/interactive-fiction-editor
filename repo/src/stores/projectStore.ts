import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Project, Chapter, ChapterNode, Material, Variable, Version, Edge } from '@/types';
import { createSampleProject } from '@/data/sampleData';
import { nanoid } from 'nanoid';

interface ProjectState {
  project: Project | null;
  currentChapter: Chapter | null;
  selectedNodeId: string | null;
  selectedMaterialId: string | null;
  activeTab: 'editor' | 'outline' | 'material' | 'version' | 'export';
  isDirty: boolean;
  
  // Actions
  loadProject: (project: Project) => void;
  createNewProject: (name: string, description?: string) => void;
  updateProject: (updates: Partial<Project>) => void;
  
  // Chapter actions
  createChapter: (title: string, description?: string) => Chapter;
  updateChapter: (chapterId: string, updates: Partial<Chapter>) => void;
  deleteChapter: (chapterId: string) => void;
  setCurrentChapter: (chapter: Chapter | null) => void;
  
  // Node actions
  createNode: (type: ChapterNode['type'], position: { x: number; y: number }) => ChapterNode;
  updateNode: (nodeId: string, updates: Partial<ChapterNode>) => void;
  deleteNode: (nodeId: string) => void;
  setSelectedNode: (nodeId: string | null) => void;
  updateNodePosition: (nodeId: string, position: { x: number; y: number }) => void;
  
  // Edge actions
  createEdge: (source: string, target: string, sourceHandle?: string) => Edge;
  deleteEdge: (edgeId: string) => void;
  
  // Material actions
  createMaterial: (material: Omit<Material, 'id' | 'createdAt' | 'updatedAt'>) => Material;
  updateMaterial: (materialId: string, updates: Partial<Material>) => void;
  deleteMaterial: (materialId: string) => void;
  setSelectedMaterial: (materialId: string | null) => void;
  
  // Variable actions
  createVariable: (variable: Omit<Variable, 'id'>) => Variable;
  updateVariable: (variableId: string, updates: Partial<Variable>) => void;
  deleteVariable: (variableId: string) => void;
  
  // Version actions
  createVersion: (name: string, description?: string) => Version;
  restoreVersion: (versionId: string) => void;
  deleteVersion: (versionId: string) => void;
  
  // Tab
  setActiveTab: (tab: ProjectState['activeTab']) => void;
  
  // Import/Export
  exportProject: () => string;
  importProject: (json: string) => void;
  exportChapter: (chapterId: string, format: 'json' | 'markdown') => string;
  
  // Utils
  markDirty: () => void;
  saveProject: () => void;
  resetToSample: () => void;
}

const createEmptyChapter = (title: string, description: string = ''): Chapter => ({
  id: nanoid(),
  title,
  description,
  nodes: [{
    id: nanoid(),
    type: 'start',
    title: '开始',
    content: '在此输入开场描述...',
    position: { x: 400, y: 100 },
    choices: [],
  }],
  edges: [],
  startNodeId: null,
  variables: [],
  createdAt: Date.now(),
  updatedAt: Date.now(),
});

export const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => ({
      project: null,
      currentChapter: null,
      selectedNodeId: null,
      selectedMaterialId: null,
      activeTab: 'editor',
      isDirty: false,

      loadProject: (project) => {
        set({ project, currentChapter: project.chapters[0] || null, isDirty: false });
      },

      createNewProject: (name, description = '') => {
        const chapter = createEmptyChapter('第一章', '新章节');
        const project: Project = {
          id: nanoid(),
          name,
          description,
          chapters: [chapter],
          materials: [],
          versions: [],
          settings: {
            autoSave: true,
            autoSaveInterval: 30000,
            defaultNodeSpacing: 200,
            theme: 'light',
          },
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set({ project, currentChapter: chapter, isDirty: true });
      },

      updateProject: (updates) => {
        const { project } = get();
        if (!project) return;
        set({
          project: { ...project, ...updates, updatedAt: Date.now() },
          isDirty: true,
        });
      },

      createChapter: (title, description = '') => {
        const { project } = get();
        if (!project) throw new Error('No project loaded');
        
        const chapter = createEmptyChapter(title, description);
        set({
          project: {
            ...project,
            chapters: [...project.chapters, chapter],
            updatedAt: Date.now(),
          },
          currentChapter: chapter,
          isDirty: true,
        });
        return chapter;
      },

      updateChapter: (chapterId, updates) => {
        const { project, currentChapter } = get();
        if (!project) return;
        
        const chapters = project.chapters.map(c =>
          c.id === chapterId ? { ...c, ...updates, updatedAt: Date.now() } : c
        );
        const updatedChapter = chapters.find(c => c.id === chapterId) || null;
        
        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: currentChapter?.id === chapterId ? updatedChapter : currentChapter,
          isDirty: true,
        });
      },

      deleteChapter: (chapterId) => {
        const { project, currentChapter } = get();
        if (!project) return;
        
        const chapters = project.chapters.filter(c => c.id !== chapterId);
        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: currentChapter?.id === chapterId ? (chapters[0] || null) : currentChapter,
          isDirty: true,
        });
      },

      setCurrentChapter: (chapter) => {
        set({ currentChapter: chapter, selectedNodeId: null });
      },

      createNode: (type, position) => {
        const { project, currentChapter } = get();
        if (!project || !currentChapter) throw new Error('No chapter loaded');

        const node: ChapterNode = {
          id: nanoid(),
          type,
          title: type === 'start' ? '开始' : type === 'end' ? '结局' : '新节点',
          content: '',
          position,
          choices: type !== 'end' ? [] : undefined,
        };

        const updatedChapter = {
          ...currentChapter,
          nodes: [...currentChapter.nodes, node],
          updatedAt: Date.now(),
        };

        const chapters = project.chapters.map(c =>
          c.id === currentChapter.id ? updatedChapter : c
        );

        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: updatedChapter,
          selectedNodeId: node.id,
          isDirty: true,
        });

        return node;
      },

      updateNode: (nodeId, updates) => {
        const { project, currentChapter } = get();
        if (!project || !currentChapter) return;

        const nodes = currentChapter.nodes.map(n =>
          n.id === nodeId ? { ...n, ...updates } : n
        );

        const updatedChapter = { ...currentChapter, nodes, updatedAt: Date.now() };
        const chapters = project.chapters.map(c =>
          c.id === currentChapter.id ? updatedChapter : c
        );

        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: updatedChapter,
          isDirty: true,
        });
      },

      deleteNode: (nodeId) => {
        const { project, currentChapter } = get();
        if (!project || !currentChapter) return;

        const nodes = currentChapter.nodes.filter(n => n.id !== nodeId);
        const edges = currentChapter.edges.filter(e => e.source !== nodeId && e.target !== nodeId);

        const updatedChapter = { ...currentChapter, nodes, edges, updatedAt: Date.now() };
        const chapters = project.chapters.map(c =>
          c.id === currentChapter.id ? updatedChapter : c
        );

        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: updatedChapter,
          selectedNodeId: null,
          isDirty: true,
        });
      },

      setSelectedNode: (nodeId) => {
        set({ selectedNodeId: nodeId });
      },

      updateNodePosition: (nodeId, position) => {
        const { project, currentChapter } = get();
        if (!project || !currentChapter) return;

        const nodes = currentChapter.nodes.map(n =>
          n.id === nodeId ? { ...n, position } : n
        );

        const updatedChapter = { ...currentChapter, nodes, updatedAt: Date.now() };
        const chapters = project.chapters.map(c =>
          c.id === currentChapter.id ? updatedChapter : c
        );

        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: updatedChapter,
          isDirty: true,
        });
      },

      createEdge: (source, target, sourceHandle) => {
        const { project, currentChapter } = get();
        if (!project || !currentChapter) throw new Error('No chapter loaded');

        const edge: Edge = {
          id: nanoid(),
          source,
          target,
          sourceHandle,
        };

        const updatedChapter = {
          ...currentChapter,
          edges: [...currentChapter.edges, edge],
          updatedAt: Date.now(),
        };

        const chapters = project.chapters.map(c =>
          c.id === currentChapter.id ? updatedChapter : c
        );

        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: updatedChapter,
          isDirty: true,
        });

        return edge;
      },

      deleteEdge: (edgeId) => {
        const { project, currentChapter } = get();
        if (!project || !currentChapter) return;

        const edges = currentChapter.edges.filter(e => e.id !== edgeId);

        const updatedChapter = { ...currentChapter, edges, updatedAt: Date.now() };
        const chapters = project.chapters.map(c =>
          c.id === currentChapter.id ? updatedChapter : c
        );

        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: updatedChapter,
          isDirty: true,
        });
      },

      createMaterial: (material) => {
        const { project } = get();
        if (!project) throw new Error('No project loaded');

        const newMaterial: Material = {
          ...material,
          id: nanoid(),
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };

        set({
          project: {
            ...project,
            materials: [...project.materials, newMaterial],
            updatedAt: Date.now(),
          },
          isDirty: true,
        });

        return newMaterial;
      },

      updateMaterial: (materialId, updates) => {
        const { project } = get();
        if (!project) return;

        const materials = project.materials.map(m =>
          m.id === materialId ? { ...m, ...updates, updatedAt: Date.now() } : m
        );

        set({
          project: { ...project, materials, updatedAt: Date.now() },
          isDirty: true,
        });
      },

      deleteMaterial: (materialId) => {
        const { project } = get();
        if (!project) return;

        const materials = project.materials.filter(m => m.id !== materialId);

        set({
          project: { ...project, materials, updatedAt: Date.now() },
          selectedMaterialId: null,
          isDirty: true,
        });
      },

      setSelectedMaterial: (materialId) => {
        set({ selectedMaterialId: materialId });
      },

      createVariable: (variable) => {
        const { project, currentChapter } = get();
        if (!project || !currentChapter) throw new Error('No chapter loaded');

        const newVariable: Variable = { ...variable, id: nanoid() };
        const variables = [...currentChapter.variables, newVariable];

        const updatedChapter = { ...currentChapter, variables, updatedAt: Date.now() };
        const chapters = project.chapters.map(c =>
          c.id === currentChapter.id ? updatedChapter : c
        );

        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: updatedChapter,
          isDirty: true,
        });

        return newVariable;
      },

      updateVariable: (variableId, updates) => {
        const { project, currentChapter } = get();
        if (!project || !currentChapter) return;

        const variables = currentChapter.variables.map(v =>
          v.id === variableId ? { ...v, ...updates } : v
        );

        const updatedChapter = { ...currentChapter, variables, updatedAt: Date.now() };
        const chapters = project.chapters.map(c =>
          c.id === currentChapter.id ? updatedChapter : c
        );

        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: updatedChapter,
          isDirty: true,
        });
      },

      deleteVariable: (variableId) => {
        const { project, currentChapter } = get();
        if (!project || !currentChapter) return;

        const variables = currentChapter.variables.filter(v => v.id !== variableId);

        const updatedChapter = { ...currentChapter, variables, updatedAt: Date.now() };
        const chapters = project.chapters.map(c =>
          c.id === currentChapter.id ? updatedChapter : c
        );

        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: updatedChapter,
          isDirty: true,
        });
      },

      createVersion: (name, description = '') => {
        const { project, currentChapter } = get();
        if (!project || !currentChapter) throw new Error('No chapter loaded');

        const version: Version = {
          id: nanoid(),
          chapterId: currentChapter.id,
          name,
          description,
          data: JSON.parse(JSON.stringify(currentChapter)),
          createdAt: Date.now(),
        };

        set({
          project: {
            ...project,
            versions: [...project.versions, version],
            updatedAt: Date.now(),
          },
          isDirty: true,
        });

        return version;
      },

      restoreVersion: (versionId) => {
        const { project, currentChapter } = get();
        if (!project || !currentChapter) return;

        const version = project.versions.find(v => v.id === versionId);
        if (!version) return;

        const chapters = project.chapters.map(c =>
          c.id === currentChapter.id ? { ...version.data, updatedAt: Date.now() } : c
        );

        set({
          project: { ...project, chapters, updatedAt: Date.now() },
          currentChapter: { ...version.data, updatedAt: Date.now() },
          isDirty: true,
        });
      },

      deleteVersion: (versionId) => {
        const { project } = get();
        if (!project) return;

        const versions = project.versions.filter(v => v.id !== versionId);

        set({
          project: { ...project, versions, updatedAt: Date.now() },
          isDirty: true,
        });
      },

      setActiveTab: (tab) => {
        set({ activeTab: tab });
      },

      exportProject: () => {
        const { project } = get();
        if (!project) throw new Error('No project loaded');
        return JSON.stringify(project, null, 2);
      },

      importProject: (json) => {
        try {
          const project: Project = JSON.parse(json);
          set({
            project,
            currentChapter: project.chapters[0] || null,
            selectedNodeId: null,
            isDirty: true,
          });
        } catch (error) {
          throw new Error('Invalid project file');
        }
      },

      exportChapter: (chapterId, format) => {
        const { project } = get();
        if (!project) throw new Error('No project loaded');

        const chapter = project.chapters.find(c => c.id === chapterId);
        if (!chapter) throw new Error('Chapter not found');

        if (format === 'json') {
          return JSON.stringify(chapter, null, 2);
        }

        // Markdown format
        let markdown = `# ${chapter.title}\n\n`;
        markdown += `> ${chapter.description}\n\n`;
        
        chapter.nodes.forEach(node => {
          markdown += `## ${node.title}\n\n`;
          markdown += `${node.content}\n\n`;
          
          if (node.choices && node.choices.length > 0) {
            markdown += `**选择分支：**\n\n`;
            node.choices.forEach(choice => {
              markdown += `- ${choice.text}\n`;
            });
            markdown += '\n';
          }
        });

        return markdown;
      },

      markDirty: () => {
        set({ isDirty: true });
      },

      saveProject: () => {
        set({ isDirty: false });
      },

      resetToSample: () => {
        const sampleProject = createSampleProject();
        set({
          project: sampleProject,
          currentChapter: sampleProject.chapters[0],
          selectedNodeId: null,
          selectedMaterialId: null,
          activeTab: 'editor',
          isDirty: false,
        });
      },
    }),
    {
      name: 'novel-editor-storage',
      partialize: (state) => ({ project: state.project }),
    }
  )
);
