import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { caseStudies } from "@/lib/case-studies";

export default function CaseStudiesPage() {
  return (
    <div className="container mx-auto min-h-screen px-4 py-16 md:py-24">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Case Studies
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Real projects, real results. See what we've built.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((caseStudy) => (
          <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
        ))}
      </div>
    </div>
  );
}
