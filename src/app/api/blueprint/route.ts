import { NextResponse } from "next/server";
import type { Blueprint } from "@/types/blueprint";

// In-memory store for demo purposes
const blueprints: Map<string, Blueprint> = new Map();

export async function GET() {
    const all = Array.from(blueprints.values()).sort(
        (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
    return NextResponse.json(all);
}

export async function POST(request: Request) {
    const body = await request.json();
    const id = `bp-${Date.now()}`;
    const now = new Date().toISOString();

    const blueprint: Blueprint = {
        id,
        name: body.name ?? "Untitled Blueprint",
        description: body.description ?? "",
        status: "draft",
        industry: body.industry ?? "",
        businessModel: body.businessModel ?? "",
        targetMarket: body.targetMarket ?? "",
        createdAt: now,
        updatedAt: now,
        sections: [],
    };

    blueprints.set(id, blueprint);
    return NextResponse.json(blueprint, { status: 201 });
}
