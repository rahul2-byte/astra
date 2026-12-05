import type { CSSProperties } from "react";
import type { FlowNode } from "@/content/experience";

/** A pipeline of numbered nodes joined by short arrows, horizontal on wide screens and vertical on phones. */
export function FlowDiagram({ title, nodes }: { title: string; nodes: FlowNode[] }) {
  return (
    <ol className={`xflow${nodes.length > 4 ? " xflow--snake" : ""}`} aria-label={`${title} pipeline`} style={{ "--n": nodes.length } as CSSProperties}>
      {nodes.map((node, index) => (
        <li key={node.label} style={{ "--i": index } as CSSProperties}>
          <span className="xn" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <strong>{node.label}</strong>
          <span className="xd">{node.detail}</span>
          {index < nodes.length - 1 ? <span className="xe" aria-hidden="true"><i /></span> : null}
        </li>
      ))}
    </ol>
  );
}
