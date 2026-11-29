import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { getNavCategories } from "@/lib/navCategories";
import {
  getProductBySlug,
  getArchiveProducts,
  normalizeLifecycleSteps,
} from "@/lib/products";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Ship,
  Sparkles,
  Building2,
  Boxes,
  ThermometerSnowflake,
  Check,
  Lock,
  Phone,
  Mail,
  Dna,
} from "lucide-react";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const products = await getArchiveProducts();
  return products.map((p) => ({
    slug: p.slug.replace(/^\/+/, ""),
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Merchants Agro Valley",
    };
  }

  return {
    title: `${product.commodityName} — Merchants Agro Valley`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: `${product.commodityName} | Merchants Agro Valley`,
      description: product.description.slice(0, 160),
      images: product.image ? [{ url: product.image }] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [categories, product] = await Promise.all([
    getNavCategories(),
    getProductBySlug(slug),
  ]);

  if (!product) {
    notFound();
  }

  const lifecycleSteps = normalizeLifecycleSteps(product.lifecycleImages);
  const fallbackImage = "/services/cattle/primary.jpg";
  const heroImage = product.image || fallbackImage;

  // Default step headers matching reference mockup
  const defaultStepLabels = [
    "▸ STEP 1: FARMING",
    "▸ STEP 2: PROCESSING",
    "▸ STEP 3: PACKAGING",
    "▸ STEP 4: MARITIME EXPORT & SHIPPING",
    "▸ STEP 5: CULINARY APPLICATION",
  ];

  return (
    <main className="min-h-screen flex flex-col bg-[#FCFDFB] text-[#111827] overflow-x-clip selection:bg-[#C81E1E] selection:text-white">
      {/* Sticky Premium Navbar */}
      <Navbar categories={categories} />

      {/* TOP HEADER SUB-STRIP: BREADCRUMBS & ACTION BUTTONS */}
      <div className="w-full bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex items-center justify-between gap-4">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-[13px] text-gray-500 font-medium truncate"
          >
            <Link href="/" className="hover:text-[#C81E1E] transition-colors shrink-0">
              Home
            </Link>
            <span className="text-gray-300">/</span>
            <Link
              href="/products-services"
              className="hover:text-[#C81E1E] transition-colors shrink-0"
            >
              Services
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-semibold truncate">
              {product.commodityName}
            </span>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/products-services"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border border-gray-300 hover:border-gray-400 bg-white text-xs font-semibold text-gray-700 transition-colors shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Services</span>
            </Link>
            <a
              href="#trade-inquiry-card"
              className="inline-flex items-center justify-center px-4 py-1.5 rounded-md bg-[#C81E1E] hover:bg-[#A51818] text-white text-xs font-semibold shadow-xs transition-colors"
            >
              Quick Quote
            </a>
          </div>
        </div>
      </div>

      {/* SECTION 1: HERO OVERVIEW */}
      <section className="w-full bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              {/* Badges Strip */}
              <div className="flex flex-wrap items-center gap-2 mb-3.5">
                {product.cardBadgeText && (
                  <span className="px-3 py-1 rounded-md text-[11px] font-bold tracking-wider uppercase bg-[#FDE8E8] text-[#9B1C1C] border border-[#F8B4B4]">
                    {product.cardBadgeText}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium text-gray-600 bg-gray-100 border border-gray-200">
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>HACCP & ISO 22000</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium text-gray-600 bg-gray-100 border border-gray-200">
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>100% Halal Assurance</span>
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-[1.2] mb-4">
                {product.commodityName}
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mb-8">
                {product.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#trade-inquiry-card"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#C81E1E] hover:bg-[#A51818] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <span>Inquire This Commodity</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/products-services"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-xs sm:text-sm transition-all shadow-2xs"
                >
                  Explore Other Verticals
                </Link>
              </div>
            </div>

            {/* Right Image Column */}
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-16/11 rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-gray-100">
                <Image
                  src={heroImage}
                  alt={product.commodityName}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className="object-cover"
                />
              </div>

              {/* Bottom Caption Bar */}
              <div className="flex items-center justify-between text-[11.5px] text-gray-500 mt-2.5 px-1 font-medium">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Active Commercial Export Line</span>
                </span>
                <span className="text-gray-400">RJSC: C-207022/2026</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: COMMERCIAL LIFECYCLE PIPELINE */}
      {lifecycleSteps.length > 0 && (
        <section className="w-full py-14 sm:py-18 bg-[#FAFAFA] border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#B45309] bg-[#FEF3C7] border border-[#FCD34D] mb-3">
                Commercial Lifecycle Pipeline
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-[32px] font-bold text-gray-900 tracking-tight leading-snug mb-3">
                From Ethical Production to Global Culinary Excellence
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
                Complete institutional supply chain governance ensuring certified Halal standards, cryogenic cold-chain integrity, and direct maritime export logistics.
              </p>
            </div>

            {/* 5-Step Cards Grid: 3 on top row, 2 centered below */}
            <div className="space-y-6">
              {/* Row 1: Steps 1, 2, 3 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {lifecycleSteps.slice(0, 3).map((step, idx) => (
                  <div
                    key={step.stepNumber}
                    className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                  >
                    {/* Top Step Label */}
                    <div className="px-4 py-2.5 border-b border-gray-100 bg-white">
                      <span className="text-[11px] font-bold text-[#D97706] tracking-wide uppercase">
                        {defaultStepLabels[idx] || `▸ STEP ${idx + 1}`}
                      </span>
                    </div>

                    {/* Step Image */}
                    <div className="relative w-full aspect-16/10 bg-gray-100 overflow-hidden">
                      <Image
                        src={step.imageUrl || fallbackImage}
                        alt={step.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>

                    {/* Step Content */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <h4 className="font-bold text-gray-900 text-[14px] leading-snug mb-1">
                        {step.title}
                      </h4>
                      {step.description && (
                        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                          {step.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Row 2: Steps 4, 5 (Centered) */}
              {lifecycleSteps.length > 3 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                  {lifecycleSteps.slice(3, 5).map((step, idx) => (
                    <div
                      key={step.stepNumber}
                      className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                    >
                      {/* Top Step Label */}
                      <div className="px-4 py-2.5 border-b border-gray-100 bg-white">
                        <span className="text-[11px] font-bold text-[#D97706] tracking-wide uppercase">
                          {defaultStepLabels[idx + 3] || `▸ STEP ${idx + 4}`}
                        </span>
                      </div>

                      {/* Step Image */}
                      <div className="relative w-full aspect-16/10 bg-gray-100 overflow-hidden">
                        <Image
                          src={step.imageUrl || fallbackImage}
                          alt={step.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>

                      {/* Step Content */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <h4 className="font-bold text-gray-900 text-[14px] leading-snug mb-1">
                          {step.title}
                        </h4>
                        {step.description && (
                          <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                            {step.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </section>
      )}

      {/* SECTION 3: TWO-COLUMN SPECIFICATIONS & TRADE INQUIRY */}
      <section className="w-full py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* LEFT COLUMN: 6 SPECIFICATION CARDS & EXPORT GUARANTEE (7 COLS) */}
            <div className="lg:col-span-7 space-y-8">
              {/* Column Header */}
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider text-[#9B1C1C] bg-[#FDE8E8] border border-[#F8B4B4] mb-2.5">
                  Divisional Capabilities & Standards
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight leading-snug mb-2">
                  Technical Specifications & Governance
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Comprehensive operational overview aligned with British Merchants Corporate Agro Profile.
                </p>
              </div>

              {/* 6 Specification Item Cards */}
              <div className="space-y-4">
                {/* 1. Breed / Species / Variety */}
                <div className="bg-[#FAFBF9] rounded-xl p-5 border border-gray-200 flex items-start gap-4 shadow-2xs">
                  <div className="w-10 h-10 rounded-lg bg-[#FDE8E8] text-[#C81E1E] flex items-center justify-center shrink-0 mt-0.5">
                    <Dna className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                      Breed / Species / Variety
                    </span>
                    <p className="text-xs sm:text-[13px] text-gray-800 leading-relaxed font-medium">
                      {product.breedSpeciesVariety || "Standard Commercial Agro-Industrial Grade Formulations & Breeds"}
                    </p>
                  </div>
                </div>

                {/* 2. Farming & Husbandry Method */}
                <div className="bg-[#FAFBF9] rounded-xl p-5 border border-gray-200 flex items-start gap-4 shadow-2xs">
                  <div className="w-10 h-10 rounded-lg bg-[#FDE8E8] text-[#C81E1E] flex items-center justify-center shrink-0 mt-0.5">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                      Farming & Husbandry Method
                    </span>
                    <p className="text-xs sm:text-[13px] text-gray-800 leading-relaxed font-medium">
                      {product.farmingHusbandryMethod || "High-density biosecure housing, automated nutritional delivery, and continuous veterinary quarantine."}
                    </p>
                  </div>
                </div>

                {/* 3. Processing & Cold-Chain Technology */}
                <div className="bg-[#FAFBF9] rounded-xl p-5 border border-gray-200 flex items-start gap-4 shadow-2xs">
                  <div className="w-10 h-10 rounded-lg bg-[#FDE8E8] text-[#C81E1E] flex items-center justify-center shrink-0 mt-0.5">
                    <ThermometerSnowflake className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                      Processing & Cold-Chain Technology
                    </span>
                    <p className="text-xs sm:text-[13px] text-gray-800 leading-relaxed font-medium">
                      {product.processingColdChainTech || "Medical-grade stainless-steel Halal abattoir with continuous chilling lines, 0°C to 2°C rapid carcass chilling, and -40°C cryogenic blast freezing."}
                    </p>
                  </div>
                </div>

                {/* 4. Available Cuts & Packaging Formats */}
                <div className="bg-[#FAFBF9] rounded-xl p-5 border border-gray-200 flex items-start gap-4 shadow-2xs">
                  <div className="w-10 h-10 rounded-lg bg-[#FDE8E8] text-[#C81E1E] flex items-center justify-center shrink-0 mt-0.5">
                    <Boxes className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                      Available Cuts & Packaging Formats
                    </span>
                    <p className="text-xs sm:text-[13px] text-gray-800 leading-relaxed font-medium">
                      {product.cutsPackagingFormats || "Vacuum skin packaging (VSP), prime cuts (Ribeye, Tenderloin, Striploin, Chops), and heavy-duty 5-ply export master cartons."}
                    </p>
                  </div>
                </div>

                {/* 5. Certifications & Food Safety Standards */}
                <div className="bg-[#FAFBF9] rounded-xl p-5 border border-gray-200 flex items-start gap-4 shadow-2xs">
                  <div className="w-10 h-10 rounded-lg bg-[#FDE8E8] text-[#C81E1E] flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                      Certifications & Food Safety Standards
                    </span>
                    <p className="text-xs sm:text-[13px] text-gray-800 leading-relaxed font-medium">
                      {product.certificationsStandards || "100% Halal Certified (Islamic Foundation), HACCP & GMP certified abattoir, ISO 22000, and DLS Veterinary Health Clearance."}
                    </p>
                  </div>
                </div>

                {/* 6. Export Logistics & Shipping Mode */}
                <div className="bg-[#FAFBF9] rounded-xl p-5 border border-gray-200 flex items-start gap-4 shadow-2xs">
                  <div className="w-10 h-10 rounded-lg bg-[#FDE8E8] text-[#C81E1E] flex items-center justify-center shrink-0 mt-0.5">
                    <Ship className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                      Export Logistics & Shipping Mode
                    </span>
                    <p className="text-xs sm:text-[13px] text-gray-800 leading-relaxed font-medium">
                      {product.exportLogisticsShipping || "40ft High-Cube Super Reefer (-20°C to -25°C) continuous temperature telematics via Chattogram/Mongla ports directly to UK, Europe, and GCC markets."}
                    </p>
                  </div>
                </div>
              </div>

              {/* The British Merchants Export Guarantee Box */}
              <div className="bg-[#FAFBF9] rounded-xl p-6 border border-gray-200 shadow-2xs">
                <h4 className="text-sm font-bold text-gray-900 mb-1.5">
                  The Merchants AgroValley Export Guarantee
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">
                  Every commercial contract is backed by rigorous institutional governance and quality assurance.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-700 font-medium">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>100% Farm-to-Fork Batch Traceability</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Confirmed Irrevocable Letters of Credit (L/C)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Independent SGS / Bureau Veritas Pre-Shipment Audit</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Direct Tier-1 Carrier Ocean Line Contracts</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: STICKY TRADE INQUIRY & QUOTATION FORM (5 COLS) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div
                id="trade-inquiry-card"
                className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200 shadow-lg"
              >
                {/* Form Header */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
                  Trade Inquiry & Quotation
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-5">
                  Submit your volume requirements for <span className="font-semibold text-gray-800">{product.commodityName}</span>. Our international commercial desk responds within 24 hours.
                </p>

                {/* Form Inputs */}
                <form action="/who-we-are#contact" method="GET" className="space-y-4">
                  {/* Selected Commodity / Service */}
                  <div>
                    <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
                      Selected Commodity / Service
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={product.commodityName}
                      className="w-full px-3.5 py-2.5 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-800 font-medium focus:outline-hidden"
                    />
                  </div>

                  {/* Buyer / Contact Name */}
                  <div>
                    <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
                      Buyer / Contact Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jonathan Davis"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#C81E1E] focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Corporate Email */}
                  <div>
                    <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
                      Corporate Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. j.davis@globalfoods.co.uk"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#C81E1E] focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Phone / WhatsApp */}
                  <div>
                    <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
                      Phone / WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +44 20 7946 0912"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#C81E1E] focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Company / Importer Name */}
                  <div>
                    <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
                      Company / Importer Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Anglo-European Wholesale Ltd."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#C81E1E] focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Target Volume / Containers */}
                  <div>
                    <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
                      Target Volume / Containers
                    </label>
                    <select
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#C81E1E] focus:border-transparent transition-all bg-white"
                    >
                      <option value="500 MT">500 Metric Tons</option>
                      <option value="1 FCL">1 FCL (Full Container Load)</option>
                      <option value="5 FCL">5 FCL</option>
                      <option value="10+ FCL">10+ FCL Continuous Contract</option>
                      <option value="Trial">Trial / Sample Shipment</option>
                    </select>
                  </div>

                  {/* Destination Port & Cut Specifications */}
                  <div>
                    <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
                      Destination Port & Cut Specifications
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Specify target destination port: e.g. Felixstowe, Rotterdam, Jebel Ali, packaging requirements, or delivery schedule..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#C81E1E] focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-md bg-[#C81E1E] hover:bg-[#A51818] text-white font-semibold text-xs tracking-wider uppercase transition-all shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Submit Trade Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Confidentiality Lock Notice */}
                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400 pt-1 text-center">
                    <Lock className="w-3 h-3 text-[#D97706]" />
                    <span>Strictly Confidential & Protected by Commercial Trade Governance.</span>
                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
