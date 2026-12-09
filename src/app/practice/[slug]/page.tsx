import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChallengePractice } from "@/components/challenge-practice";
import {
  getChallenge,
  getNextChallenge,
  CHALLENGES,
} from "@/content/catalog";
import { getStage } from "@/content/curriculum";

interface ChallengePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CHALLENGES.map((challenge) => ({ slug: challenge.slug }));
}

export async function generateMetadata({
  params,
}: ChallengePageProps): Promise<Metadata> {
  const { slug } = await params;
  const challenge = getChallenge(slug);
  if (!challenge) return { title: "Exercise not found" };
  return {
    title: `${challenge.title} · Stage ${challenge.stageId}`,
    description: challenge.objective,
  };
}

export default async function ChallengePage({ params }: ChallengePageProps) {
  const { slug } = await params;
  const challenge = getChallenge(slug);
  if (!challenge) notFound();
  const next = getNextChallenge(challenge) ?? null;
  const stage = getStage(challenge.stageId);

  return (
    <div>
      <p className="sr-only">{stage.objective}</p>
      <ChallengePractice challenge={challenge} next={next} />
    </div>
  );
}
