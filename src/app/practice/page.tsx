import type { Metadata } from "next";
import { FreePractice } from "@/components/free-practice";

export const metadata: Metadata = {
  title: "Free practice",
  description:
    "Practise a random curated exercise with an optional countdown timer. Free practice does not unlock curriculum stages.",
};

export default function PracticePage() {
  return <FreePractice />;
}
