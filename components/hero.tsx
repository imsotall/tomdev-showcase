import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="container mx-auto px-4 py-24 md:py-32">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Document Generation, <span className="text-primary">Reimagined</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          AI-powered platform that generates professional documents, orchestrates
          complex workflows, and helps you deliver exceptional client work.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/contact">Get Started</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/case-studies">View Case Studies</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
