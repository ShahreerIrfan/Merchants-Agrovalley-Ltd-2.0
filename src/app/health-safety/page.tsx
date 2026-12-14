import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HealthSafetyWellbeingSection from "@/components/health-safety/HealthSafetyWellbeingSection";
import WorkplaceSafetySection from "@/components/health-safety/WorkplaceSafetySection";
import OccupationalHealthWellbeingSection from "@/components/health-safety/OccupationalHealthWellbeingSection";
import { getNavCategories } from "@/lib/navCategories";

export const metadata: Metadata = {
  title: "Health, Safety & Wellbeing | Merchants Agro Valley LTD",
  description:
    "Merchants Agro Valley LTD places the highest priority on the health, safety and wellbeing of its employees, workers, customers, business partners, surrounding communities and animals.",
};

export default async function HealthSafetyPage() {
  const categories = await getNavCategories();

  return (
    <main className="min-h-screen flex flex-col bg-white overflow-x-clip">
      {/* Sticky Header / Navbar */}
      <Navbar categories={categories} />

      {/* Section 01: Health, Safety & Wellbeing */}
      <HealthSafetyWellbeingSection />

      {/* Section 02: Workplace Safety & Risk Prevention */}
      <WorkplaceSafetySection />

      {/* Section 03: Occupational Health & Employee Wellbeing */}
      <OccupationalHealthWellbeingSection />
    </main>
  );
}
