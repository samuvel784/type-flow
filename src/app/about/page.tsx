import Link from "next/link";
import { Info, CheckCircle2, Zap, Trophy, Shield, Home, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl space-y-16">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] border border-primary/20 mb-4 animate-pulse">
          <Sparkles className="w-3 h-3" />
          <span>New Year Special Edition • 01/01/2026</span>
          <Sparkles className="w-3 h-3" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">About TypeFlow</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          The ultimate typing practice platform designed for professionals and enthusiasts who want to master the art of speed and accuracy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Why Typing Matters</h2>
          <p className="text-muted-foreground leading-relaxed">
            In today's digital world, typing is more than just a skill—it's a fundamental bridge between your thoughts and your output. Faster typing leads to higher productivity, better focus, and less physical strain.
          </p>
          <ul className="space-y-4">
            {[
              "Improved cognitive processing and flow",
              "Enhanced career opportunities and efficiency",
              "Reduced risk of repetitive strain injuries",
              "Greater confidence in digital environments"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
          <Card className="relative border-2 shadow-2xl overflow-hidden rounded-3xl">
            <CardContent className="p-0">
              <div className="bg-primary p-12 text-primary-foreground text-center">
                <Trophy className="w-16 h-16 mx-auto mb-4" />
                <div className="text-5xl font-black">100+</div>
                <div className="text-sm font-bold uppercase tracking-widest opacity-80 mt-2">Avg. WPM of Pro Users</div>
              </div>
              <div className="p-8 space-y-4">
                <div className="flex justify-between items-center text-sm font-bold">
                  <span>Accuracy</span>
                  <span className="text-primary">98.5%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-[98.5%] bg-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-center">Our Core Principles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-none shadow-none bg-muted/30">
            <CardContent className="p-8 space-y-4">
              <Shield className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-bold">Privacy First</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We don't store your data. All calculations happen locally on your device. No accounts, no cookies, no tracking.
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-none bg-muted/30">
            <CardContent className="p-8 space-y-4">
              <Zap className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-bold">Peak Performance</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A distraction-free, lightning-fast interface built with vanilla technologies for zero lag and maximum focus.
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-none bg-muted/30">
            <CardContent className="p-8 space-y-4">
              <Info className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-bold">Zero BS</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                No certifications, no exams. Just typing practice to help you get better every single day.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="text-center py-8 border-t border-border/50 space-y-4">
        <p className="text-sm text-muted-foreground">© 2026 Samuvel. All rights reserved.</p>
        <p className="text-xs text-muted-foreground/70">This website [Type Flow] and its content are owned by Samuvel. Published as a New Year Special on 01/01/2026.</p>
        <Link href="/">
          <Button className="h-12 px-6 rounded-full gap-2 font-semibold mt-4">
            <Home className="w-5 h-5" />
            Back to Home
          </Button>
        </Link>
      </section>
    </div>
  );
}
