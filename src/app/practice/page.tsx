"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { TypingEngine } from "@/components/TypingEngine";
import { Button } from "@/components/ui/button";
import { Keyboard, ArrowLeft, Shuffle, Trophy, Home } from "lucide-react";
import Link from "next/link";

interface Challenge {
  id: number;
  text: string;
  difficulty: string;
  topic?: string;
}

function PracticeContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadChallenge() {
      setLoading(true);
      try {
        const response = await fetch("/data/challenges.json");
        const challenges: Challenge[] = await response.json();
        
        const idParam = searchParams.get("id");
        let selected: Challenge;
        
        if (idParam) {
          const id = parseInt(idParam);
          selected = challenges.find(c => c.id === id) || challenges[0];
        } else {
          selected = challenges[0];
          router.replace("/practice?id=1");
          return;
        }
        
        setChallenge(selected);
      } catch (error) {
        console.error("Failed to load challenges", error);
      } finally {
        setLoading(false);
      }
    }
    
    loadChallenge();
  }, [searchParams, router]);

  const handleNext = () => {
    if (challenge) {
      const nextId = challenge.id < 1000 ? challenge.id + 1 : 1;
      router.push(`/practice?id=${nextId}`);
    }
  };

  const handleRandom = () => {
    const randomId = Math.floor(Math.random() * 1000) + 1;
    router.push(`/practice?id=${randomId}`);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm sm:text-base text-muted-foreground animate-pulse">Loading challenge...</p>
      </div>
    );
  }

  if (!challenge) return null;

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8 md:py-12 max-w-5xl space-y-6 sm:space-y-8 min-h-[calc(100vh-200px)] flex flex-col">
      <div className="flex flex-col gap-4">
        <div className="space-y-2">
          <Link href="/">
            <Button variant="outline" size="sm" className="rounded-full h-8 sm:h-9 px-4 gap-2 text-xs sm:text-sm">
              <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2 sm:gap-3">
            <Keyboard className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
            <span className="truncate">Level {challenge.id}: {challenge.topic || "Practice"}</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">Focus on accuracy and rhythm. Speed will follow.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Button variant="outline" onClick={handleRandom} className="rounded-full h-9 sm:h-10 px-3 sm:px-4 text-xs sm:text-sm">
            <Shuffle className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
            Random
          </Button>
          <Link href="/challenges">
            <Button variant="secondary" className="rounded-full h-9 sm:h-10 px-3 sm:px-4 text-xs sm:text-sm">
              <Trophy className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              Challenges
            </Button>
          </Link>
        </div>
      </div>

      <div className="bg-card border rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 shadow-sm flex-grow">
        <TypingEngine 
          targetText={challenge.text} 
          challengeId={challenge.id}
          onComplete={(results) => {
            console.log("Challenge complete!", results);
          }}
        />
      </div>

      <div className="flex flex-col items-center gap-4 py-6 sm:py-8 border-t mt-auto">
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/">
            <Button className="h-10 sm:h-12 px-4 sm:px-6 rounded-full gap-2 font-semibold text-sm sm:text-base">
              <Home className="w-4 h-4 sm:w-5 sm:h-5" />
              Home
            </Button>
          </Link>
          <Link href="/challenges">
            <Button variant="secondary" className="h-10 sm:h-12 px-4 sm:px-6 rounded-full gap-2 font-semibold text-sm sm:text-base">
              <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />
              Challenges
            </Button>
          </Link>
        </div>
        <div className="text-center space-y-1">
          <p className="text-xs sm:text-sm text-muted-foreground">© 2026 Samuvel. All rights reserved.</p>
          <p className="text-[10px] sm:text-xs text-muted-foreground/70">This website [TypeFlow] and its content are owned by Samuvel.</p>
        </div>
      </div>
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <PracticeContent />
    </Suspense>
  );
}
