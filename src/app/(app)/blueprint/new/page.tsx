"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    Building07,
    CheckCircle,
    CurrencyDollar,
    Lightning01,
    Rocket01,
    Target04,
    Users01,
} from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { TextArea } from "@/components/base/textarea/textarea";
import { Select } from "@/components/base/select/select";
import { SelectItem } from "@/components/base/select/select-item";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icon";
import { cx } from "@/utils/cx";
import { INDUSTRIES, BUSINESS_MODELS, FUNDING_STAGES, SECTION_TEMPLATES } from "@/types/blueprint";
import type { BlueprintFormData } from "@/types/blueprint";

const steps = [
    { id: 1, label: "Basics", icon: Building07 },
    { id: 2, label: "Market", icon: Target04 },
    { id: 3, label: "Details", icon: Users01 },
    { id: 4, label: "Generate", icon: Lightning01 },
];

export default function NewBlueprintPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [isGenerating, setIsGenerating] = useState(false);
    const [formData, setFormData] = useState<BlueprintFormData>({
        name: "",
        description: "",
        industry: "",
        businessModel: "",
        targetMarket: "",
        teamSize: "",
        fundingStage: "",
        goals: "",
    });

    const updateField = (field: keyof BlueprintFormData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleGenerate = async () => {
        setIsGenerating(true);

        try {
            const response = await fetch("/api/blueprint/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            router.push(`/blueprint/${data.id}`);
        } catch {
            setIsGenerating(false);
        }
    };

    const canProceed = () => {
        switch (currentStep) {
            case 1:
                return formData.name.trim().length > 0;
            case 2:
                return formData.industry.length > 0;
            case 3:
                return true;
            case 4:
                return true;
            default:
                return false;
        }
    };

    return (
        <div className="flex flex-col">
            {/* Header */}
            <header className="flex items-center gap-4 border-b border-secondary px-4 pt-8 pb-5 sm:px-8">
                <Button href="/dashboard" color="tertiary" size="sm" iconLeading={ArrowLeft}>
                    Back
                </Button>
                <div>
                    <h1 className="text-display-sm font-semibold text-primary">Create New Blueprint</h1>
                    <p className="mt-1 text-md text-tertiary">AI will generate a comprehensive business plan from your inputs.</p>
                </div>
            </header>

            {/* Step indicator */}
            <div className="border-b border-secondary px-4 py-4 sm:px-8">
                <div className="flex items-center gap-2 sm:gap-4">
                    {steps.map((step, index) => (
                        <div key={step.id} className="flex items-center gap-2 sm:gap-4">
                            <button
                                onClick={() => step.id < currentStep && setCurrentStep(step.id)}
                                className={cx(
                                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition duration-100 ease-linear",
                                    currentStep === step.id
                                        ? "bg-brand-primary_alt text-brand-secondary"
                                        : step.id < currentStep
                                          ? "cursor-pointer text-brand-secondary hover:bg-primary_hover"
                                          : "text-quaternary",
                                )}
                            >
                                <step.icon className="size-4" />
                                <span className="hidden sm:inline">{step.label}</span>
                                <span className="sm:hidden">{step.id}</span>
                            </button>
                            {index < steps.length - 1 && <div className="h-px w-4 bg-border-secondary sm:w-8" />}
                        </div>
                    ))}
                </div>
            </div>

            {/* Step content */}
            <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-8">
                {currentStep === 1 && <StepBasics formData={formData} updateField={updateField} />}
                {currentStep === 2 && <StepMarket formData={formData} updateField={updateField} />}
                {currentStep === 3 && <StepDetails formData={formData} updateField={updateField} />}
                {currentStep === 4 && <StepGenerate formData={formData} isGenerating={isGenerating} onGenerate={handleGenerate} />}
            </div>

            {/* Footer navigation */}
            <div className="sticky bottom-0 border-t border-secondary bg-primary px-4 py-4 sm:px-8">
                <div className="mx-auto flex w-full max-w-2xl items-center justify-between">
                    <Button
                        color="secondary"
                        size="md"
                        iconLeading={ArrowLeft}
                        isDisabled={currentStep === 1}
                        onClick={() => setCurrentStep((s) => s - 1)}
                    >
                        Previous
                    </Button>

                    {currentStep < 4 ? (
                        <Button
                            size="md"
                            iconTrailing={ArrowRight}
                            isDisabled={!canProceed()}
                            onClick={() => setCurrentStep((s) => s + 1)}
                        >
                            Continue
                        </Button>
                    ) : (
                        <Button size="md" iconLeading={Lightning01} isLoading={isGenerating} showTextWhileLoading onClick={handleGenerate}>
                            Generate Blueprint
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}

function StepBasics({
    formData,
    updateField,
}: {
    formData: BlueprintFormData;
    updateField: (field: keyof BlueprintFormData, value: string) => void;
}) {
    return (
        <div className="flex flex-col gap-6">
            <div>
                <h2 className="text-lg font-semibold text-primary">Business Basics</h2>
                <p className="mt-1 text-sm text-tertiary">Tell us about your business idea.</p>
            </div>

            <Input
                label="Business Name"
                placeholder="e.g., ContentAI, GreenCommute, EduPath"
                isRequired
                value={formData.name}
                onChange={(value) => updateField("name", value)}
            />

            <TextArea
                label="Description"
                placeholder="Describe your business idea in a few sentences..."
                hint="This helps AI generate more relevant content for your blueprint."
                rows={4}
                value={formData.description}
                onChange={(value) => updateField("description", value)}
            />
        </div>
    );
}

function StepMarket({
    formData,
    updateField,
}: {
    formData: BlueprintFormData;
    updateField: (field: keyof BlueprintFormData, value: string) => void;
}) {
    return (
        <div className="flex flex-col gap-6">
            <div>
                <h2 className="text-lg font-semibold text-primary">Market & Model</h2>
                <p className="mt-1 text-sm text-tertiary">Define your industry and business model.</p>
            </div>

            <Select
                label="Industry"
                placeholder="Select your industry"
                selectedKey={formData.industry}
                onSelectionChange={(key) => updateField("industry", String(key))}
                items={INDUSTRIES}
            >
                {(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
            </Select>

            <Select
                label="Business Model"
                placeholder="Select your business model"
                selectedKey={formData.businessModel}
                onSelectionChange={(key) => updateField("businessModel", String(key))}
                items={BUSINESS_MODELS}
            >
                {(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
            </Select>

            <Input
                label="Target Market"
                placeholder="e.g., Small businesses with 10-50 employees"
                value={formData.targetMarket}
                onChange={(value) => updateField("targetMarket", value)}
            />
        </div>
    );
}

function StepDetails({
    formData,
    updateField,
}: {
    formData: BlueprintFormData;
    updateField: (field: keyof BlueprintFormData, value: string) => void;
}) {
    return (
        <div className="flex flex-col gap-6">
            <div>
                <h2 className="text-lg font-semibold text-primary">Additional Details</h2>
                <p className="mt-1 text-sm text-tertiary">Optional details to refine your blueprint.</p>
            </div>

            <Input
                label="Team Size"
                placeholder="e.g., 3 co-founders, 5 employees"
                value={formData.teamSize}
                onChange={(value) => updateField("teamSize", value)}
            />

            <Select
                label="Funding Stage"
                placeholder="Select funding stage"
                selectedKey={formData.fundingStage}
                onSelectionChange={(key) => updateField("fundingStage", String(key))}
                items={FUNDING_STAGES}
            >
                {(item) => <SelectItem id={item.id}>{item.label}</SelectItem>}
            </Select>

            <TextArea
                label="Key Goals"
                placeholder="What are the primary goals for this business in the next 12 months?"
                rows={4}
                value={formData.goals}
                onChange={(value) => updateField("goals", value)}
            />
        </div>
    );
}

function StepGenerate({
    formData,
    isGenerating,
    onGenerate,
}: {
    formData: BlueprintFormData;
    isGenerating: boolean;
    onGenerate: () => void;
}) {
    const industryLabel = INDUSTRIES.find((i) => i.id === formData.industry)?.label ?? formData.industry;
    const modelLabel = BUSINESS_MODELS.find((m) => m.id === formData.businessModel)?.label ?? formData.businessModel;

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-4 text-center">
                <FeaturedIcon icon={Rocket01} color="brand" theme="gradient" size="xl" />
                <div>
                    <h2 className="text-lg font-semibold text-primary">Ready to Generate</h2>
                    <p className="mt-1 text-sm text-tertiary">
                        AI will create a comprehensive business blueprint with {SECTION_TEMPLATES.length} detailed sections.
                    </p>
                </div>
            </div>

            {/* Summary card */}
            <div className="rounded-xl border border-secondary bg-secondary_subtle p-5">
                <h3 className="text-sm font-semibold text-secondary">Blueprint Summary</h3>
                <dl className="mt-3 flex flex-col gap-3">
                    <SummaryRow label="Business Name" value={formData.name} />
                    {formData.description && <SummaryRow label="Description" value={formData.description} />}
                    {industryLabel && <SummaryRow label="Industry" value={industryLabel} />}
                    {modelLabel && <SummaryRow label="Business Model" value={modelLabel} />}
                    {formData.targetMarket && <SummaryRow label="Target Market" value={formData.targetMarket} />}
                    {formData.teamSize && <SummaryRow label="Team Size" value={formData.teamSize} />}
                    {formData.goals && <SummaryRow label="Key Goals" value={formData.goals} />}
                </dl>
            </div>

            {/* Sections preview */}
            <div>
                <h3 className="mb-3 text-sm font-semibold text-secondary">Sections to be generated</h3>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {SECTION_TEMPLATES.map((section) => (
                        <div key={section.id} className="flex items-center gap-2 rounded-lg border border-secondary bg-primary px-3 py-2.5">
                            <CheckCircle className="size-4 text-fg-brand-secondary" />
                            <span className="text-sm text-secondary">{section.title}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
            <dt className="w-32 shrink-0 text-sm text-tertiary">{label}</dt>
            <dd className="text-sm font-medium text-primary">{value}</dd>
        </div>
    );
}
