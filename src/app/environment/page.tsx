import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import EnvironmentHero from "@/components/environment/EnvironmentHero";
import RenewableEnergySection from "@/components/environment/RenewableEnergySection";
import CircularEconomySection from "@/components/environment/CircularEconomySection";
import { getNavCategories } from "@/lib/navCategories";

export const metadata: Metadata = {
  title: "Environment — Sustainable Agriculture & Ecological Stewardship | Merchants Agro Valley LTD",
  description:
    "Merchants Agro Valley LTD is committed to developing an environmentally responsible, sustainable and resource-efficient agro-industrial ecosystem.",
};

export default async function EnvironmentPage() {
  const categories = await getNavCategories();

  return (
    <main className="min-h-screen flex flex-col bg-white overflow-x-clip">
      {/* Sticky Header / Navbar */}
      <Navbar categories={categories} />

      {/* Section 01: Environment Hero */}
      <EnvironmentHero />

      {/* Section 02: Renewable Energy & Energy Efficiency */}
      <RenewableEnergySection />

      {/* Section 03: Circular Economy & Resource Recovery */}
      <CircularEconomySection />
    </main>
  );
}
