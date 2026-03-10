"use client";

import Link from "next/link";
import { Instagram, Send, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const handleInstagramClick = () => {
    window.parent.postMessage(
      { type: "OPEN_EXTERNAL_URL", data: { url: "https://www.instagram.com/carrot___07?igsh=bG13c3VsZzhubzQz" } },
      "*"
    );
  };

  const handleTelegramClick = () => {
    window.parent.postMessage(
      { type: "OPEN_EXTERNAL_URL", data: { url: "https://t.me/+UdPK_9LbuUw0YmM9" } },
      "*"
    );
  };

  return (
    <div className="min-h-[80vh] py-16 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Get in Touch
          </h1>
          <p className="text-muted-foreground text-lg">
            Have questions or feedback? Reach out!
          </p>
        </div>

        <div className="bg-card border border-border/50 rounded-3xl p-8 md:p-12 shadow-lg space-y-8">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              Hi, I'm <span className="font-bold text-primary">Sam</span> — a student and junior developer who actively uses AI tools to build practical digital products.
            </p>
            
            <p className="text-muted-foreground leading-relaxed">
              I'm focused on growing alongside my trusted users by creating websites and applications that are genuinely useful in everyday life. The sites I build are independently developed and currently published on platforms like Netlify and GitHub, allowing for open access, transparency, and continuous improvement.
            </p>
            
            <p className="text-muted-foreground leading-relaxed">
              My long-term goal is to develop a platform with rich features and scalable facilities, along with an app that people can rely on for regular use. Each project I release is a step forward, and improvements are always in progress.
            </p>
            
            <p className="text-muted-foreground leading-relaxed">
              This is just the beginning. More features, better experiences, and new ideas are on the way — so keep watching. See you on the next site!
            </p>
          </div>

          <div className="pt-6 border-t border-border/50">
            <p className="text-sm text-muted-foreground mb-4">Connect with me:</p>
            <div className="flex flex-wrap gap-3">
              <Button 
                onClick={handleInstagramClick}
                className="h-12 px-6 rounded-full gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white font-semibold shadow-lg"
              >
                <Instagram className="w-5 h-5" />
                Follow on Instagram
              </Button>
              <Button 
                onClick={handleTelegramClick}
                className="h-12 px-6 rounded-full gap-2 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 text-white font-semibold shadow-lg"
              >
                <Send className="w-5 h-5" />
                Join Telegram Channel
              </Button>
            </div>
          </div>

          <div className="pt-6 border-t border-border/50">
            <Link href="/">
              <Button className="h-12 px-6 rounded-full gap-2 font-semibold">
                <Home className="w-5 h-5" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
