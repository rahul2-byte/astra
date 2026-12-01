"use client";

import "@xyflow/react/dist/style.css";
import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import {
  Background,
  BackgroundVariant,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  useReactFlow,
  useStore,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import type { Flow } from "@/content/diagrams";

type StepData = { label: string; selected: boolean; vertical: boolean; controls: string; onSelect: () => void };
type LaneData = { caption: string };
type StepNode = Node<StepData, "step">;
type LaneNode = Node<LaneData, "lane">;

function StepNodeView({ data }: NodeProps<StepNode>) {
  return (
    <>
      <Handle type="target" position={data.vertical ? Position.Top : Position.Left} isConnectable={false} className="flow-handle" />
      <button type="button" className="flow-step" aria-pressed={data.selected} aria-controls={data.controls} onClick={data.onSelect}>
        {data.label}
      </button>
      <Handle type="source" position={data.vertical ? Position.Bottom : Position.Right} isConnectable={false} className="flow-handle" />
    </>
  );
}

function LaneNodeView({ data }: NodeProps<LaneNode>) {
  return <span className="flow-lane-caption">{data.caption}</span>;
}

/** React Flow only fits the view once at mount, so refit whenever the canvas is resized. */
function AutoFit() {
  const { fitView } = useReactFlow();
  const width = useStore((state) => state.width);
  const height = useStore((state) => state.height);
  useEffect(() => {
    fitView({ padding: 0.06, maxZoom: 1 });
  }, [fitView, width, height]);
  return null;
}

const nodeTypes = { step: StepNodeView, lane: LaneNodeView };

const NODE_H = 60;
const LANE_PAD = 8;
const LANE_HEAD = 24;

function buildGraph(flow: Flow, vertical: boolean, selected: string, controls: string, select: (id: string) => void) {
  const nodeW = vertical ? 148 : 132;
  const gapY = 12;
  const gapMain = vertical ? 40 : 32;
  const perRow = vertical ? 2 : 1;

  // Size of each stage's content block.
  const blocks = flow.stages.map((stage) => {
    const count = stage.nodes.length;
    const cols = Math.min(count, perRow);
    const rows = Math.ceil(count / perRow);
    const head = stage.caption ? LANE_HEAD : 0;
    const pad = stage.caption ? LANE_PAD : 0;
    const width = cols * nodeW + (cols - 1) * 12 + pad * 2;
    const height = rows * NODE_H + (rows - 1) * gapY + head + pad * 2;
    return { count, cols, rows, head, pad, width, height };
  });

  const crossSize = vertical ? Math.max(...blocks.map((b) => b.width)) : Math.max(...blocks.map((b) => b.height));
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  let cursor = 0;

  flow.stages.forEach((stage, s) => {
    const block = blocks[s];
    const main = cursor;
    const cross = (crossSize - (vertical ? block.width : block.height)) / 2;
    const left = vertical ? cross : main;
    const top = vertical ? main : cross;

    if (stage.caption) {
      nodes.push({
        id: `lane-${s}`,
        type: "lane",
        position: { x: left, y: top },
        width: block.width,
        height: block.height,
        data: { caption: stage.caption },
        draggable: false,
        selectable: false,
        focusable: false,
        zIndex: -1,
      } satisfies LaneNode);
    }

    stage.nodes.forEach((node, i) => {
      const id = `${s}-${i}`;
      const col = i % block.cols;
      const row = Math.floor(i / block.cols);
      nodes.push({
        id,
        type: "step",
        position: { x: left + block.pad + col * (nodeW + 12), y: top + block.pad + block.head + row * (NODE_H + gapY) },
        width: nodeW,
        height: NODE_H,
        data: { label: node.label, selected: selected === id, vertical, controls, onSelect: () => select(id) },
        draggable: false,
        focusable: false,
      } satisfies StepNode);

      const next = flow.stages[s + 1];
      next?.nodes.forEach((_, j) => {
        const active = selected === id;
        edges.push({
          id: `e-${id}-${s + 1}-${j}`,
          source: id,
          target: `${s + 1}-${j}`,
          type: "smoothstep",
          animated: active,
          markerEnd: { type: MarkerType.ArrowClosed, width: 16, height: 16, color: active ? "#ffffff" : "#8aa2e6" },
          style: { stroke: active ? "#ffffff" : "#8aa2e6", strokeWidth: active ? 2.25 : 1.75 },
        });
      });
    });

    cursor += (vertical ? block.height : block.width) + gapMain;
  });

  const total = cursor - gapMain;
  return { nodes, edges, width: vertical ? crossSize : total, height: vertical ? total : crossSize };
}

function subscribeNarrow(callback: () => void) {
  const query = window.matchMedia?.("(max-width: 720px)");
  query?.addEventListener("change", callback);
  return () => query?.removeEventListener("change", callback);
}

export function ProjectFlowchart({ flow }: { flow: Flow }) {
  const detailId = useId();
  const [selected, setSelected] = useState("0-0");
  const vertical = useSyncExternalStore(subscribeNarrow, () => window.matchMedia?.("(max-width: 720px)").matches ?? false, () => false);
  const graph = useMemo(() => buildGraph(flow, vertical, selected, detailId, setSelected), [flow, vertical, selected, detailId]);
  const [stageIndex, nodeIndex] = selected.split("-").map(Number);
  const node = flow.stages[stageIndex].nodes[nodeIndex];

  return (
    <figure className="flow">
      <figcaption className="flow-head">
        <strong>{flow.title}</strong>
        <span>{flow.intro}</span>
      </figcaption>
      <div className="flow-canvas" style={{ aspectRatio: `${graph.width + 32} / ${graph.height + 32}`, maxHeight: graph.height + 32 }}>
        <ReactFlow
          key={vertical ? "vertical" : "horizontal"}
          nodes={graph.nodes}
          edges={graph.edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.06, maxZoom: 1 }}
          minZoom={0.1}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          panOnDrag={false}
          panOnScroll={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          preventScrolling={false}
          proOptions={{ hideAttribution: false }}
          attributionPosition="bottom-left"
        >
          <AutoFit />
          <Background variant={BackgroundVariant.Dots} gap={20} size={1.4} color="rgba(255,255,255,0.16)" />
        </ReactFlow>
      </div>
      <p id={detailId} className="flow-detail" aria-live="polite">
        <strong>{node.label}</strong> {node.detail}
      </p>
    </figure>
  );
}
