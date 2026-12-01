import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

const title = "Rahul Singh | Machine Learning Engineer at Intangles";
const description = "Rahul Singh is a Machine Learning Engineer at Intangles in Pune. He works with vehicle telemetry and builds independent projects in financial research, recommendation systems, and model fine-tuning.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
  },
};

export default function Home() {
  return <HomePage />;
}
