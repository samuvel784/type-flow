import type { Metadata } from "next";
import { ChallengeLibrary } from "@/components/challenge-library";
import { CHALLENGES } from "@/content/catalog";

export const metadata: Metadata = {
  title: "Exercise library",
  description: `Browse all ${CHALLENGES.length} TypeFlow exercises across 15 stages.`,
};

export default function ChallengesPage() {
  return <ChallengeLibrary />;
}
