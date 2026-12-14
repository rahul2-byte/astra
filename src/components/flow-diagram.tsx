import type { FlowNode } from "@/content/experience";
import { FlowChart } from "./flow-chart";

/** A Work pipeline: one stage per node, joined by arrows. Labels and details come from the experience content unchanged. */
export function FlowDiagram({ title, nodes }: { title: string; nodes: FlowNode[] }) {
  return <FlowChart label={`${title} pipeline`} stages={nodes.map((node) => ({ nodes: [node] }))} />;
}
