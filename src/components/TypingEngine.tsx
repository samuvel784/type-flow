"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Volume2, VolumeX, Timer, Trophy, Home, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

interface TypingEngineProps {
  targetText: string;
  onComplete?: (results: TypingResults) => void;
  challengeId?: number;
  initialTime?: number;
  isReverseTimer?: boolean;
}

export interface TypingResults {
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  timeTaken: number;
}

type CharStatus = "pending" | "active" | "correct" | "incorrect";

interface CharObj {
  char: string;
  index: number;
  status: CharStatus;
}

export function TypingEngine({
  targetText,
  onComplete,
  challengeId,
  initialTime = 0,
  isReverseTimer = false,
}: TypingEngineProps) {
  // Core state — use refs for values that don't need to trigger renders
  const [userInput, setUserInput] = useState("");
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [timeDisplay, setTimeDisplay] = useState(isReverseTimer ? initialTime : 0);
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);
  const [isCaseSensitive, setIsCaseSensitive] = useState(true);
  const [totalErrors, setTotalErrors] = useState(0); // cumulative errors ever made
  const [finalTimeTaken, setFinalTimeTaken] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const activeCharRef = useRef<HTMLSpanElement>(null);
  const startTimeRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // Track errors per position: true = was ever wrong at this index
  const errorMapRef = useRef<Set<number>>(new Set());

  // ── Auto-focus on mount and on targetText change
  useEffect(() => {
    inputRef.current?.focus();
  }, [targetText]);

  // ── Reset everything when targetText changes
  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    startTimeRef.current = null;
    errorMapRef.current = new Set();

    setUserInput("");
    setIsStarted(false);
    setIsFinished(false);
    setWpm(0);
    setAccuracy(100);
    setTimeDisplay(isReverseTimer ? initialTime : 0);
    setTotalErrors(0);
    setFinalTimeTaken(0);

    setTimeout(() => inputRef.current?.focus(), 0);
  }, [initialTime, isReverseTimer]);

  useEffect(() => {
    reset();
  }, [targetText, reset]);

  // ── Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // ── Start / stop the live timer
  useEffect(() => {
    if (isStarted && !isFinished) {
      intervalRef.current = setInterval(() => {
        const now = Date.now();
        const elapsed = (now - (startTimeRef.current ?? now)) / 1000;

        if (isReverseTimer) {
          const remaining = Math.max(0, initialTime - elapsed);
          setTimeDisplay(Math.ceil(remaining));
          if (remaining <= 0) {
            // Time's up — finish
            if (intervalRef.current) clearInterval(intervalRef.current);
            setIsFinished(true);
            setFinalTimeTaken(initialTime);
          }
        } else {
          setTimeDisplay(Math.floor(elapsed));
        }

        // Live WPM — (correct chars / 5) / minutes elapsed
        const minutes = elapsed / 60;
        if (minutes > 0) {
          // Count correct chars typed so far (live)
          const input = inputRef.current?.value ?? "";
          let correctSoFar = 0;
          for (let i = 0; i < input.length; i++) {
            const a = input[i];
            const b = targetText[i];
            if (a === undefined || b === undefined) continue;
            const match = isCaseSensitive
              ? a.normalize() === b.normalize()
              : a.toLowerCase().normalize() === b.toLowerCase().normalize();
            if (match) correctSoFar++;
          }
          setWpm(Math.round((correctSoFar / 5) / minutes));
        }
      }, 200);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isStarted, isFinished, isReverseTimer, initialTime, isCaseSensitive, targetText]);

  // ── Scroll active character into view
  useEffect(() => {
    if (activeCharRef.current && textContainerRef.current) {
      const container = textContainerRef.current;
      const char = activeCharRef.current;
      const charTop = char.offsetTop;
      const containerHeight = container.clientHeight;
      // Keep cursor in top ~60% of the container
      if (charTop > containerHeight * 0.4) {
        container.scrollTo({ top: charTop - containerHeight * 0.3, behavior: "smooth" });
      } else if (charTop < 10) {
        container.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }, [userInput]);

  const playKeySound = useCallback(() => {
    if (!isSoundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch {}
  }, [isSoundEnabled]);

  // ── Main input handler — supports backspace
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (isFinished) return;
      const value = e.target.value;

      // Only allow typing within the target length
      if (value.length > targetText.length) return;

      // Start timer on first character
      if (!isStarted && value.length > 0) {
        setIsStarted(true);
        startTimeRef.current = Date.now();
      }

      playKeySound();
      setUserInput(value);

      // ── Track errors cumulatively: if char at position i is wrong, record it
      for (let i = 0; i < value.length; i++) {
        const a = value[i];
        const b = targetText[i];
        if (a === undefined || b === undefined) continue;
        const match = isCaseSensitive
          ? a.normalize() === b.normalize()
          : a.toLowerCase().normalize() === b.toLowerCase().normalize();
        if (!match) {
          errorMapRef.current.add(i);
        }
      }

      // Count correct chars at current positions
      let correctChars = 0;
      for (let i = 0; i < value.length; i++) {
        const a = value[i];
        const b = targetText[i];
        if (a === undefined || b === undefined) continue;
        const match = isCaseSensitive
          ? a.normalize() === b.normalize()
          : a.toLowerCase().normalize() === b.toLowerCase().normalize();
        if (match) correctChars++;
      }

      const totalTyped = value.length;
      const newAccuracy = totalTyped > 0 ? Math.round((correctChars / totalTyped) * 100) : 100;
      setAccuracy(newAccuracy);
      setTotalErrors(errorMapRef.current.size);

      // ── Check completion
      if (value.length === targetText.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsFinished(true);

        const elapsed = (Date.now() - (startTimeRef.current ?? Date.now())) / 1000;
        const minutes = elapsed / 60;
        const finalWpm = minutes > 0 ? Math.round((correctChars / 5) / minutes) : 0;
        const taken = Math.round(elapsed);

        setWpm(finalWpm);
        setFinalTimeTaken(taken);
        if (!isReverseTimer) setTimeDisplay(taken);

        if (onComplete) {
          onComplete({
            wpm: finalWpm,
            accuracy: newAccuracy,
            correctChars,
            incorrectChars: targetText.length - correctChars,
            timeTaken: elapsed,
          });
        }
      }
    },
    [isFinished, isStarted, targetText, isCaseSensitive, isReverseTimer, playKeySound, onComplete]
  );

  // ── Prevent paste
  const handlePaste = (e: React.ClipboardEvent) => e.preventDefault();

  // ── Build character display array
  const characters = useMemo<CharObj[]>(() => {
    return targetText.split("").map((char, index) => {
      let status: CharStatus = "pending";
      if (index === userInput.length) {
        status = "active";
      } else if (index < userInput.length) {
        const a = userInput[index];
        const b = char;
        if (a !== undefined && b !== undefined) {
          const match = isCaseSensitive
            ? a.normalize() === b.normalize()
            : a.toLowerCase().normalize() === b.toLowerCase().normalize();
          status = match ? "correct" : "incorrect";
        } else {
          status = "incorrect";
        }
      }
      return { char, index, status };
    });
  }, [targetText, userInput, isCaseSensitive]);

  const progress = targetText.length > 0 ? (userInput.length / targetText.length) * 100 : 0;

  const correctWordsCount = useMemo(() => {
    if (!userInput) return 0;
    const targetWords = targetText.split(" ");
    const inputWords = userInput.split(" ");
    let count = 0;
    // Only count completed words (not the current word being typed)
    for (let i = 0; i < inputWords.length - 1; i++) {
      if (inputWords[i] === targetWords[i]) count++;
    }
    return count;
  }, [userInput, targetText]);

  const handleNextChallenge = () => {
    if (challengeId) {
      const nextId = challengeId < 1000 ? challengeId + 1 : 1;
      window.location.href = `/practice?id=${nextId}`;
    } else {
      reset();
    }
  };

  // ── Timer display label
  const timerLabel = isReverseTimer ? "Time Left" : "Time";
  const timerValue = isReverseTimer
    ? `${timeDisplay}s`
    : isFinished
    ? `${finalTimeTaken}s`
    : `${timeDisplay}s`;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4 md:space-y-5">

      {/* ── Stats row */}
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {/* Timer */}
        <Card className={`bg-background/50 backdrop-blur border-primary/10 ${isReverseTimer && timeDisplay <= 10 && isStarted ? "border-red-500/40" : ""}`}>
          <CardContent className="p-2 sm:p-3 flex flex-col items-center justify-center gap-0.5">
            <div className="flex items-center gap-1 text-muted-foreground/60">
              <Timer className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-widest hidden sm:inline">{timerLabel}</span>
            </div>
            <span className={`text-lg sm:text-2xl md:text-3xl font-bold font-mono leading-none ${isReverseTimer && timeDisplay <= 10 && isStarted ? "text-red-500" : "text-primary"}`}>
              {timerValue}
            </span>
            <span className="text-[8px] sm:hidden font-bold uppercase tracking-widest text-muted-foreground/60">{timerLabel}</span>
          </CardContent>
        </Card>

        {/* WPM */}
        <Card className="bg-background/50 backdrop-blur border-primary/10">
          <CardContent className="p-2 sm:p-3 flex flex-col items-center justify-center gap-0.5">
            <span className="text-lg sm:text-2xl md:text-3xl font-bold font-mono text-primary leading-none">{wpm}</span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-muted-foreground font-bold">WPM</span>
          </CardContent>
        </Card>

        {/* Accuracy */}
        <Card className="bg-background/50 backdrop-blur border-primary/10">
          <CardContent className="p-2 sm:p-3 flex flex-col items-center justify-center gap-0.5">
            <span className={`text-lg sm:text-2xl md:text-3xl font-bold font-mono leading-none ${accuracy < 80 ? "text-red-500" : accuracy < 95 ? "text-yellow-500" : "text-green-500"}`}>
              {accuracy}%
            </span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-muted-foreground font-bold">Accuracy</span>
          </CardContent>
        </Card>

        {/* Words */}
        <Card className="bg-background/50 backdrop-blur border-primary/10">
          <CardContent className="p-2 sm:p-3 flex flex-col items-center justify-center gap-0.5">
            <span className="text-lg sm:text-2xl md:text-3xl font-bold font-mono text-primary leading-none">{correctWordsCount}</span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-muted-foreground font-bold">Words</span>
          </CardContent>
        </Card>
      </div>

      {/* ── Typing area */}
      <div
        className="relative rounded-xl sm:rounded-2xl border-2 border-primary/10 bg-card shadow-lg cursor-text overflow-hidden"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Hidden real input */}
        <input
          ref={inputRef}
          type="text"
          className="absolute inset-0 w-full h-full opacity-0 cursor-none"
          style={{ pointerEvents: "all", zIndex: 10 }}
          value={userInput}
          onChange={handleInputChange}
          onPaste={handlePaste}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          disabled={isFinished}
          aria-label="Type here"
        />

        {/* Character display */}
        <div
          ref={textContainerRef}
          className="h-[140px] sm:h-[180px] md:h-[200px] overflow-hidden px-4 sm:px-6 md:px-8 py-4 sm:py-6 select-none"
          style={{ scrollBehavior: "smooth" }}
        >
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-mono leading-relaxed tracking-wide break-all whitespace-pre-wrap">
            {characters.map((c) => (
              <span
                key={c.index}
                ref={c.status === "active" ? activeCharRef : null}
                className={`relative inline ${
                  c.status === "correct"
                    ? "text-green-500"
                    : c.status === "incorrect"
                    ? "text-red-500 bg-red-500/15 rounded-sm"
                    : c.status === "active"
                    ? "text-foreground"
                    : "text-muted-foreground/30"
                }`}
              >
                {c.status === "active" && (
                  <motion.span
                    className="absolute -left-px top-[0.05em] h-[1.1em] w-[2px] bg-primary rounded-full pointer-events-none"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                {c.char === " " ? "\u00A0" : c.char}
              </span>
            ))}
          </p>
        </div>

        {/* Fade at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-card to-transparent pointer-events-none" />
      </div>

      {/* ── Progress bar */}
      <Progress value={progress} className="h-1.5 sm:h-2" />

      {/* ── Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Switch
              id="case-sensitive"
              checked={isCaseSensitive}
              onCheckedChange={setIsCaseSensitive}
              disabled={isStarted && !isFinished}
              className="scale-90 sm:scale-100"
            />
            <Label htmlFor="case-sensitive" className="text-[9px] sm:text-xs font-bold uppercase tracking-wider opacity-60 cursor-pointer">
              Case
            </Label>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSoundEnabled(!isSoundEnabled)}
            className="rounded-full h-8 w-8 sm:h-9 sm:w-9"
            title={isSoundEnabled ? "Mute sound" : "Enable sound"}
          >
            {isSoundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={reset}
            className="rounded-full px-4 sm:px-5 border-2 h-8 sm:h-9 text-xs sm:text-sm font-semibold"
          >
            <RefreshCw className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1.5" />
            Reset
          </Button>
        </div>
      </div>

      {/* ── Hint when not started */}
      {!isStarted && !isFinished && (
        <p className="text-center text-[10px] sm:text-xs text-muted-foreground/50 font-medium tracking-wide">
          Click the text box or start typing to begin
        </p>
      )}

      {/* ── Results overlay */}
      <AnimatePresence>
        {isFinished && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              className="w-full max-w-sm sm:max-w-md"
            >
              <Card className="shadow-2xl border-primary/20 bg-card">
                <CardContent className="p-6 sm:p-8 text-center space-y-5 sm:space-y-6">
                  {/* Icon */}
                  <div className="w-14 h-14 sm:w-20 sm:h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Trophy className="w-7 h-7 sm:w-10 sm:h-10 text-primary" />
                  </div>

                  {/* Title */}
                  <div className="space-y-1">
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      {isReverseTimer && timeDisplay === 0 && userInput.length < targetText.length
                        ? "Time's Up!"
                        : "Complete!"}
                    </h2>
                    <p className="text-muted-foreground text-sm">Your performance</p>
                  </div>

                  {/* Stats grid */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <div className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border/50">
                      <div className="text-2xl sm:text-3xl font-black text-primary">{wpm}</div>
                      <div className="text-[9px] sm:text-[10px] uppercase font-bold text-muted-foreground mt-0.5">WPM</div>
                    </div>
                    <div className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border/50">
                      <div className={`text-2xl sm:text-3xl font-black ${accuracy < 80 ? "text-red-500" : accuracy < 95 ? "text-yellow-500" : "text-green-500"}`}>
                        {accuracy}%
                      </div>
                      <div className="text-[9px] sm:text-[10px] uppercase font-bold text-muted-foreground mt-0.5">Accuracy</div>
                    </div>
                    <div className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border/50">
                      <div className="text-2xl sm:text-3xl font-black text-primary">{finalTimeTaken}s</div>
                      <div className="text-[9px] sm:text-[10px] uppercase font-bold text-muted-foreground mt-0.5">Time Taken</div>
                    </div>
                    <div className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border/50">
                      <div className="text-2xl sm:text-3xl font-black text-red-500">{totalErrors}</div>
                      <div className="text-[9px] sm:text-[10px] uppercase font-bold text-muted-foreground mt-0.5">Errors</div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col gap-2 sm:gap-3">
                    <Button
                      onClick={reset}
                      size="lg"
                      className="w-full rounded-full h-11 sm:h-12 font-bold"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Try Again
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleNextChallenge}
                      size="lg"
                      className="w-full rounded-full h-11 sm:h-12 font-bold"
                    >
                      Next Challenge
                    </Button>
                    <Link href="/" className="w-full">
                      <Button
                        variant="ghost"
                        size="lg"
                        className="w-full rounded-full h-10 sm:h-11 font-semibold text-muted-foreground hover:text-foreground"
                      >
                        <Home className="w-4 h-4 mr-2" />
                        Home
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
