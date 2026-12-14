import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui";

/** Numbered pixel section heading ("01 / About"); shared with the case-study pages. */
export function SectionHead({ id, number, title, action }: { id: string; number: string; title: string; action?: ReactNode }) {
  return <SectionHeading index={number} title={title} id={id} action={action} />;
}
