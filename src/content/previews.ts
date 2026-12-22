import type { Project } from "@/content/projects";

export type PreviewBar = { label: string; value: number; display: string; accent?: boolean };
export type BarPreview = { title: string; note: string; bars: PreviewBar[] };

const number = (text: string) => Number(text.replace(/,/g, ""));

/**
 * The result that stands in for a project in lists and in its hero, read straight from the
 * project's evidence table so the two can never disagree. Bars are always drawn to scale from zero.
 */
export function barPreview(project: Project): BarPreview | null {
  const row = (measure: string) => project.evidence?.rows.find(([name]) => name === measure);

  if (project.slug === "lora-reproduction") {
    const params = row("Trainable parameters");
    if (!params) return null;
    return {
      title: "trainable params",
      note: "drawn to scale",
      bars: [
        { label: "Full fine-tuning", value: number(params[2]), display: params[2] },
        { label: "Custom LoRA", value: number(params[1]), display: params[1], accent: true },
      ],
    };
  }

  if (project.slug === "movie-recommendation-system") {
    const ndcg = row("NDCG@10");
    if (!ndcg) return null;
    return {
      title: "NDCG@10",
      note: "offline, higher is better",
      bars: [
        { label: "Popularity", value: number(ndcg[1]), display: number(ndcg[1]).toFixed(3) },
        { label: "Rank fusion", value: number(ndcg[2]), display: number(ndcg[2]).toFixed(3) },
        { label: "LightGBM", value: number(ndcg[3]), display: number(ndcg[3]).toFixed(3), accent: true },
      ],
    };
  }

  return null;
}
