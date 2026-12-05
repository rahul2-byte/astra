import type { ReactNode } from "react";
import { EdgeFlowers } from "@/components/pixel-garden/EdgeFlowers";

/** A full-width rule with pixel flowers growing out of it, then a numbered heading row. */
export function SectionHead({ id, number, title, action }: { id: string; number: string; title: string; action?: ReactNode }) {
  const seed = Number.parseInt(number, 10) || 1;
  return (
    <>
      <div className="rule" aria-hidden="true"><EdgeFlowers seed={seed} side={seed % 2 === 0 ? "left" : "right"} /></div>
      <div className="sec-head">
        <h2 id={id}><span className="n" aria-hidden="true">{number}. </span>{title}</h2>
        {action}
      </div>
    </>
  );
}
