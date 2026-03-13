export type BlueprintStatus = "draft" | "generating" | "complete" | "archived";

export interface BlueprintSection {
    id: string;
    title: string;
    content: string;
    order: number;
}

export interface Blueprint {
    id: string;
    name: string;
    description: string;
    status: BlueprintStatus;
    industry: string;
    businessModel: string;
    targetMarket: string;
    createdAt: string;
    updatedAt: string;
    sections: BlueprintSection[];
}

export interface BlueprintFormData {
    name: string;
    description: string;
    industry: string;
    businessModel: string;
    targetMarket: string;
    teamSize: string;
    fundingStage: string;
    goals: string;
}

export const SECTION_TEMPLATES = [
    { id: "executive-summary", title: "Executive Summary", order: 0 },
    { id: "market-analysis", title: "Market Analysis", order: 1 },
    { id: "business-model", title: "Business Model", order: 2 },
    { id: "value-proposition", title: "Value Proposition", order: 3 },
    { id: "revenue-streams", title: "Revenue Streams", order: 4 },
    { id: "competitive-landscape", title: "Competitive Landscape", order: 5 },
    { id: "go-to-market", title: "Go-to-Market Strategy", order: 6 },
    { id: "team-resources", title: "Team & Resources", order: 7 },
    { id: "financial-projections", title: "Financial Projections", order: 8 },
    { id: "milestones", title: "Milestones & Action Plan", order: 9 },
] as const;

export const INDUSTRIES = [
    { id: "saas", label: "SaaS / Software" },
    { id: "fintech", label: "Fintech" },
    { id: "healthtech", label: "HealthTech" },
    { id: "ecommerce", label: "E-Commerce" },
    { id: "edtech", label: "EdTech" },
    { id: "marketplace", label: "Marketplace" },
    { id: "ai-ml", label: "AI / Machine Learning" },
    { id: "cleantech", label: "CleanTech" },
    { id: "consumer", label: "Consumer Products" },
    { id: "other", label: "Other" },
];

export const BUSINESS_MODELS = [
    { id: "subscription", label: "Subscription" },
    { id: "freemium", label: "Freemium" },
    { id: "marketplace-model", label: "Marketplace" },
    { id: "transactional", label: "Transactional" },
    { id: "advertising", label: "Advertising" },
    { id: "licensing", label: "Licensing" },
    { id: "hybrid", label: "Hybrid" },
];

export const FUNDING_STAGES = [
    { id: "pre-seed", label: "Pre-Seed" },
    { id: "seed", label: "Seed" },
    { id: "series-a", label: "Series A" },
    { id: "series-b", label: "Series B+" },
    { id: "bootstrapped", label: "Bootstrapped" },
    { id: "profitable", label: "Profitable" },
];
