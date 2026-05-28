import { useCallback, useRef, useState } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  Edge,
  Node,
  Panel,
  useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useProjectStore } from '@/stores/projectStore';
import { getNodeTypeLabel } from '@/utils/helpers';
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react';
import type { ChapterNode } from '@/types';

// 自定义节点样式
const nodeStyles: Record<string, { background: string; borderColor: string }> = {
  start: { background: '#ecfdf5', borderColor: '#10b981' },
  scene: { background: '#eff6ff', borderColor: '#3b82f6' },
  choice: { background: '#fffbeb', borderColor: '#f59e0b' },
  condition: { background: '#f5f3ff', borderColor: '#8b5cf6' },
  end: { background: '#fef2f2', borderColor: '#ef4444' },
};

// 转换节点数据
const convertToFlowNode = (node: ChapterNode): Node => ({
  id: node.id,
  type: 'default',
  position: node.position,
  data: { 
    label: node.title,
    type: node.type,
    content: node.content,
  },
  style: {
    width: 180,
    padding: '12px',
    borderRadius: '8px',
    border: `2px solid ${nodeStyles[node.type]?.borderColor || '#e5e7eb'}`,
    background: nodeStyles[node.type]?.background || '#ffffff',
    fontSize: '13px',
    fontWeight: 500,
  },
});

// 转换边数据
const convertToFlowEdge = (edge: Edge): Edge => ({
  ...edge,
  type: 'smoothstep',
  animated: true,
  style: { stroke: '#9ca3af', strokeWidth: 2 },
  labelStyle: { fill: '#6b7280', fontSize: 11 },
});

export const NodeGraph = () => {
  const { 
    currentChapter, 
    selectedNodeId, 
    setSelectedNode, 
    createNode, 
    createEdge,
  } = useProjectStore();
  
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0, y: 0, visible: false
  });

  const initialNodes = currentChapter?.nodes.map(convertToFlowNode) || [];
  const initialEdges = currentChapter?.edges.map(convertToFlowEdge) || [];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const { fitView, zoomIn, zoomOut } = useReactFlow();

  // 同步数据变化
  React.useEffect(() => {
    if (currentChapter) {
      setNodes(currentChapter.nodes.map(convertToFlowNode));
      setEdges(currentChapter.edges.map(convertToFlowEdge));
    }
  }, [currentChapter?.id]);

  const onConnect = useCallback((connection: Connection) => {
    if (connection.source && connection.target) {
      createEdge(connection.source, connection.target, connection.sourceHandle || undefined);
      setEdges((eds) => addEdge({ ...connection, type: 'smoothstep' }, eds));
    }
  }, [createEdge, setEdges]);

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node.id);
  }, [setSelectedNode]);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setContextMenu({ x: 0, y: 0, visible: false });
  }, [setSelectedNode]);

  const onContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, visible: true });
  }, []);

  const handleAddNode = (type: ChapterNode['type']) => {
    const position = {
      x: 400 + Math.random() * 100,
      y: 200 + Math.random() * 100,
    };
    createNode(type, position);
    setContextMenu({ x: 0, y: 0, visible: false });
  };

  if (!currentChapter) {
    return (
      <div className="h-full flex items-center justify-center text-novel-muted">
        <div className="text-center">
          <div className="text-4xl mb-4">🗺️</div>
          <p>请选择或创建一个章节</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full relative" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes.map(n => ({
          ...n,
          selected: n.id === selectedNodeId,
        }))}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onContextMenu={onContextMenu}
        fitView
        attributionPosition="bottom-right"
      >
        <Background color="#e5e7eb" gap={20} />
        <Controls />
        <MiniMap 
          nodeStrokeWidth={3}
          nodeColor={(n) => nodeStyles[n.data?.type as string]?.borderColor || '#9ca3af'}
        />
        
        {/* 工具栏 */}
        <Panel position="top-left" className="m-4">
          <div className="bg-white rounded-lg shadow-lg border border-novel-border p-2 flex flex-col gap-2">
            <button 
              onClick={() => zoomIn()}
              className="p-2 hover:bg-novel-bg rounded-lg text-novel-muted"
              title="放大"
            >
              <ZoomIn size={18} />
            </button>
            <button 
              onClick={() => zoomOut()}
              className="p-2 hover:bg-novel-bg rounded-lg text-novel-muted"
              title="缩小"
            >
              <ZoomOut size={18} />
            </button>
            <button 
              onClick={() => fitView()}
              className="p-2 hover:bg-novel-bg rounded-lg text-novel-muted"
              title="适应屏幕"
            >
              <Maximize size={18} />
            </button>
          </div>
        </Panel>

        {/* 节点类型图例 */}
        <Panel position="bottom-left" className="m-4">
          <div className="bg-white rounded-lg shadow-lg border border-novel-border p-3">
            <div className="text-xs font-medium text-novel-muted mb-2">节点类型</div>
            <div className="space-y-1.5">
              {Object.entries(nodeStyles).map(([type, styles]) => (
                <div key={type} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: styles.borderColor }}
                  />
                  <span className="text-xs text-novel-text">{getNodeTypeLabel(type)}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-2 border-t border-novel-border text-xs text-novel-muted">
              右键空白处创建节点
            </div>
          </div>
        </Panel>

        {/* 统计信息 */}
        <Panel position="top-right" className="m-4">
          <div className="bg-white rounded-lg shadow-lg border border-novel-border px-4 py-2">
            <div className="flex items-center gap-4 text-sm">
              <span className="text-novel-muted">
                节点: <strong className="text-novel-text">{currentChapter.nodes.length}</strong>
              </span>
              <span className="text-novel-muted">
                连接: <strong className="text-novel-text">{currentChapter.edges.length}</strong>
              </span>
              <span className="text-novel-muted">
                结局: <strong className="text-novel-text">
                  {currentChapter.nodes.filter(n => n.type === 'end').length}
                </strong>
              </span>
            </div>
          </div>
        </Panel>
      </ReactFlow>

      {/* 右键菜单 */}
      {contextMenu.visible && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setContextMenu({ x: 0, y: 0, visible: false })}
          />
          <div 
            className="fixed z-50 bg-white rounded-lg shadow-xl border border-novel-border py-1 min-w-[160px]"
            style={{ left: contextMenu.x, top: contextMenu.y }}
          >
            <div className="px-3 py-1.5 text-xs font-medium text-novel-muted border-b border-novel-border">
              创建节点
            </div>
            {[
              { type: 'scene' as const, label: '场景节点', color: '#3b82f6' },
              { type: 'choice' as const, label: '选择节点', color: '#f59e0b' },
              { type: 'condition' as const, label: '条件节点', color: '#8b5cf6' },
              { type: 'end' as const, label: '结局节点', color: '#ef4444' },
            ].map(({ type, label, color }) => (
              <button
                key={type}
                onClick={() => handleAddNode(type)}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-novel-bg text-left"
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                {label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

import React from 'react';
