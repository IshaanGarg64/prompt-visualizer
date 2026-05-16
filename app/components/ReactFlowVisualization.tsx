'use client';

import React, { useCallback, useMemo } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  BackgroundVariant,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';

interface ReactFlowVisualizationProps {
  topology: {
    nodes: Array<{
      id: string;
      label: string;
      type: string;
      position?: { x: number; y: number };
    }>;
    links: Array<{
      id: string;
      source: string;
      target: string;
    }>;
  };
  concept: string;
}

interface NodeData {
  label: string;
}

const nodeTypes = {
  router: ({ data }: { data: NodeData }) => (
    <div className="px-4 py-2 shadow-md rounded-md bg-blue-500 border-2 border-blue-700">
      <div className="flex items-center">
        <div className="w-3 h-3 bg-blue-300 rounded-full mr-2"></div>
        <div className="text-white font-bold">{data.label}</div>
      </div>
    </div>
  ),
  host: ({ data }: { data: NodeData }) => (
    <div className="px-4 py-2 shadow-md rounded-md bg-green-500 border-2 border-green-700">
      <div className="flex items-center">
        <div className="w-3 h-3 bg-green-300 rounded-full mr-2"></div>
        <div className="text-white font-bold">{data.label}</div>
      </div>
    </div>
  ),
};

export default function ReactFlowVisualization({ topology, concept }: ReactFlowVisualizationProps) {
  const initialNodes: Node[] = useMemo(() =>
    topology.nodes.map((node, index) => ({
      id: node.id,
      type: node.type === 'router' ? 'router' : 'host',
      position: node.position || { x: index * 200, y: Math.random() * 200 },
      data: { label: node.label },
    })), [topology.nodes]
  );

  const initialEdges: Edge[] = useMemo(() =>
    topology.links.map((link) => ({
      id: link.id,
      source: link.source,
      target: link.target,
      type: 'smoothstep',
      style: { stroke: '#64748b', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#64748b' },
    })), [topology.links]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="w-full h-96 bg-gray-50 rounded-lg border border-gray-200">
      <div className="p-3 bg-white border-b border-gray-200">
        <h4 className="text-sm font-medium text-gray-700">{concept} - Network Topology</h4>
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gray-50"
      >
        <Controls />
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
      </ReactFlow>
    </div>
  );
}