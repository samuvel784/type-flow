import type { Metadata } from "next";
import { CustomPractice } from "@/components/custom-practice";

export const metadata: Metadata = {
  title: "Custom text practice",
  description:
    "Type your own passage with a countdown. Custom sessions are stored only in your browser and do not unlock stages.",
};

export default function CustomPage() {
  return <CustomPractice />;
}
