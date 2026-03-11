"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Keyboard, Moon, Sun, Zap, HelpCircle, Trophy, Home, Info, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import Image from "next/image";

export function Navbar() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    setIsDark(!isDark);
  };

  const navItems = [
    { name: "Home", href: "/", icon: <Home className="w-4 h-4" /> },
    { name: "Practice", href: "/practice", icon: <Keyboard className="w-4 h-4" /> },
    { name: "Custom", href: "/custom", icon: <Zap className="w-4 h-4" /> },
    { name: "Challenges", href: "/challenges", icon: <Trophy className="w-4 h-4" /> },
    { name: "Instructions", href: "/instructions", icon: <HelpCircle className="w-4 h-4" /> },
    { name: "About", href: "/about", icon: <Info className="w-4 h-4" /> },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 md:h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg md:text-xl tracking-tight">
            <Image
              src="/logo.png"
              alt="TypeFlow Logo"
              width={36}
              height={36}
              className="w-8 h-8 md:w-9 md:h-9 rounded-md object-contain"
              priority
            />
            <span>TypeFlow</span>
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme" className="h-9 w-9 md:h-10 md:w-10">
            {isDark ? <Sun className="w-4 h-4 md:w-5 md:h-5" /> : <Moon className="w-4 h-4 md:w-5 md:h-5" />}
          </Button>
          <Link href="/practice" className="hidden sm:block">
            <Button className="rounded-full px-4 md:px-6 h-9 md:h-10 text-sm">Start Typing</Button>
          </Link>
          <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden h-9 w-9" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden border-t bg-background/98 backdrop-blur">
          <div className="container px-4 py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  pathname === item.href 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
            <Link href="/practice" className="mt-2 sm:hidden">
              <Button className="w-full rounded-xl h-12 text-base font-semibold">Start Typing</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
