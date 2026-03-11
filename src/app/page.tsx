import Link from "next/link";
import Image from "next/image";
import { Keyboard, Zap, Trophy, Shield, ArrowRight, Star, Clock, Activity, Check, AlertCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 md:pt-20 md:pb-32 lg:pt-32 lg:pb-48 px-4">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50" />
        </div>
        
        <div className="container mx-auto text-center space-y-6 sm:space-y-8 max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="flex flex-col items-center gap-4">
            <Image
              src="/logo.png"
              alt="TypeFlow Logo"
              width={80}
              height={80}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-contain drop-shadow-xl"
              priority
            />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest border border-primary/20">
              <Star className="w-3 h-3 fill-primary" />
              <span>Type Flow</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/30 animate-pulse">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>New Year Special Edition • Published 01/01/2026</span>
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-foreground balance">
            Type Faster. <span className="text-primary">Master the Flow.</span>
          </h1>

          <div className="bg-card border-2 border-primary/20 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 space-y-4 sm:space-y-6 text-left max-w-3xl mx-auto shadow-xl">
            <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-3">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              What is Type Flow?
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              Type Flow is a typing practice website designed to help users improve typing speed, accuracy, and consistency. It provides structured typing exercises using dynamically generated text to offer variety and continuous practice.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              This website is intended for students, beginners, and anyone who wants to practice typing regularly. It does not provide coding, editing, or programming features and is focused solely on typing skill development.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4">
            <Link href="/practice" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-10 text-base sm:text-lg rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">
                Start Practicing
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </Link>
            <Link href="/custom" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-10 text-base sm:text-lg rounded-full border-2">
                Custom Session
                <Zap className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12 md:mb-16 space-y-3 sm:space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Key Features</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Everything you need to improve your typing skills systematically.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <div className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-background border border-border/50 shadow-sm">
              <Activity className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-bold mb-2">WPM Tracking</h3>
              <p className="text-sm sm:text-base text-muted-foreground">Real-time Words Per Minute calculation to monitor your speed as you type.</p>
            </div>
            <div className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-background border border-border/50 shadow-sm">
              <Check className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-bold mb-2">Accuracy Percentage</h3>
              <p className="text-sm sm:text-base text-muted-foreground">Precise accuracy metrics to ensure you're not just fast, but also correct.</p>
            </div>
            <div className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-background border border-border/50 shadow-sm">
              <AlertCircle className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-bold mb-2">Error Highlighting</h3>
              <p className="text-sm sm:text-base text-muted-foreground">Immediate visual feedback on mistakes to help you correct your technique.</p>
            </div>
            <div className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-background border border-border/50 shadow-sm">
              <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-bold mb-2">Time-Based Tests</h3>
              <p className="text-sm sm:text-base text-muted-foreground">Challenge yourself with 30s, 60s, or custom duration typing marathons.</p>
            </div>
            <div className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-background border border-border/50 shadow-sm">
              <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-bold mb-2">Difficulty Levels</h3>
              <p className="text-sm sm:text-base text-muted-foreground">Progressive challenges from Easy to Very Hard to match your skill level.</p>
            </div>
            <div className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-background border border-border/50 shadow-sm">
              <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-bold mb-2">No Backspace Mode</h3>
              <p className="text-sm sm:text-base text-muted-foreground">Special mode to force precision by disabling the backspace key.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24">
        <div className="container mx-auto px-4 space-y-12 sm:space-y-16 md:space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">How Typing Practice Works</h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                Our platform provides a clean, distraction-free environment for typing. When you start a session, you'll see a paragraph of text. As you type, the engine tracks every keystroke, calculating your speed (WPM) and accuracy in real-time.
              </p>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex gap-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold mt-0.5 sm:mt-1 shrink-0">1</div>
                  <span className="text-sm sm:text-base">Select a challenge or create a custom session.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold mt-0.5 sm:mt-1 shrink-0">2</div>
                  <span className="text-sm sm:text-base">Start typing the displayed text—the timer starts automatically.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold mt-0.5 sm:mt-1 shrink-0">3</div>
                  <span className="text-sm sm:text-base">Get instant feedback on errors and see your final stats.</span>
                </li>
              </ul>
            </div>
            <div className="p-5 sm:p-6 md:p-8 bg-muted/30 rounded-2xl sm:rounded-[2.5rem] border border-border/50">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Why Regular Practice Matters</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Consistency is key to developing muscle memory. Just 10-15 minutes of focused typing practice daily can significantly increase your words-per-minute and reduce fatigue during long typing tasks.
              </p>
              <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-4">
                <div className="p-3 sm:p-4 bg-background rounded-xl sm:rounded-2xl border text-center">
                  <div className="text-xl sm:text-2xl font-bold text-primary">15 min</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground uppercase font-bold">Daily Goal</div>
                </div>
                <div className="p-3 sm:p-4 bg-background rounded-xl sm:rounded-2xl border text-center">
                  <div className="text-xl sm:text-2xl font-bold text-primary">+20%</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground uppercase font-bold">Avg. Weekly Gain</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
          <div className="space-y-4 sm:space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Explore the Platform</h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              Whether you're a beginner learning the home row or a pro looking to hit 150 WPM, we have the tools you need.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <Link href="/about" className="p-3 sm:p-4 rounded-xl sm:rounded-2xl border hover:border-primary/50 transition-colors flex items-center gap-3 font-medium text-sm sm:text-base">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-muted flex items-center justify-center text-primary text-sm">A</div>
                About TypeFlow
              </Link>
              <Link href="/instructions" className="p-3 sm:p-4 rounded-xl sm:rounded-2xl border hover:border-primary/50 transition-colors flex items-center gap-3 font-medium text-sm sm:text-base">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-muted flex items-center justify-center text-primary text-sm">I</div>
                How to Type
              </Link>
              <Link href="/privacy" className="p-3 sm:p-4 rounded-xl sm:rounded-2xl border hover:border-primary/50 transition-colors flex items-center gap-3 font-medium text-sm sm:text-base">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-muted flex items-center justify-center text-primary text-sm">P</div>
                Privacy Policy
              </Link>
              <Link href="/terms" className="p-3 sm:p-4 rounded-xl sm:rounded-2xl border hover:border-primary/50 transition-colors flex items-center gap-3 font-medium text-sm sm:text-base">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-muted flex items-center justify-center text-primary text-sm">T</div>
                Terms & Conditions
              </Link>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full group-hover:bg-primary/20 transition-all" />
            <div className="relative p-6 sm:p-8 md:p-12 bg-card border-2 border-primary/20 rounded-2xl sm:rounded-[2rem] shadow-2xl space-y-4 sm:space-y-6 text-center">
              <Trophy className="w-12 h-12 sm:w-16 sm:h-16 text-primary mx-auto" />
              <h3 className="text-2xl sm:text-3xl font-bold">1,000 Challenges</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Our library is packed with carefully curated texts ranging from easy sentences to hardcore paragraphs with symbols and numbers.
              </p>
              <Link href="/challenges">
                <Button variant="link" className="text-primary font-bold text-base sm:text-lg p-0 h-auto">
                  View Full Library
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center space-y-6 sm:space-y-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black italic tracking-tighter uppercase">No Accounts. No BS. Just Typing.</h2>
          <p className="text-primary-foreground/80 text-base sm:text-lg md:text-xl max-w-xl mx-auto font-medium">
            Jump straight into a session and start improving your speed today. Your data never leaves your browser.
          </p>
          <Link href="/practice">
            <Button size="lg" variant="secondary" className="h-12 sm:h-14 md:h-16 px-8 sm:px-10 md:px-12 text-base sm:text-lg md:text-xl rounded-full font-bold shadow-2xl">
              Launch Engine Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
