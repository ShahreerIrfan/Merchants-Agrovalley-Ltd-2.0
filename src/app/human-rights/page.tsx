import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import CommitmentToHumanRightsSection from "@/components/human-rights/CommitmentToHumanRightsSection";
import EqualOpportunitySection from "@/components/human-rights/EqualOpportunitySection";
import ZeroToleranceSection from "@/components/human-rights/ZeroToleranceSection";
import SafeWorkingEnvironmentSection from "@/components/human-rights/SafeWorkingEnvironmentSection";
import { getNavCategories } from "@/lib/navCategories";

export const metadata: Metadata = {
  title: "Human Rights — Ethical Responsibility & Dignity | Merchants Agro Valley LTD",
  description:
    "Merchants Agro Valley LTD is committed to respecting, protecting and promoting human rights across all its business operations, workplaces and supply chains.",
};

export default async function HumanRightsPage() {
  const categories = await getNavCategories();

  return (
    <main className="min-h-screen flex flex-col bg-white overflow-x-clip">
      {/* Sticky Header / Navbar */}
      <Navbar categories={categories} />

      {/* Section 01: Commitment to Human Rights */}
      <CommitmentToHumanRightsSection />

      {/* Section 02: Equal Opportunity & Non-Discrimination */}
      <EqualOpportunitySection />

      {/* Section 03: Zero Tolerance for Exploitation */}
      <ZeroToleranceSection />

      {/* Section 04: Safe & Fair Working Environment */}
      <SafeWorkingEnvironmentSection />
    </main>
  );
}
