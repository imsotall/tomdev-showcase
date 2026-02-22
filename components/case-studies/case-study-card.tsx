import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CaseStudy } from "@/lib/case-studies";
import { cn } from "@/lib/utils";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
}

export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  return (
    <Card className="transition-all hover:scale-105 hover:shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">{caseStudy.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{caseStudy.client}</p>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm">{caseStudy.result}</p>
        <div className="flex flex-wrap gap-2">
          {caseStudy.metrics.map((metric, index) => (
            <span
              key={index}
              className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                "bg-primary/10 text-primary",
                "transition-colors hover:bg-primary/20"
              )}
            >
              {metric}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
