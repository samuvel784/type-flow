import Link from "next/link";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl space-y-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight">Terms & Conditions</h1>
          <p className="text-muted-foreground">Effective Date: May 2024</p>
        </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">1. Agreement to Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            By accessing or using TypeFlow, you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use the application.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">2. Use of the Service</h2>
          <p className="text-muted-foreground leading-relaxed">
            TypeFlow is provided for personal, non-commercial typing practice. You agree not to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Use the service for any illegal purpose.</li>
            <li>Attempt to disrupt or interfere with the security or performance of the application.</li>
            <li>Use automated scripts to interact with the typing engine.</li>
            <li>Claim any official certification or professional status based solely on your use of this tool.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">3. Intellectual Property</h2>
          <p className="text-muted-foreground leading-relaxed">
            All content, including text challenges, interface design, and code, is the property of TypeFlow or its content providers and is protected by copyright and other intellectual property laws.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">4. No Warranty</h2>
          <p className="text-muted-foreground leading-relaxed italic">
            TypeFlow is provided "as is" and "as available" without any warranties of any kind, either express or implied. We do not guarantee that the service will be uninterrupted or error-free.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">5. Limitation of Liability</h2>
          <p className="text-muted-foreground leading-relaxed">
            In no event shall TypeFlow be liable for any direct, indirect, incidental, or consequential damages arising out of your use or inability to use the service.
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
