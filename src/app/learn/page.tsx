import type { Metadata } from "next";
import { LearnDashboard } from "@/components/learn-dashboard";

export const metadata: Metadata = {
  title: "Learning dashboard",
  description:
    "Track curriculum progress, stage unlocking, local statistics, and data controls.",
};

export default function LearnPage() {
  return <LearnDashboard />;
}
