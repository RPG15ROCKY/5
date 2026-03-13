import type { Blueprint } from "@/types/blueprint";

export const mockBlueprints: Blueprint[] = [
    {
        id: "bp-001",
        name: "AI-Powered Content Platform",
        description: "A SaaS platform that uses AI to generate, optimize, and distribute content for businesses.",
        status: "complete",
        industry: "AI / Machine Learning",
        businessModel: "Subscription",
        targetMarket: "Small to mid-size marketing teams",
        createdAt: "2026-03-01T10:00:00Z",
        updatedAt: "2026-03-10T15:30:00Z",
        sections: [
            {
                id: "executive-summary",
                title: "Executive Summary",
                order: 0,
                content:
                    "ContentAI is an AI-powered content platform designed to help small and mid-size marketing teams create, optimize, and distribute high-quality content at scale. The platform leverages advanced language models to generate blog posts, social media content, email campaigns, and marketing copy while maintaining brand voice consistency.\n\nOur target market represents a $12B opportunity, with 2.3M small to mid-size businesses actively seeking content marketing solutions. We project $2.4M ARR by end of Year 1 with a clear path to $15M ARR by Year 3.\n\nThe founding team brings 25+ years of combined experience in AI/ML, content marketing, and SaaS development.",
            },
            {
                id: "market-analysis",
                title: "Market Analysis",
                order: 1,
                content:
                    "The global content marketing industry is valued at $72B and growing at 14% CAGR. Key trends driving growth include:\n\n- Increasing demand for personalized content at scale\n- Rising cost of human content creators\n- AI adoption across marketing functions growing 35% YoY\n- Small businesses spending 25-30% of marketing budget on content\n\nOur serviceable addressable market (SAM) is $4.2B, focusing on English-speaking markets with teams of 5-50 people. The serviceable obtainable market (SOM) in Year 1 is $120M across North America.",
            },
            {
                id: "business-model",
                title: "Business Model",
                order: 2,
                content:
                    "ContentAI operates on a tiered subscription model:\n\n**Starter ($49/mo)**: 50 content pieces/month, 1 brand voice, basic analytics\n**Professional ($149/mo)**: 200 content pieces/month, 5 brand voices, advanced analytics, SEO optimization\n**Enterprise ($499/mo)**: Unlimited content, unlimited brand voices, custom integrations, dedicated support\n\nKey metrics targets:\n- Customer Acquisition Cost (CAC): $180\n- Lifetime Value (LTV): $2,400\n- LTV:CAC Ratio: 13:1\n- Monthly churn: <3%",
            },
            {
                id: "value-proposition",
                title: "Value Proposition",
                order: 3,
                content:
                    "ContentAI delivers 10x content output at 1/3 the cost of traditional content creation. Our unique value includes:\n\n1. **Brand Voice AI**: Learns and maintains your unique brand voice across all content\n2. **Multi-Channel Distribution**: One-click publishing to 15+ platforms\n3. **Performance Optimization**: Real-time content scoring and A/B testing\n4. **Collaborative Workflow**: Team review, approval, and editing tools\n\nUnlike competitors, ContentAI doesn't just generate content — it learns what performs best for each specific audience and continuously improves.",
            },
            {
                id: "revenue-streams",
                title: "Revenue Streams",
                order: 4,
                content:
                    "Primary revenue streams:\n\n1. **Subscription Revenue (85%)**: Monthly/annual SaaS subscriptions across three tiers\n2. **API Access (10%)**: Developer API for custom integrations, billed per API call\n3. **Professional Services (5%)**: Custom onboarding, brand voice training, and consulting\n\nRevenue projections:\n- Year 1: $2.4M ARR\n- Year 2: $8.1M ARR\n- Year 3: $15.2M ARR",
            },
            {
                id: "competitive-landscape",
                title: "Competitive Landscape",
                order: 5,
                content:
                    "Key competitors and differentiation:\n\n| Competitor | Weakness | Our Advantage |\n|-----------|----------|---------------|\n| Jasper AI | Generic output, no brand learning | Brand Voice AI adapts to each customer |\n| Copy.ai | Limited distribution | Multi-channel publishing built-in |\n| Writer.com | Enterprise-only pricing | Accessible pricing for SMBs |\n| ChatGPT | No workflow tools | Full content workflow management |\n\nOur moat: Proprietary brand voice learning algorithm + integrated distribution network + performance feedback loop.",
            },
            {
                id: "go-to-market",
                title: "Go-to-Market Strategy",
                order: 6,
                content:
                    "Phase 1 (Months 1-6): Product-led growth\n- Free trial with generous limits\n- Content marketing and SEO\n- Strategic partnerships with marketing tool ecosystems\n\nPhase 2 (Months 7-12): Expand channels\n- Affiliate program with marketing influencers\n- Integration marketplace\n- Targeted digital advertising\n\nPhase 3 (Year 2): Enterprise push\n- Sales team for mid-market accounts\n- Channel partnerships\n- Industry-specific solutions",
            },
            {
                id: "team-resources",
                title: "Team & Resources",
                order: 7,
                content:
                    "Founding team:\n- **CEO**: 10 years in content marketing, previously VP Marketing at GrowthCo\n- **CTO**: 8 years in AI/ML, previously Senior ML Engineer at TechCorp\n- **CPO**: 7 years in product management, previously PM at ContentStack\n\nHiring plan (Year 1):\n- Q1: 2 ML Engineers, 1 Full-Stack Developer\n- Q2: 1 Head of Sales, 2 SDRs, 1 Customer Success Manager\n- Q3: 1 DevOps Engineer, 1 Designer, 2 Content Strategists\n- Q4: 2 Account Executives, 1 Marketing Manager",
            },
            {
                id: "financial-projections",
                title: "Financial Projections",
                order: 8,
                content:
                    "3-Year Financial Summary:\n\n**Year 1**:\n- Revenue: $2.4M\n- Expenses: $3.8M\n- Net: -$1.4M\n- Customers: 1,200\n\n**Year 2**:\n- Revenue: $8.1M\n- Expenses: $6.2M\n- Net: $1.9M\n- Customers: 4,800\n\n**Year 3**:\n- Revenue: $15.2M\n- Expenses: $10.8M\n- Net: $4.4M\n- Customers: 12,000\n\nBreak-even expected in Month 18. Seeking $3M Seed round to fund 18 months of runway.",
            },
            {
                id: "milestones",
                title: "Milestones & Action Plan",
                order: 9,
                content:
                    "Key milestones:\n\n**Q1 2026**: MVP launch, 100 beta users, close Seed round\n**Q2 2026**: Public launch, 500 paying customers, launch API\n**Q3 2026**: 1,000 customers, launch Enterprise tier, hire sales team\n**Q4 2026**: 1,200 customers, achieve $200K MRR, begin Series A prep\n**Q1 2027**: Series A raise ($12-15M target)\n**Q2 2027**: International expansion (UK, EU)\n**Q4 2027**: 5,000 customers, achieve profitability",
            },
        ],
    },
    {
        id: "bp-002",
        name: "GreenCommute — Sustainable Transportation",
        description: "A marketplace connecting commuters with eco-friendly ride-sharing and micro-mobility options.",
        status: "complete",
        industry: "CleanTech",
        businessModel: "Marketplace",
        targetMarket: "Urban commuters aged 22-45",
        createdAt: "2026-02-15T08:00:00Z",
        updatedAt: "2026-03-05T12:00:00Z",
        sections: [
            {
                id: "executive-summary",
                title: "Executive Summary",
                order: 0,
                content:
                    "GreenCommute is a sustainable transportation marketplace that aggregates eco-friendly commuting options — ride-sharing, e-bikes, e-scooters, and public transit — into one seamless app. We help urban commuters reduce their carbon footprint while saving money.\n\nWith 85M daily commuters in US metro areas and growing environmental awareness, GreenCommute targets a $28B addressable market. Our take-rate model generates revenue on every ride booked through the platform.",
            },
            {
                id: "market-analysis",
                title: "Market Analysis",
                order: 1,
                content:
                    "The shared mobility market is projected to reach $160B by 2030. Urban sustainability initiatives are creating regulatory tailwinds, with 40+ US cities implementing congestion pricing or low-emission zones.\n\nKey drivers:\n- 68% of urban millennials prefer sustainable transport\n- Corporate ESG mandates driving employer-subsidized programs\n- Gas prices and parking costs increasing 8% annually in major metros",
            },
        ],
    },
    {
        id: "bp-003",
        name: "EduPath — Adaptive Learning Platform",
        description: "An AI-driven learning platform that personalizes education paths for K-12 students.",
        status: "draft",
        industry: "EdTech",
        businessModel: "Subscription",
        targetMarket: "K-12 schools and parents",
        createdAt: "2026-03-12T14:00:00Z",
        updatedAt: "2026-03-12T14:00:00Z",
        sections: [],
    },
];
