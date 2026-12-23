import { Chip } from "@/components/ui";
import { Band } from "@/components/pixel/band";
import { PixelSprite } from "@/components/pixel/pixel-sprite";
import { QuestMap } from "@/components/quest-map";
import { stickerFor } from "@/content/art";
import { experience } from "@/content/experience";
import styles from "./home.module.css";

type Comparison = { label: string; value: number; display: string }[];

/** Before and after bars, drawn to scale from zero. */
function BeforeAfter({ bars }: { bars: Comparison }) {
  const max = Math.max(...bars.map(({ value }) => value));
  return (
    <ul className={styles.compare} aria-label="Monthly theft alerts before and after smoothing">
      {bars.map(({ label, value, display }, index) => (
        <li key={label}>
          <span>{label}</span>
          <span className={styles.compareTrack}>
            <span className={index === bars.length - 1 ? styles.compareAccent : undefined} style={{ width: `${(value / max) * 100}%` }} />
          </span>
          <span>{display}</span>
        </li>
      ))}
    </ul>
  );
}

/** 01 / Work: the employer line, then one row per workstream with its sticker and result on the left. */
export function WorkSection() {
  return (
    <Band id="experience" index="01" title="Work" paper="white" seed={7}>
      <div className={styles.employer}>
        <h3 className={styles.workRole}>Machine Learning Engineer at Intangles</h3>
        <time className={styles.workDate} dateTime="2022-04">
          {experience.dates}
        </time>
      </div>
      <div className={styles.workList}>
        {experience.workstreams.map((workstream) => (
          <article id={workstream.id} className={styles.workRow} key={workstream.id} aria-labelledby={`${workstream.id}-title`}>
            <div className={styles.workMetric}>
              <PixelSprite art={stickerFor[workstream.id]} scale={5} sticker className={styles.workSticker} />
              <strong className={workstream.metric.value.length > 8 ? `${styles.workValue} ${styles.workValueText}` : styles.workValue}>
                {workstream.metric.value}
              </strong>
              <span className={styles.metricLabel}>{workstream.metric.label}</span>
              {"comparison" in workstream && workstream.comparison ? <BeforeAfter bars={workstream.comparison} /> : null}
            </div>
            <div className={styles.workBody}>
              <h3 id={`${workstream.id}-title`} className={styles.workTitle}>{workstream.title}</h3>
              <dl className={styles.workPoints}>
                {workstream.points.map(({ label, text }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
              <div className={styles.chipRow} role="group" aria-label={`${workstream.title} stack`}>
                {workstream.tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </div>
            </div>
            <details className={styles.flowDetails}>
              <summary className={styles.detailsSummary}>See how it works</summary>
              <div className={styles.pipeline}>
                <QuestMap label={`${workstream.title} pipeline`} stops={workstream.flow.map(({ label, icon, detail }) => ({ title: label, icon, text: detail }))} />
              </div>
            </details>
          </article>
        ))}
      </div>
    </Band>
  );
}
