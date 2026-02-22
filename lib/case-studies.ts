export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  result: string;
  metrics: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "lady-j-brand-audit",
    title: "Lady J Brand Audit",
    client: "Lady J",
    result: "Complete brand identity with AI-generated visuals",
    metrics: ["3 week delivery", "50+ brand assets", "Ready for production"],
  },
  {
    id: "cassette-voice-journal",
    title: "Cassette Voice Journal",
    client: "Cassette",
    result: "Warm, analog-feeling journaling app UI in 7 days",
    metrics: ["7 day delivery", "Production-ready code", "Anti-Gravity prototypes"],
  },
];
