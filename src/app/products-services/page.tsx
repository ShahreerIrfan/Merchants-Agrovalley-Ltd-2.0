import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { getNavCategories } from "@/lib/navCategories";
import { getArchiveProducts } from "@/lib/products";
import ProductsArchiveClient from "@/components/products/ProductsArchiveClient";

export const metadata: Metadata = {
  title: "Products & Services — Integrated Agro Portfolio | Merchants Agro Valley",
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

      {/* Hero Banner Section matching reference mockup */}
      <section className="relative w-full bg-gradient-to-r from-[#EBF5E3] via-[#F4FAEE] to-[#E5F2DA] border-b border-[#E0EED4] overflow-hidden pt-8 pb-10 sm:py-12 md:py-16">
        {/* Decorative Silo Facility Image positioned on the right */}
        <div className="absolute right-0 top-0 bottom-0 w-full sm:w-2/3 md:w-3/5 lg:w-1/2 pointer-events-none select-none z-0">
          <Image
            src="/images/products-hero-silos.jpg"
            alt="Agricultural Silos and Agro-Industrial Facility"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-right opacity-90 mix-blend-multiply"
          />
          {/* Subtle gradient overlay to blend into the left content area */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#EBF5E3] via-[#EBF5E3]/70 to-transparent sm:via-[#EBF5E3]/40" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            {/* Small Green Badge */}
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-[2px] bg-[#064E32]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[2px] uppercase text-[#064E32]">
                Products & Services
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold text-[#003F29] tracking-tight leading-[1.15] mb-3.5">
              Our Products & Services
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-gray-700 font-normal leading-relaxed max-w-xl">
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
