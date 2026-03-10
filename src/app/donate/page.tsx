"use client";

import Link from "next/link";
import { Download, Heart, Sparkles, Users, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function DonatePage() {
  const handleDownloadQR = async () => {
    try {
      const response = await fetch("/donate-qr.png");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "donate-qr-code.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <div className="min-h-[80vh] py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Heart className="w-4 h-4" />
            Support the Journey
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Help Us Grow Together
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Your support helps build useful tools for everyone
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-lg space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-bold">Why Donate?</h2>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                I'm Sam, a student and junior developer building practical digital products that help people in everyday life. Every tool I create is designed to be genuinely useful and freely accessible.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                Your donation directly supports the development of new features, better hosting, and more reliable services for our growing online family.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-500" />
                </div>
                <h2 className="text-xl font-bold">Growing the Family</h2>
              </div>
              
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Build more useful websites and applications</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Keep all tools free and accessible</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Improve existing features based on feedback</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Create a platform people can rely on daily</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/50">
              <p className="text-sm text-muted-foreground italic">
                "Every contribution, big or small, brings us one step closer to building something truly meaningful. Thank you for believing in this journey!"
              </p>
            </div>
          </div>

          <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-lg flex flex-col items-center justify-center space-y-6">
            <h2 className="text-xl font-bold text-center">Scan to Donate</h2>
            
            <div className="relative bg-white p-4 rounded-2xl shadow-inner">
              <Image
                src="/donate-qr.png"
                alt="Donation QR Code"
                width={250}
                height={250}
                className="rounded-lg"
                priority
              />
            </div>
            
            <p className="text-sm text-muted-foreground text-center">
              Scan with Google Pay or any UPI app
            </p>

            <Button
              onClick={handleDownloadQR}
              variant="outline"
              className="h-12 px-6 rounded-full gap-2 font-semibold"
            >
              <Download className="w-5 h-5" />
              Download QR Code
            </Button>

            <div className="text-center pt-4 border-t border-border/50 w-full">
              <p className="text-xs text-muted-foreground">
                Thank you for your generosity! Every rupee counts.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href="/">
            <Button className="h-12 px-6 rounded-full gap-2 font-semibold">
              <Home className="w-5 h-5" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
