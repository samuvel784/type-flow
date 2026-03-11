"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Trophy, Shuffle, ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Challenge {
  id: number;
  text: string;
  difficulty: "easy" | "medium" | "hard" | "very hard";
  topic: string;
}

export default function ChallengesPage() {
  const router = useRouter();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(48);

  const handleRandom = useCallback(() => {
    const randomId = Math.floor(Math.random() * 1000) + 1;
    router.push(`/practice?id=${randomId}`);
  }, [router]);

  useEffect(() => {
    async function loadChallenges() {
      try {
        const response = await fetch("/data/challenges.json");
        const data = await response.json();
        setChallenges(data);
      } catch (error) {
        console.error("Failed to load challenges", error);
      } finally {
        setLoading(false);
      }
    }
    loadChallenges();
  }, []);

  const filteredChallenges = useMemo(() => {
    return challenges.filter(c => {
      const matchesSearch = 
        c.text.toLowerCase().includes(search.toLowerCase()) || 
        c.topic.toLowerCase().includes(search.toLowerCase()) ||
        c.id.toString().includes(search);
      const matchesDifficulty = difficultyFilter === "all" || c.difficulty === difficultyFilter;
      return matchesSearch && matchesDifficulty;
    });
  }, [challenges, search, difficultyFilter]);

  const displayedChallenges = filteredChallenges.slice(0, visibleCount);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8 md:py-12 space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:gap-6">
        <div className="space-y-1 sm:space-y-2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight flex items-center gap-2 sm:gap-3">
            <Trophy className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-primary" />
            Challenge Library
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground">Choose from 1,000 unique typing tests to sharpen your skills.</p>
        </div>
        <Button size="lg" onClick={handleRandom} className="w-full sm:w-auto rounded-full px-6 sm:px-8 shadow-lg shadow-primary/20 h-11 sm:h-12">
          <Shuffle className="w-4 h-4 mr-2" />
          Random Challenge
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:gap-4 sticky top-[57px] sm:top-[65px] z-40 bg-background/95 backdrop-blur py-3 sm:py-4 border-y -mx-4 px-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search by topic, text, or ID..." 
            className="pl-10 h-10 sm:h-11 rounded-lg sm:rounded-xl text-sm sm:text-base"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="overflow-x-auto -mx-4 px-4 pb-1">
          <Tabs value={difficultyFilter} onValueChange={setDifficultyFilter}>
            <TabsList className="h-9 sm:h-11 p-1 rounded-lg sm:rounded-xl bg-muted/50 w-max min-w-full sm:min-w-0">
              <TabsTrigger value="all" className="rounded-md sm:rounded-lg px-3 sm:px-6 text-xs sm:text-sm">All</TabsTrigger>
              <TabsTrigger value="easy" className="rounded-md sm:rounded-lg px-3 sm:px-6 text-xs sm:text-sm">Easy</TabsTrigger>
              <TabsTrigger value="medium" className="rounded-md sm:rounded-lg px-3 sm:px-6 text-xs sm:text-sm">Medium</TabsTrigger>
              <TabsTrigger value="hard" className="rounded-md sm:rounded-lg px-3 sm:px-6 text-xs sm:text-sm">Hard</TabsTrigger>
              <TabsTrigger value="very hard" className="rounded-md sm:rounded-lg px-3 sm:px-6 text-xs sm:text-sm whitespace-nowrap">Very Hard</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
        {displayedChallenges.map((c) => (
          <Link key={c.id} href={`/practice?id=${c.id}`}>
            <Card className="h-full hover:border-primary/50 hover:shadow-md transition-all group overflow-hidden">
              <CardContent className="p-4 sm:p-5 flex flex-col h-full space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] sm:text-xs font-bold text-muted-foreground uppercase tracking-widest">#{c.id}</span>
                  <Badge variant={c.difficulty === "easy" ? "secondary" : c.difficulty === "medium" ? "default" : "destructive"} className="capitalize text-[10px] sm:text-xs">
                    {c.difficulty}
                  </Badge>
                </div>
                <div className="space-y-1 sm:space-y-2 flex-grow">
                  <h3 className="font-bold text-xs sm:text-sm uppercase tracking-wider text-primary">{c.topic}</h3>
                  <p className="text-xs sm:text-sm font-mono line-clamp-3 text-muted-foreground group-hover:text-foreground transition-colors">
                    {c.text}
                  </p>
                </div>
                <div className="flex items-center text-primary text-[10px] sm:text-xs font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform pt-1 sm:pt-2">
                  Start Practice
                  <ArrowRight className="ml-1 w-3 h-3" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {visibleCount < filteredChallenges.length && (
        <div className="flex justify-center pt-6 sm:pt-8">
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => setVisibleCount(prev => prev + 48)}
            className="rounded-full px-8 sm:px-12 border-2 h-11 sm:h-12"
          >
            Load More Challenges
          </Button>
        </div>
      )}

      {filteredChallenges.length === 0 && (
        <div className="text-center py-16 sm:py-24 space-y-4">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
            <Search className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold">No challenges found</h3>
          <p className="text-sm sm:text-base text-muted-foreground">Try adjusting your search or filters.</p>
          <Button variant="link" onClick={() => { setSearch(""); setDifficultyFilter("all"); }}>
            Clear all filters
          </Button>
        </div>
      )}

      <div className="flex flex-col items-center gap-4 py-6 sm:py-8 border-t mt-8 sm:mt-12">
        <Link href="/">
          <Button className="h-10 sm:h-12 px-5 sm:px-6 rounded-full gap-2 font-semibold">
            <Home className="w-4 h-4 sm:w-5 sm:h-5" />
            Back to Home
          </Button>
        </Link>
        <div className="text-center space-y-1">
          <p className="text-xs sm:text-sm text-muted-foreground">© 2026 Samuvel. All rights reserved.</p>
          <p className="text-[10px] sm:text-xs text-muted-foreground/70">This website [TypeFlow] and its content are owned by Samuvel.</p>
        </div>
      </div>
    </div>
  );
}
