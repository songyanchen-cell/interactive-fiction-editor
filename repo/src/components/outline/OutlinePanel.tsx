import { useProjectStore } from '@/stores/projectStore';
import { NodeGraph } from './NodeGraph';
import { ReactFlowProvider } from 'reactflow';
import { NodeEditor } from '../editor/NodeEditor';

export const OutlinePanel = () => {
  const { selectedNodeId } = useProjectStore();

  return (
    <div className="h-full flex">
      {/* 左侧：节点图谱 */}
      <div className={`${selectedNodeId ? 'w-1/2' : 'w-full'} h-full border-r border-novel-border`}>
        <ReactFlowProvider>
          <NodeGraph />
        </ReactFlowProvider>
      </div>

      {/* 右侧：节点编辑器 */}
      {selectedNodeId && (
        <div className="w-1/2 h-full">
          <NodeEditor />
        </div>
      )}
    </div>
  );
};
