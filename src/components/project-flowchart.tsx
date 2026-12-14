import type { Flow } from "@/content/diagrams";
import { FlowChart } from "./flow-chart";
import styles from "@/components/case-study/case-study.module.css";

/** A case-study diagram: a glass card with a title, the shared arrow flow chart, and the selected step's description. */
export function ProjectFlowchart({ flow }: { flow: Flow }) {
  return (
    <figure className={styles.flow}>
      <figcaption className={styles.flowHead}>
        <strong>{flow.title}</strong>
        <span>{flow.intro}</span>
      </figcaption>
      <FlowChart label={flow.title} stages={flow.stages} />
    </figure>
  );
}
