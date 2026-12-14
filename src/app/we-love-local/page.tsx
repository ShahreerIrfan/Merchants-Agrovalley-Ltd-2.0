import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import LocalCommunitiesSection from "@/components/we-love-local/LocalCommunitiesSection";
import SupportingFarmersSection from "@/components/we-love-local/SupportingFarmersSection";
import { getNavCategories } from "@/lib/navCategories";

export const metadata: Metadata = {
  title: "We Love Local — Community & Domestic Agriculture | Merchants Agro Valley LTD",
  description:
    "At Merchants Agro Valley LTD, we believe that sustainable business growth begins with strong local communities. We are passionate about supporting local farmers and empowering rural entrepreneurs.",
};

export default async function WeLoveLocalPage() {
  const categories = await getNavCategories();

  return (
    <main className="min-h-screen flex flex-col bg-white overflow-x-clip">
      {/* Sticky Header / Navbar */}
      <Navbar categories={categories} />

      {/* Section 01: Our Commitment to Local Communities */}
      <LocalCommunitiesSection />

      {/* Section 02: Supporting Local Farmers & Rural Entrepreneurs */}
      <SupportingFarmersSection />
    </main>
  );
}
