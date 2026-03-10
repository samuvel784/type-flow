import Link from "next/link";
import { Cookie, Shield, Settings, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CookiesPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl space-y-12">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Cookie className="w-10 h-10 text-primary" />
          <h1 className="text-4xl font-extrabold tracking-tight">Cookies</h1>
        </div>
        <p className="text-muted-foreground">Last updated: May 2024</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">What Are Cookies?</h2>
          <p className="text-muted-foreground leading-relaxed">
            Cookies are small text files that are stored on a user's device by their web browser. This website itself does not store or manage cookies on its own servers.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">How We Use Cookies</h2>
          <p className="text-muted-foreground leading-relaxed">
            This website uses cookies to enhance user experience and to support advertising services.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Essential cookies for basic website functionality</li>
            <li>Theme preference cookies (dark/light mode)</li>
            <li>Third-party advertising cookies from Google AdSense</li>
          </ul>
        </section>

        <section className="space-y-4 p-6 rounded-2xl bg-muted/50 border">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold">Third-Party Cookies</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Third-party services, including Google AdSense, may use cookies, JavaScript, or web beacons to display advertisements and to measure the effectiveness of their advertising campaigns. These cookies allow ads to be shown based on a user's interests and previous visits to this and other websites.
          </p>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <Settings className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold">Managing Cookies</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Users can choose to disable or manage cookies through their individual browser settings. Each browser provides different methods for blocking or deleting cookies. Please note that disabling cookies may affect how certain features of this website function.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Users may opt out of personalized advertising by visiting <span className="text-primary font-medium">Google Ads Settings</span>.
          </p>
        </section>

        <section className="space-y-4 p-6 rounded-2xl border-2 border-primary/20 bg-primary/5">
          <h2 className="text-xl font-bold">Your Consent</h2>
          <p className="text-muted-foreground leading-relaxed">
            By continuing to use this website, users consent to the use of cookies as described on this page.
          </p>
        </section>
      </div>

      <div className="pt-8 border-t">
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
