import Link from "next/link";
import { HelpCircle, MousePointer2, Keyboard, Zap, Activity, Info, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function HelpPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl space-y-12">
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">How It Works</h1>
        <p className="text-muted-foreground text-lg">Master the TypeFlow engine and understand your metrics.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border bg-card space-y-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <Keyboard className="w-6 h-6" />
          </div>
          <h3 className="font-bold">Start Typing</h3>
          <p className="text-sm text-muted-foreground">The timer starts automatically as soon as you press your first key. No need to click start.</p>
        </div>
        <div className="p-6 rounded-2xl border bg-card space-y-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="font-bold">Real-time Feedback</h3>
          <p className="text-sm text-muted-foreground">Characters turn <span className="text-primary font-bold">green</span> when correct and <span className="text-destructive font-bold">red</span> when incorrect.</p>
        </div>
        <div className="p-6 rounded-2xl border bg-card space-y-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <Activity className="w-6 h-6" />
          </div>
          <h3 className="font-bold">Automatic Stop</h3>
          <p className="text-sm text-muted-foreground">The test concludes immediately after you type the final character of the challenge.</p>
        </div>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Info className="w-6 h-6 text-primary" />
          Frequently Asked Questions
        </h2>
        
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-left">How is WPM calculated?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Words Per Minute (WPM) is calculated by taking the total number of characters typed, dividing by 5 (the standard word length), and then dividing by the time taken in minutes. 
              <br /><br />
              <code className="bg-muted px-2 py-1 rounded">WPM = (Characters / 5) / (Seconds / 60)</code>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="text-left">How is accuracy determined?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Accuracy is the percentage of correct characters relative to the total number of characters in the challenge. We count every character, including spaces and punctuation.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
              <AccordionTrigger className="text-left">Can I use backspace?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                No. In TypeFlow, backspace is disabled to force precision and maintain forward momentum. This trains you to focus on accuracy from the start rather than relying on corrections.
              </AccordionContent>
            </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger className="text-left">Is my data saved?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              No. TypeFlow is a session-only tool. Once you refresh the page or close your browser, your results are cleared. We do not store any user data on our servers.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5">
              <AccordionTrigger className="text-left">Why are some challenges harder?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Challenges are categorized as Easy, Medium, Hard, or Very Hard based on text length and character complexity (use of special symbols, capitalization, etc.). You can filter these in the Challenges library.
              </AccordionContent>
            </AccordionItem>
        </Accordion>
      </section>

      <section className="bg-primary/5 rounded-3xl p-8 border border-primary/10 space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <MousePointer2 className="w-5 h-5" />
          Pro Tip: Use the Shortcuts
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <li className="flex items-center gap-2">
            <kbd className="bg-background border px-2 py-1 rounded text-xs font-mono shadow-sm">Tab</kbd>
            <span>+</span>
            <kbd className="bg-background border px-2 py-1 rounded text-xs font-mono shadow-sm">Enter</kbd>
            <span className="text-muted-foreground">to quickly restart a test.</span>
          </li>
            <li className="flex items-center gap-2">
              <kbd className="bg-background border px-2 py-1 rounded text-xs font-mono shadow-sm">Esc</kbd>
              <span className="text-muted-foreground">to unfocus the typing area.</span>
            </li>
          </ul>
        </section>

        <section className="text-center py-8 border-t border-border/50 space-y-4">
          <p className="text-sm text-muted-foreground">© 2026 Samuvel. All rights reserved.</p>
          <p className="text-xs text-muted-foreground/70">This website [TypeFlow] and its content are owned by Samuvel.</p>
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

