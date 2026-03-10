import Link from "next/link";
import { Keyboard, MousePointer2, Monitor, CheckCircle2, Info, Zap, Home } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function InstructionsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">How to Type Like a Pro</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Master the fundamentals of touch typing with these professional tips and techniques.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-2 shadow-lg overflow-hidden">
          <CardContent className="p-8 space-y-6">
            <div className="flex items-center gap-4 text-primary">
              <Keyboard className="w-8 h-8" />
              <h2 className="text-2xl font-bold">Finger Placement</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              The "Home Row" is your base. Your fingers should always return here after every keystroke.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span>Left hand: <strong>A, S, D, F</strong> (Index on F)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span>Right hand: <strong>J, K, L, ;</strong> (Index on J)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span>Thumbs: Always resting on the <strong>Space Bar</strong></span>
              </li>
            </ul>
            <div className="p-4 bg-muted rounded-xl text-sm font-mono text-center border">
              ASDF - [Space] - JKL;
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 shadow-lg overflow-hidden">
          <CardContent className="p-8 space-y-6">
            <div className="flex items-center gap-4 text-primary">
              <Monitor className="w-8 h-8" />
              <h2 className="text-2xl font-bold">The Golden Rule</h2>
            </div>
            <div className="bg-primary/10 border border-primary/20 p-6 rounded-2xl space-y-2">
              <h3 className="font-bold text-primary text-lg">Never look at the keyboard.</h3>
              <p className="text-sm text-muted-foreground">
                Your brain needs to build muscle memory. Looking down breaks the connection and slows you down significantly.
              </p>
            </div>
            <p className="text-muted-foreground">
              Keep your eyes fixed on the screen. If you make a mistake, don't look down to find the right key—try to "feel" for it based on its distance from the Home Row.
            </p>
          </CardContent>
        </Card>
      </div>

        <section className="space-y-8">
          <h2 className="text-3xl font-bold text-center">Visual Guide</h2>
          <Card className="border-2 p-8 bg-card shadow-lg">
            <div className="space-y-8">
              <div className="flex justify-center">
                <div className="inline-grid grid-cols-10 gap-2 p-4 bg-muted rounded-2xl border-2">
                  {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'].map(k => (
                    <div key={k} className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-xl bg-background border shadow-sm font-bold text-lg">{k}</div>
                  ))}
                  {['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'].map(k => (
                    <div key={k} className={`w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-xl border shadow-sm font-bold text-lg ${['A','S','D','F','J','K','L',';'].includes(k) ? 'bg-primary/20 border-primary text-primary ring-2 ring-primary/20' : 'bg-background'}`}>{k}</div>
                  ))}
                  <div className="col-span-10 h-10 md:h-14 flex items-center justify-center rounded-xl bg-primary/10 border-2 border-primary/20 border-dashed font-bold text-primary uppercase tracking-widest text-xs">Space Bar (Thumbs)</div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                <div className="space-y-2">
                  <h3 className="font-bold text-primary uppercase tracking-wider">Left Hand (Pinky to Index)</h3>
                  <p className="text-muted-foreground">Rest on <span className="text-foreground font-bold underline decoration-primary">A, S, D, F</span>. Your left index finger handles F and G.</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-primary uppercase tracking-wider">Right Hand (Index to Pinky)</h3>
                  <p className="text-muted-foreground">Rest on <span className="text-foreground font-bold underline decoration-primary">J, K, L, ;</span>. Your right index finger handles J and H.</p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="space-y-8">
          <h2 className="text-3xl font-bold text-center">Expert Tips</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl bg-muted/50 border border-border space-y-4 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <Info className="w-6 h-6" />
            </div>
            <h3 className="font-bold">Posture</h3>
            <p className="text-sm text-muted-foreground">Sit up straight. Your elbows should be at a 90-degree angle to the desk for maximum comfort.</p>
          </div>
          <div className="p-8 rounded-3xl bg-muted/50 border border-border space-y-4 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-bold">Consistency</h3>
            <p className="text-sm text-muted-foreground">Speed is a byproduct of accuracy. Focus on typing correctly, and speed will come naturally over time.</p>
          </div>
          <div className="p-8 rounded-3xl bg-muted/50 border border-border space-y-4 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <MousePointer2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold">No Backspace</h3>
            <p className="text-sm text-muted-foreground">In our Pro Engine, backspace is disabled to force you to maintain precision and forward momentum.</p>
          </div>
        </div>
      </section>

      <div className="pt-8 border-t text-center">
        <Link href="/">
          <Button className="h-12 px-6 rounded-full gap-2 font-semibold">
            <Home className="w-5 h-5" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
