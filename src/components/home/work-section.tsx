import { Chip, SectionHeading } from "@/components/ui";
import { FlowDiagram } from "@/components/flow-diagram";
import { experience } from "@/content/experience";
import styles from "./home.module.css";

/** 02 / Work — the Intangles header row, then one row per workstream. */
export function WorkSection() {
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <SectionHeading index="02" title="Work" id="experience-title" />
      <div className={styles.workList}>
        <div className={`glass ${styles.workRow}`}>
          <time className={styles.workDate} dateTime="2022-04">
            {experience.dates}
          </time>
          <div>
            <h3 className={styles.workRole}>Machine Learning Engineer · Intangles · Pune, India</h3>
          </div>
          <p className={styles.metricLabel}>
            {experience.outcomes.map(({ value, label }) => `${value} ${label}`).join(" · ")}
          </p>
        </div>
        {experience.workstreams.map((workstream, index) => (
          <div className={`glass ${styles.workRow}`} key={workstream.title}>
            <span className={styles.workIndex} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className={styles.workTitle}>{workstream.title}</h3>
              <div className={styles.workPoints}>
                {workstream.points.map((point, pointIndex) => (
                  <p key={point} className={pointIndex === workstream.points.length - 1 ? styles.result : undefined}>
                    {point}
                  </p>
                ))}
              </div>
              <div className={styles.chipRow} aria-label={`${workstream.title} stack`}>
                {workstream.tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </div>
            </div>
            <div className={styles.workMetric}>
              <strong className={styles.metricValue}>{workstream.metric.value}</strong>
              <span className={styles.metricLabel}>{workstream.metric.label}</span>
            </div>
            <details className={styles.flowDetails}>
              <summary className={styles.detailsSummary}>Pipeline</summary>
              <FlowDiagram title={workstream.title} nodes={workstream.flow} />
            </details>
          </div>
        ))}
      </div>
    </section>
  );
}
