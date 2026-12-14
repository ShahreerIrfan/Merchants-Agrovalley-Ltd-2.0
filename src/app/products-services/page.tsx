import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { getNavCategories } from "@/lib/navCategories";
import { getArchiveProducts } from "@/lib/products";
import ProductsArchiveClient from "@/components/products/ProductsArchiveClient";

export const metadata: Metadata = {
  title: "Products & Services — Integrated Agro Portfolio | Merchants Agro Valley LTD",
  description:
    "A comprehensive portfolio of farming, processing and export solutions across our business divisions: poultry, livestock, dairy, fisheries, feed milling, clean energy and circular agriculture.",
};

export default async function ProductsServicesPage() {
  const [categories, products] = await Promise.all([
    getNavCategories(),
    getArchiveProducts(),
  ]);

  return (
    <main className="min-h-screen flex flex-col bg-[#FAFCF8] overflow-x-clip">
      {/* Sticky Premium Navbar */}
      <Navbar categories={categories} />

      {/* Hero Banner Section with Full-Width Background Image, Color Overlay and Crisp Text */}
      <section className="relative w-full overflow-hidden pt-12 pb-14 sm:py-16 md:py-20 lg:py-24 border-b border-[#013D26]/30">
        {/* 1. Full-Width Background Image across 100% of the section */}
        <div className="absolute inset-0 w-full h-full z-0 select-none pointer-events-none">
          <Image
            src="/images/products-hero-banner-hd.jpg"
            alt="Merchants Agro Valley LTD State-of-the-Art Industrial Silos and Processing Facility"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center w-full h-full"
          />
        </div>

        {/* 2. Brand Color Overlay (Rich Deep Forest Green Gradient for contrast & elegance) */}
        <div
          className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-[#002817]/95 via-[#013D26]/85 to-[#002817]/70"
          aria-hidden="true"
        />
        {/* Bottom subtle deepening gradient for clean edge transition */}
        <div
          className="absolute inset-x-0 bottom-0 h-16 z-10 pointer-events-none bg-gradient-to-t from-black/25 to-transparent"
          aria-hidden="true"
        />

        {/* 3. Hero Content Container & Text */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            {/* Small Glowing Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-4 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#8CCF24] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[2px] uppercase text-[#EAF5DC]">
                Products & Services
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black text-white tracking-tight leading-[1.12] mb-4 drop-shadow-sm">
              Our Products & Services
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-[#D8EADB] font-normal leading-relaxed max-w-xl">
              A comprehensive portfolio of farming, processing and export solutions across our business divisions.
            </p>
          </div>
        </div>
      </section>

      {/* Main Archive Content Area */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full flex-1">
        <Suspense
          fallback={
            <div className="w-full py-16 flex items-center justify-center">
              <div className="w-10 h-10 border-4 border-[#064E32] border-t-transparent rounded-full animate-spin" />
            </div>
          }
        >
          <ProductsArchiveClient products={products} categories={categories} />
        </Suspense>
      </section>
    </main>
  );
}
