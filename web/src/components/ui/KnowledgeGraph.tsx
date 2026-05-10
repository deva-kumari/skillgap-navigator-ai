"use client";

import { useCallback, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
  MarkerType,
  Handle,
  Position,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

interface KnowledgeGraphProps {
  nodes: string[];
  edges: [string, string][];
  matchedSkills?: string[];
}

function SkillNode({ data }: { data: { label: string; matched: boolean } }) {
  return (
    <div
      className={`rounded-lg border px-4 py-2 text-xs font-medium shadow-lg transition-all ${
        data.matched
          ? "border-[#10b981]/40 bg-[#10b981]/15 text-[#10b981]"
          : "border-[#27272a] bg-[#18181b] text-[#a1a1aa]"
      }`}
    >
      <Handle type="target" position={Position.Left} className="!bg-[#27272a] !w-2 !h-2 !border-0" />
      {data.label}
      <Handle type="source" position={Position.Right} className="!bg-[#10b981] !w-2 !h-2 !border-0" />
    </div>
  );
}

const nodeTypes = { skill: SkillNode };

export function KnowledgeGraph({ nodes: nodeNames, edges: edgePairs, matchedSkills = [] }: KnowledgeGraphProps) {
  const cols = 3;
  const xGap = 220;
  const yGap = 100;

  const nodes: Node[] = useMemo(
    () =>
      nodeNames.map((name, i) => ({
        id: name,
        type: "skill",
        position: { x: (i % cols) * xGap, y: Math.floor(i / cols) * yGap },
        data: { label: name, matched: matchedSkills.includes(name) },
      })),
    [nodeNames, matchedSkills]
  );

  const edges: Edge[] = useMemo(
    () =>
      edgePairs.map(([source, target]) => ({
        id: `${source}-${target}`,
        source,
        target,
        animated: true,
        style: { stroke: "#27272a", strokeWidth: 1.5 },
        markerEnd: { type: MarkerType.ArrowClosed, color: "#10b981", width: 16, height: 16 },
      })),
    [edgePairs]
  );

  return (
    <div className="h-[450px] w-full rounded-xl border border-[#27272a] bg-[#111111] overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        proOptions={{ hideAttribution: true }}
        minZoom={0.5}
        maxZoom={2}
      >
        <Background color="#27272a" gap={20} size={1} />
        <Controls
          className="!bg-[#18181b] !border-[#27272a] !rounded-lg !shadow-lg [&>button]:!bg-[#18181b] [&>button]:!border-[#27272a] [&>button]:!text-[#a1a1aa] [&>button:hover]:!bg-[#27272a]"
        />
      </ReactFlow>
    </div>
  );
}
