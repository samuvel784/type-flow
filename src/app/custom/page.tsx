"use client";

import { useState } from "react";
import { TypingEngine } from "@/components/TypingEngine";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Clock, Keyboard, ArrowLeft, Home, Trophy } from "lucide-react";
import Link from "next/link";

export default function CustomPage() {
  const [customText, setCustomText] = useState("");
  const [timerLimit, setTimerLimit] = useState(60);
  const [isStarted, setIsStarted] = useState(false);

  if (isStarted) {
    return (
      <div className="container mx-auto px-4 py-6 sm:py-8 md:py-12 max-w-5xl space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <Button variant="ghost" onClick={() => setIsStarted(false)} className="rounded-full h-9 sm:h-10 px-3 sm:px-4 text-xs sm:text-sm">
            <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
            Exit Custom Mode
          </Button>
          <div className="flex items-center gap-2 px-3 sm:px-4 py-1 rounded-full bg-primary/10 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-widest border border-primary/20">
            <Zap className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            <span>Custom Challenge</span>
          </div>
        </div>
        
        <div className="bg-card border rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 shadow-sm">
          <TypingEngine 
            targetText={customText} 
            initialTime={timerLimit}
            isReverseTimer={true}
            onComplete={() => {}}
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

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8 md:py-12 max-w-3xl space-y-8 sm:space-y-12">
      <div className="text-center space-y-3 sm:space-y-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">Custom Typing Test</h1>
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground">Paste your own text and set a challenge for yourself.</p>
      </div>

      <Card className="border-2 shadow-lg">
        <CardContent className="p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8">
          <div className="space-y-2 sm:space-y-3">
            <Label htmlFor="text-input" className="text-[10px] sm:text-sm font-bold uppercase tracking-wider text-muted-foreground">Your Paragraph</Label>
            <Textarea 
              id="text-input"
              placeholder="Paste your text here..." 
              className="min-h-[150px] sm:min-h-[200px] text-sm sm:text-base md:text-lg rounded-xl sm:rounded-2xl resize-none p-4 sm:p-6"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            <div className="space-y-2 sm:space-y-3">
              <Label htmlFor="timer-input" className="text-[10px] sm:text-sm font-bold uppercase tracking-wider text-muted-foreground">Timer (Seconds)</Label>
              <div className="relative">
                <Clock className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                <Input 
                  id="timer-input"
                  type="number" 
                  min="10" 
                  max="600"
                  className="pl-10 sm:pl-12 h-12 sm:h-14 text-base sm:text-lg rounded-lg sm:rounded-xl font-mono"
                  value={timerLimit}
                  onChange={(e) => setTimerLimit(parseInt(e.target.value) || 0)}
                />
              </div>
            </div>
            
            <div className="flex flex-col justify-end">
              <Button 
                size="lg" 
                className="h-12 sm:h-14 rounded-lg sm:rounded-xl text-base sm:text-lg font-bold shadow-lg shadow-primary/20"
                disabled={!customText.trim() || timerLimit < 10}
                onClick={() => setIsStarted(true)}
              >
                <Keyboard className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Start Custom Session
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-muted/50 border border-border space-y-1 sm:space-y-2">
          <h3 className="font-bold text-sm sm:text-base">Reverse Timer</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">In custom mode, the clock counts down from your set time. Complete the text before it hits zero!</p>
        </div>
        <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-muted/50 border border-border space-y-1 sm:space-y-2">
          <h3 className="font-bold text-sm sm:text-base">Auto-Scroll</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">The typing box automatically scrolls to keep your current word in focus at all times.</p>
        </div>
      </div>

      <div className="text-center space-y-4 pt-6 sm:pt-8 border-t">
        <Link href="/">
          <Button className="h-10 sm:h-12 px-5 sm:px-6 rounded-full gap-2 font-semibold">
            <Home className="w-4 h-4 sm:w-5 sm:h-5" />
            Back to Home
          </Button>
        </Link>
        <div className="pt-4">
          <p className="text-xs sm:text-sm text-muted-foreground">© 2026 Samuvel. All rights reserved.</p>
          <p className="text-[10px] sm:text-xs text-muted-foreground/70">This website [Type Flow] and its content are owned by Samuvel.</p>
        </div>
      </div>
    </div>
  );
}
