import { NextResponse } from "next/server";
import { SECTION_TEMPLATES } from "@/types/blueprint";
import type { Blueprint, BlueprintFormData, BlueprintSection } from "@/types/blueprint";

function generateSectionContent(sectionId: string, sectionTitle: string, formData: BlueprintFormData): string {
    const templates: Record<string, string> = {
        "executive-summary": `${formData.name} is a ${formData.businessModel || "innovative"} business operating in the ${formData.industry || "technology"} space. ${formData.description || "The company aims to disrupt the market with a unique approach."}\n\nOur target market is ${formData.targetMarket || "forward-thinking businesses"}, and we are positioned to capture significant market share through our differentiated approach and strong value proposition.\n\n${formData.goals ? `Our primary goals include: ${formData.goals}` : "We aim to achieve significant growth in the first 12 months while building a sustainable competitive advantage."}`,

        "market-analysis": `The ${formData.industry || "technology"} industry represents a massive and growing opportunity. Key market dynamics include:\n\n- Increasing demand for innovative solutions in the ${formData.industry || "technology"} sector\n- Growing adoption of digital-first approaches across the target market\n- Favorable regulatory environment and market conditions\n- Rising investment in ${formData.industry || "technology"} startups and solutions\n\nOur serviceable addressable market is estimated at a significant size, with ${formData.targetMarket || "our target customers"} representing the primary segment we will pursue initially.`,

        "business-model": `${formData.name} operates on a ${formData.businessModel || "subscription"} model designed for scalability and recurring revenue.\n\nKey revenue mechanics:\n- Primary revenue through ${formData.businessModel || "subscription"} pricing\n- Tiered offerings to capture different market segments\n- Expansion revenue through upselling and cross-selling\n- Strategic partnerships for distribution\n\nUnit economics targets:\n- Customer Acquisition Cost (CAC): Optimized through product-led growth\n- Lifetime Value (LTV): Maximized through retention and expansion\n- Gross Margin: Targeting 70%+ at scale`,

        "value-proposition": `${formData.name} delivers unique value to ${formData.targetMarket || "our target market"} through:\n\n1. **Differentiated Solution**: A purpose-built platform addressing specific pain points\n2. **Superior Experience**: Intuitive design that reduces time-to-value\n3. **Scalable Platform**: Grows with customers from startup to enterprise\n4. **Data-Driven Insights**: Actionable intelligence for better decision-making\n\nOur competitive advantage lies in the combination of deep domain expertise, cutting-edge technology, and a relentless focus on customer success.`,

        "revenue-streams": `Primary revenue streams for ${formData.name}:\n\n1. **Core ${formData.businessModel || "Subscription"} Revenue (75-80%)**: The primary revenue driver\n2. **Premium Features & Add-ons (10-15%)**: Advanced capabilities for power users\n3. **Professional Services (5-10%)**: Implementation, training, and consulting\n\nRevenue growth strategy:\n- Year 1: Establish product-market fit and initial customer base\n- Year 2: Scale customer acquisition and expand average revenue per user\n- Year 3: Diversify revenue streams and enter adjacent markets`,

        "competitive-landscape": `Competitive positioning for ${formData.name}:\n\n**Direct Competitors**: Existing solutions in the ${formData.industry || "technology"} space\n**Indirect Competitors**: General-purpose tools used as alternatives\n**Potential Entrants**: Large platforms that could add similar features\n\nOur sustainable competitive advantages:\n- First-mover advantage in our specific niche\n- Proprietary technology and data assets\n- Strong brand and community in target market\n- Network effects that strengthen with scale`,

        "go-to-market": `Go-to-market strategy for ${formData.name}:\n\n**Phase 1 (Months 1-6)**: Foundation\n- Product-led growth with free trial\n- Content marketing targeting ${formData.targetMarket || "key decision makers"}\n- Early adopter program with 50 beta customers\n- Community building and thought leadership\n\n**Phase 2 (Months 7-12)**: Scale\n- Paid acquisition channels\n- Partnership program launch\n- Sales team for mid-market accounts\n- Event marketing and industry presence\n\n**Phase 3 (Year 2)**: Expansion\n- Enterprise sales motion\n- Channel partnerships\n- International markets`,

        "team-resources": `${formData.name} team overview:\n\n**Current Team**: ${formData.teamSize || "Founding team with complementary skills"}\n\n**Funding Status**: ${formData.fundingStage || "Early stage"}\n\n**Key Hires Planned**:\n- Technical: Engineers, designers, DevOps\n- Go-to-Market: Sales, marketing, customer success\n- Operations: Finance, HR, legal (as needed)\n\n**Advisory Board**: Industry experts and experienced operators to provide strategic guidance.\n\n**Culture & Values**: Innovation-driven, customer-obsessed, data-informed, and collaborative.`,

        "financial-projections": `Financial outlook for ${formData.name}:\n\n**Year 1 Projections**:\n- Revenue: Building initial customer base\n- Burn Rate: Focused on product development and early traction\n- Key Milestone: Product-market fit validation\n\n**Year 2 Projections**:\n- Revenue: Significant growth through scaled acquisition\n- Path to break-even or profitability\n- Key Milestone: Sustainable unit economics\n\n**Year 3 Projections**:\n- Revenue: Diversified and expanding\n- Profitability achieved\n- Key Milestone: Market leadership position\n\n**Key Assumptions**: Growth rates, churn rates, and pricing are based on industry benchmarks and early signals.`,

        milestones: `Key milestones for ${formData.name}:\n\n**Q1**: Product launch and initial customer acquisition\n**Q2**: Reach first revenue milestone and validate core metrics\n**Q3**: Scale team and expand market presence\n**Q4**: Achieve annual targets and plan next phase\n\n**12-Month Goals**:\n${formData.goals ? formData.goals.split(",").map((g) => `- ${g.trim()}`).join("\n") : "- Establish product-market fit\n- Build repeatable sales motion\n- Achieve meaningful revenue milestones\n- Secure next round of funding (if applicable)"}\n\n**Risk Mitigation**:\n- Regular market feedback loops\n- Lean methodology for rapid iteration\n- Diversified customer acquisition channels\n- Strong financial controls and runway management`,
    };

    return templates[sectionId] || `Content for ${sectionTitle} will be generated based on your business details.`;
}

export async function POST(request: Request) {
    const formData: BlueprintFormData = await request.json();
    const id = `bp-${Date.now()}`;
    const now = new Date().toISOString();

    const sections: BlueprintSection[] = SECTION_TEMPLATES.map((template) => ({
        id: template.id,
        title: template.title,
        order: template.order,
        content: generateSectionContent(template.id, template.title, formData),
    }));

    const blueprint: Blueprint = {
        id,
        name: formData.name,
        description: formData.description,
        status: "complete",
        industry: formData.industry,
        businessModel: formData.businessModel,
        targetMarket: formData.targetMarket,
        createdAt: now,
        updatedAt: now,
        sections,
    };

    return NextResponse.json(blueprint, { status: 201 });
}
