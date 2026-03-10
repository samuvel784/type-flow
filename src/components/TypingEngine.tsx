"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Volume2, VolumeX, Timer, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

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

export function TypingEngine({ targetText, onComplete, challengeId, initialTime = 0, isReverseTimer = false }: TypingEngineProps) {
  const [userInput, setUserInput] = useState("");
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [isCaseSensitive, setIsCaseSensitive] = useState(true);
  const [errorsCount, setErrorsCount] = useState(0);
  const [correctWords, setCorrectWords] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const activeCharRef = useRef<HTMLSpanElement>(null);

  const playKeySound = useCallback(() => {
    if (!isSoundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
    } catch (e) {}
  }, [isSoundEnabled]);

  const reset = useCallback(() => {
    setUserInput("");
    setIsStarted(false);
    setIsFinished(false);
    setStartTime(null);
    setEndTime(null);
    setWpm(0);
    setAccuracy(100);
    setErrorsCount(0);
    setTimeLeft(initialTime);
    if (inputRef.current) inputRef.current.focus();
  }, [initialTime]);

  useEffect(() => {
    reset();
  }, [targetText, reset]);

  useEffect(() => {
    if (isStarted && !isFinished) {
      const interval = setInterval(() => {
        if (startTime) {
          const now = Date.now();
          const seconds = (now - startTime) / 1000;
          
          if (isReverseTimer) {
            const remaining = Math.max(0, initialTime - seconds);
            setTimeLeft(Math.floor(remaining));
            if (remaining <= 0) {
              setIsFinished(true);
              setEndTime(Date.now());
              clearInterval(interval);
            }
          } else {
            setTimeLeft(Math.floor(seconds));
          }

          const minutes = seconds / 60;
          const words = userInput.length / 5;
          setWpm(minutes > 0 ? Math.round(words / minutes) : 0);
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isStarted, isFinished, startTime, userInput.length, isReverseTimer, initialTime]);

  useEffect(() => {
    if (activeCharRef.current && textContainerRef.current) {
      const activeChar = activeCharRef.current;
      const container = textContainerRef.current;
      
      const charTop = activeChar.offsetTop;
      
      if (charTop > 60) {
        container.scrollTo({
          top: charTop - 20,
          behavior: "smooth"
        });
      } else {
        container.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      }
    }
  }, [userInput]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    
    if (value.length < userInput.length) return;

    if (!isStarted && value.length > 0) {
      setIsStarted(true);
      setStartTime(Date.now());
      if (isReverseTimer) {
        setTimeLeft(initialTime);
      }
    }

    if (value.length <= targetText.length) {
      playKeySound();
      setUserInput(value);

      let correctCharsSoFar = 0;
      for (let i = 0; i < value.length; i++) {
        const inputChar = value[i];
        const targetChar = targetText[i];
        if (inputChar !== undefined && targetChar !== undefined) {
          const match = isCaseSensitive 
            ? inputChar.normalize() === targetChar.normalize()
            : inputChar.toLowerCase().normalize() === targetChar.toLowerCase().normalize();
          if (match) correctCharsSoFar++;
        }
      }
      
      const newAccuracy = value.length > 0 ? Math.round((correctCharsSoFar / value.length) * 100) : 100;
      setAccuracy(newAccuracy);
      setErrorsCount(value.length - correctCharsSoFar);

      const inputWords = value.split(" ");
      let correctWordsCount = 0;
      
      for (let i = 0; i < inputWords.length - 1; i++) {
        if (inputWords[i] === targetText.split(" ")[i]) {
          correctWordsCount++;
        }
      }
      setCorrectWords(correctWordsCount);

      if (value.length === targetText.length) {
        setIsFinished(true);
        const end = Date.now();
        setEndTime(end);
        
        const timeTaken = (end - (startTime || end)) / 1000;
        const minutes = timeTaken / 60;
        const finalWpm = minutes > 0 ? Math.round((correctCharsSoFar / 5) / minutes) : 0;
        setWpm(finalWpm);
        
        if (onComplete) {
          onComplete({
            wpm: finalWpm,
            accuracy: newAccuracy,
            correctChars: correctCharsSoFar,
            incorrectChars: targetText.length - correctCharsSoFar,
            timeTaken
          });
        }
      }
    }
  };

  const characters = useMemo(() => {
    return targetText.split("").map((char, index) => {
      let status = "pending";
      if (index === userInput.length) {
        status = "active";
      } else if (index < userInput.length) {
        const inputChar = userInput[index];
        if (inputChar !== undefined && inputChar !== null) {
          const targetChar = char;
          const isMatch = isCaseSensitive 
            ? inputChar.normalize() === targetChar.normalize() 
            : inputChar.toLowerCase().normalize() === targetChar.toLowerCase().normalize();
          status = isMatch ? "correct" : "incorrect";
        } else {
          status = "incorrect";
        }
      }
      return { char, index, status };
    });
  }, [targetText, userInput, isCaseSensitive]);

  const progress = (userInput.length / targetText.length) * 100;

  const handleNextChallenge = () => {
    if (challengeId) {
      const nextId = challengeId < 1000 ? challengeId + 1 : 1;
      window.location.href = `/practice?id=${nextId}`;
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4 md:space-y-6">
      <div className="flex justify-center">
        <div className="bg-primary/10 border border-primary/20 px-4 sm:px-8 py-2 sm:py-3 rounded-xl sm:rounded-2xl flex flex-col items-center gap-1">
          <div className="flex items-center gap-2 text-primary/60">
            <Timer className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest">
              {isReverseTimer ? "Time Remaining" : "Time Taken"}
            </span>
          </div>
          <span className="text-2xl sm:text-4xl font-mono font-black text-primary leading-none">
            {timeLeft}s
          </span>
        </div>
      </div>

      <div 
        className="relative h-[160px] sm:h-[200px] md:h-[240px] p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border-2 border-primary/10 bg-card shadow-xl cursor-default overflow-hidden"
        onClick={() => inputRef.current?.focus()}
      >
        <input
          ref={inputRef}
          type="text"
          className="absolute inset-0 w-full h-full opacity-0 cursor-none pointer-events-none"
          value={userInput}
          onChange={handleInputChange}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          disabled={isFinished}
        />
        
        <div 
          ref={textContainerRef}
          className="h-full overflow-hidden text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed font-mono tracking-tight text-muted-foreground/40 flex flex-wrap content-start gap-y-1 sm:gap-y-2 select-none"
        >
          {characters.map((charObj) => (
            <span
              key={charObj.index}
              ref={charObj.status === "active" ? activeCharRef : null}
              className={`relative transition-colors duration-75 ${
                charObj.status === "correct" ? "text-green-500" : 
                charObj.status === "incorrect" ? "text-red-500 bg-red-500/10" : 
                charObj.status === "active" ? "text-foreground" : ""
              }`}
            >
              {charObj.status === "active" && (
                <motion.span
                  layoutId="caret"
                  className="absolute -left-[1px] top-[0.1em] h-[1.1em] w-[2px] sm:w-[3px] bg-primary rounded-full"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
              {charObj.char === " " ? "\u00A0" : charObj.char}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <Card className="bg-background/50 backdrop-blur border-primary/10">
          <CardContent className="p-2 sm:p-4 flex flex-col items-center justify-center">
            <span className="text-xl sm:text-2xl md:text-3xl font-bold font-mono text-primary">{wpm}</span>
            <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-muted-foreground font-bold">WPM</span>
          </CardContent>
        </Card>
        <Card className="bg-background/50 backdrop-blur border-primary/10">
          <CardContent className="p-2 sm:p-4 flex flex-col items-center justify-center">
            <span className="text-xl sm:text-2xl md:text-3xl font-bold font-mono text-primary">{accuracy}%</span>
            <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Accuracy</span>
          </CardContent>
        </Card>
        <Card className="bg-background/50 backdrop-blur border-primary/10">
          <CardContent className="p-2 sm:p-4 flex flex-col items-center justify-center">
            <span className="text-xl sm:text-2xl md:text-3xl font-bold font-mono text-primary">{correctWords}</span>
            <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Words</span>
          </CardContent>
        </Card>
      </div>

      <Progress value={progress} className="h-1 sm:h-1.5" />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pt-2">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <Switch 
              id="case-sensitive" 
              checked={isCaseSensitive} 
              onCheckedChange={setIsCaseSensitive}
              disabled={isStarted && !isFinished}
              className="scale-90 sm:scale-100"
            />
            <Label htmlFor="case-sensitive" className="text-[10px] sm:text-xs font-bold uppercase tracking-wider opacity-70">Case</Label>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsSoundEnabled(!isSoundEnabled)}
            className="rounded-full h-8 w-8 sm:h-10 sm:w-10"
          >
            {isSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </Button>
        </div>
        
        <Button variant="outline" size="sm" onClick={reset} className="rounded-full px-4 sm:px-6 border-2 h-8 sm:h-9 text-xs sm:text-sm">
          <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
          Reset
        </Button>
      </div>

      <AnimatePresence>
        {isFinished && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-md"
          >
            <Card className="w-full max-w-sm sm:max-w-md shadow-2xl border-primary/20 bg-card/50">
              <CardContent className="p-6 sm:p-10 text-center space-y-6 sm:space-y-8">
                <div className="w-16 h-16 sm:w-24 sm:h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                  <Trophy className="w-8 h-8 sm:w-12 sm:h-12" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                    {isReverseTimer && timeLeft === 0 && userInput.length < targetText.length ? "Time's Up!" : "Finished!"}
                  </h2>
                  <p className="text-muted-foreground text-sm sm:text-lg">Your performance summary</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-muted/50 border border-border">
                    <div className="text-2xl sm:text-3xl font-black text-primary">{wpm}</div>
                    <div className="text-[8px] sm:text-[10px] uppercase font-bold text-muted-foreground mt-1">WPM</div>
                  </div>
                  <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-muted/50 border border-border">
                    <div className="text-2xl sm:text-3xl font-black text-primary">{accuracy}%</div>
                    <div className="text-[8px] sm:text-[10px] uppercase font-bold text-muted-foreground mt-1">Accuracy</div>
                  </div>
                  <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-muted/50 border border-border">
                    <div className="text-2xl sm:text-3xl font-black text-primary">{timeLeft}s</div>
                    <div className="text-[8px] sm:text-[10px] uppercase font-bold text-muted-foreground mt-1">Time</div>
                  </div>
                  <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-muted/50 border border-border">
                    <div className="text-2xl sm:text-3xl font-black text-primary">{correctWords}</div>
                    <div className="text-[8px] sm:text-[10px] uppercase font-bold text-muted-foreground mt-1">Words</div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:gap-4">
                  <Button onClick={reset} size="lg" className="w-full rounded-full h-11 sm:h-14 text-base sm:text-lg font-bold">
                    Try Again
                  </Button>
                  <Button variant="outline" onClick={handleNextChallenge} size="lg" className="w-full rounded-full h-11 sm:h-14 text-base sm:text-lg font-bold">
                    Next Challenge
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
