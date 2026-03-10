import Link from "next/link";
import { ShieldCheck, Lock, EyeOff, Trash2, Cookie, Megaphone, Activity, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: May 2024</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <section className="space-y-4">
          <div className="flex items-center gap-3 text-primary">
            <ShieldCheck className="w-6 h-6" />
            <h2 className="text-2xl font-bold">Your Privacy is Absolute</h2>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            TypeFlow is built on the principle of data sovereignty. We believe that your typing data, speed, and accuracy are yours and yours alone.
          </p>
        </section>

        <section className="space-y-4 border-l-4 border-primary/20 pl-6">
          <h3 className="text-xl font-bold">No Server-Side Storage</h3>
          <p className="text-muted-foreground">
            We do not have a database that stores user profiles, typing history, or performance metrics. All calculations for Words Per Minute (WPM) and Accuracy are performed entirely within your browser using JavaScript.
          </p>
        </section>

        <section className="space-y-4 border-l-4 border-primary/20 pl-6">
          <h3 className="text-xl font-bold">No Tracking or Analytics</h3>
          <p className="text-muted-foreground">
            We do not use Google Analytics, Hotjar, or any other third-party tracking scripts. We don't care how many times you click or where you come from—we only care that you're becoming a better typist.
          </p>
        </section>

        <section className="space-y-6 pt-8 border-t">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-muted/50 space-y-3">
              <Lock className="w-5 h-5 text-primary" />
              <h4 className="font-bold">Local Performance</h4>
              <p className="text-sm text-muted-foreground">All session data is cleared the moment you refresh the page or close your tab.</p>
            </div>
            <div className="p-6 rounded-2xl bg-muted/50 space-y-3">
              <EyeOff className="w-5 h-5 text-primary" />
              <h4 className="font-bold">No Personal Data</h4>
              <p className="text-sm text-muted-foreground">We never collect names, emails, or any personally identifiable information.</p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3 text-primary">
            <Cookie className="w-6 h-6" />
            <h2 className="text-2xl font-bold">Cookies</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            TypeFlow uses minimal cookies solely for essential website functionality, such as remembering your theme preference (dark/light mode). These cookies do not track your browsing behavior or collect personal information.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Third-party services integrated into our site (such as advertising networks) may also use cookies to serve relevant ads and measure ad performance. You can manage cookie preferences through your browser settings.
          </p>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3 text-primary">
            <Megaphone className="w-6 h-6" />
            <h2 className="text-2xl font-bold">Third-Party Advertisements</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            To support the free operation of TypeFlow, we may display advertisements from third-party ad networks. These advertisers may use cookies and similar technologies to collect information about your visits to this and other websites to provide targeted advertisements.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            The information collected by third-party advertisers does not include personal information like your name or email address. It typically includes non-personally identifiable information such as browser type, device information, and browsing patterns.
          </p>
        </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-primary">
              <Activity className="w-6 h-6" />
              <h2 className="text-2xl font-bold">Google AdSense</h2>
            </div>
          <p className="text-muted-foreground leading-relaxed">
            We use Google AdSense to display advertisements on TypeFlow. Google AdSense uses cookies to serve ads based on your prior visits to this website and other sites on the internet.
          </p>
          <div className="p-4 bg-muted/50 rounded-xl space-y-3">
            <h4 className="font-bold">Google AdSense may collect:</h4>
            <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
              <li>Information about your device (browser type, operating system)</li>
              <li>IP address (anonymized in some regions)</li>
              <li>Pages you visit on our website</li>
              <li>Interactions with advertisements</li>
              <li>Demographic and interest data (for personalized ads)</li>
            </ul>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            You may opt out of personalized advertising by visiting <span className="text-primary font-medium">Google's Ads Settings</span>. Alternatively, you can opt out of third-party vendor cookies by visiting the <span className="text-primary font-medium">Network Advertising Initiative opt-out page</span>.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Third-Party Services</h2>
          <p className="text-muted-foreground">
            Apart from advertising services mentioned above, TypeFlow does not communicate with any other external APIs or services after the initial page load, except for loading fonts or icons from standard CDNs if necessary.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">User Control Over Cookies</h2>
          <p className="text-muted-foreground leading-relaxed">
            Users can manage or disable cookies through their individual web browser settings. Each browser provides different methods for blocking or deleting cookies.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Google AdSense uses cookies to display advertisements. Users may opt out of personalized advertising by visiting <span className="text-primary font-medium">Google Ads Settings</span>.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            If cookies are disabled, some features of this website may not function properly.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Your Choices</h2>
          <p className="text-muted-foreground leading-relaxed">
            You have control over your privacy. You can:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Disable cookies through your browser settings</li>
            <li>Use browser extensions to block ads</li>
            <li>Opt out of personalized advertising through Google's settings</li>
            <li>Use private/incognito browsing mode</li>
          </ul>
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
