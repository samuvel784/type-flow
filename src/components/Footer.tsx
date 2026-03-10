"use client";

import Link from "next/link";
import { Keyboard, Instagram, Send, Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="w-full border-t bg-background py-8 md:py-12">
      <div className="container px-4">
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground p-1 rounded-md">
                <Keyboard className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg tracking-tight">TypeFlow</span>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: "https://www.instagram.com/carrot___07?igsh=bG13c3VsZzhubzQz" } }, "*")}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-500 hover:via-pink-500 hover:to-orange-500 hover:text-white transition-all duration-300 bg-muted/50"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button 
                onClick={() => window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: "https://t.me/+UdPK_9LbuUw0YmM9" } }, "*")}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-sky-400 hover:to-blue-500 hover:text-white transition-all duration-300 bg-muted/50"
                aria-label="Telegram"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground text-center">
            <Link href="/practice" className="hover:text-primary transition-colors py-1">Practice</Link>
            <Link href="/custom" className="hover:text-primary transition-colors py-1">Custom</Link>
            <Link href="/challenges" className="hover:text-primary transition-colors py-1">Challenges</Link>
            <Link href="/instructions" className="hover:text-primary transition-colors py-1">How it Works</Link>
            <Link href="/about" className="hover:text-primary transition-colors py-1">About</Link>
            <Link href="/privacy" className="hover:text-primary transition-colors py-1">Privacy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors py-1">Terms & Conditions</Link>
            <Link href="/contact" className="hover:text-primary transition-colors py-1">Contact</Link>
            <Link href="/donate" className="hover:text-primary transition-colors py-1">Donate</Link>
          </div>

          <Link href="/cookies">
            <Button variant="outline" className="h-10 px-5 rounded-full gap-2 font-medium">
              <Cookie className="w-4 h-4" />
              Cookies
            </Button>
          </Link>
            
          <div className="text-xs sm:text-sm text-muted-foreground text-center">
            © 2026 Samuvel. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
