import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { getNavCategories } from "@/lib/navCategories";
import {
  getProductBySlug,
  getRelatedProducts,
  getArchiveProducts,
  normalizeLifecycleSteps,
} from "@/lib/products";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Ship,
  Sparkles,
  Layers,
  MapPin,
  CheckCircle2,
  Mail,
  Phone,
  FileCheck2,
  Calendar,
  Building2,
  Boxes,
  ThermometerSnowflake,
  ExternalLink,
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
    title: `${product.commodityName} — ${product.division || "Agro-Industrial Operation"} | Merchants Agro Valley`,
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

  const relatedProducts = await getRelatedProducts(product.slug, product.categoryId);
  const lifecycleSteps = normalizeLifecycleSteps(product.lifecycleImages);

  const fallbackImage = "/services/cattle/primary.jpg";
  const heroImage = product.image || fallbackImage;

  return (
    <main className="min-h-screen flex flex-col bg-[#FBFDFB] text-[#142C23] overflow-x-clip">
      {/* Sticky Premium Navbar */}
      <Navbar categories={categories} />

      {/* 1. BREADCRUMB & BACK NAVIGATION STRIP */}
      <div className="w-full bg-[#F4F9F1] border-b border-[#E0EED4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-[13px] text-gray-500 font-medium truncate"
          >
            <Link
              href="/"
              className="hover:text-[#064E32] transition-colors shrink-0"
            >
              Home
            </Link>
            <span className="text-gray-300">/</span>
            <Link
              href="/products-services"
              className="hover:text-[#064E32] transition-colors shrink-0"
            >
              Products & Services
            </Link>
            <span className="text-gray-300">/</span>
            {product.division && (
              <>
                <Link
                  href={`/products-services?division=${encodeURIComponent(product.division)}`}
                  className="hover:text-[#064E32] transition-colors hidden md:inline truncate"
                >
                  {product.division}
                </Link>
                <span className="text-gray-300 hidden md:inline">/</span>
              </>
            )}
            <span className="text-[#064E32] font-semibold truncate">
              {product.commodityName}
            </span>
          </nav>

          <Link
            href="/products-services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E32] hover:text-[#002D1B] bg-white px-3 py-1.5 rounded-full border border-[#D4A72C]/30 shadow-2xs transition-all shrink-0 ml-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">All Products & Services</span>
            <span className="sm:hidden">Back</span>
          </Link>
        </div>
      </div>

      {/* 2. HERO / EXECUTIVE PRODUCT HEADER */}
      <section className="relative w-full bg-gradient-to-b from-[#F4F9F1] via-white to-white pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#E8EFE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: Core Overview & Badges */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              {/* Badges strip */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {product.cardBadgeText && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#EAF5DC] text-[#064E32] border border-[#8CCF24]/40 shadow-2xs">
                    <Sparkles className="w-3 h-3 text-[#064E32]" />
                    <span>{product.cardBadgeText}</span>
                  </span>
                )}
                {product.division && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#003F29] border border-[#D4A72C]/40 shadow-2xs">
                    <MapPin className="w-3 h-3 text-[#D4A72C]" />
                    <span>{product.division}</span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Commercial Scale Active</span>
                </span>
              </div>

              {/* Main Commodity Name */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#003F29] tracking-tight leading-[1.2] mb-4">
                {product.commodityName}
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-normal mb-8">
                {product.description}
              </p>

              {/* Quick Spec Highlights Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#F9FCF8] border border-[#E8EFE8] mb-8">
                <div>
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                    Strategic Region
                  </span>
                  <span className="text-xs sm:text-[13px] font-bold text-[#064E32] mt-0.5 block truncate">
                    {product.division ? product.division.split("-")[2]?.trim() || product.division : "Bangladesh"}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                    Compliance
                  </span>
                  <span className="text-xs sm:text-[13px] font-bold text-[#064E32] mt-0.5 block truncate">
                    Halal / ISO 22000
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                    Export Logistics
                  </span>
                  <span className="text-xs sm:text-[13px] font-bold text-[#064E32] mt-0.5 block truncate">
                    Port of Chattogram
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#trade-inquiry"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#003F29] hover:bg-[#064E32] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md hover:shadow-lg transition-all"
                >
                  <Mail className="w-4 h-4 text-[#F3C34D]" />
                  <span>Send Trade Inquiry</span>
                </a>
                <a
                  href="#specifications"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-white hover:bg-gray-50 text-[#003F29] font-semibold text-xs sm:text-sm border border-gray-200 shadow-2xs transition-all"
                >
                  <FileCheck2 className="w-4 h-4 text-[#064E32]" />
                  <span>View Technical Specs</span>
                </a>
              </div>
            </div>

            {/* Right Column: Hero Facility Image */}
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-4/3 rounded-3xl overflow-hidden border-2 border-[#D4A72C]/40 shadow-xl bg-gray-900 group">
                <Image
                  src={heroImage}
                  alt={product.commodityName}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                
                {/* Image Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                  <span className="font-semibold drop-shadow-xs flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-[#F3C34D]" />
                    <span>Commercial Agro Facility</span>
                  </span>
                  <span className="bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-full text-[11px] font-medium border border-white/20">
                    High Biosecurity
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPREHENSIVE TECHNICAL ATTRIBUTES & SPECIFICATIONS MATRIX */}
      <section
        id="specifications"
        className="w-full py-12 sm:py-16 bg-white border-b border-[#E8EFE8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-bold text-[#064E32] uppercase tracking-[2px] block mb-2">
              Comprehensive Specifications
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#003F29]">
              Technical & Operating Standards
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mt-2.5">
              Verified commercial specifications adhering to international food safety, veterinary biosecurity, and cold-chain compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Spec 1: Breed / Species / Variety */}
            <div className="bg-[#F9FCF8] rounded-2xl p-6 border border-[#E8EFE8] shadow-2xs hover:shadow-md hover:border-[#8CCF24]/50 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] text-[#064E32] flex items-center justify-center mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                  Breed / Species / Variety
                </h3>
                <p className="text-[14.5px] font-semibold text-[#003F29] leading-relaxed">
                  {product.breedSpeciesVariety || "Standard Commercial Agro-Industrial Grade Formulations & Breeds"}
                </p>
              </div>
              <span className="text-[11px] text-gray-400 mt-4 block pt-3 border-t border-gray-200/60">
                Verified Genetic & Raw Material Authenticity
              </span>
            </div>

            {/* Spec 2: Farming & Husbandry Method */}
            <div className="bg-[#F9FCF8] rounded-2xl p-6 border border-[#E8EFE8] shadow-2xs hover:shadow-md hover:border-[#8CCF24]/50 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] text-[#064E32] flex items-center justify-center mb-4">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                  Farming & Husbandry Method
                </h3>
                <p className="text-[14px] text-gray-700 leading-relaxed">
                  {product.farmingHusbandryMethod || "High-density biosecure housing, automated nutritional delivery, and veterinary monitoring."}
                </p>
              </div>
              <span className="text-[11px] text-gray-400 mt-4 block pt-3 border-t border-gray-200/60">
                Continuous Climate & Health Monitoring
              </span>
            </div>

            {/* Spec 3: Processing & Cold-Chain Technology */}
            <div className="bg-[#F9FCF8] rounded-2xl p-6 border border-[#E8EFE8] shadow-2xs hover:shadow-md hover:border-[#8CCF24]/50 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] text-[#064E32] flex items-center justify-center mb-4">
                  <ThermometerSnowflake className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                  Processing & Cold-Chain Tech
                </h3>
                <p className="text-[14px] text-gray-700 leading-relaxed">
                  {product.processingColdChainTech || "Continuous chilling lines, blast freezing (-35°C), and automated clean-in-place sanitation."}
                </p>
              </div>
              <span className="text-[11px] text-gray-400 mt-4 block pt-3 border-t border-gray-200/60">
                Unbroken Cold Chain Traceability
              </span>
            </div>

            {/* Spec 4: Cuts & Packaging Formats */}
            <div className="bg-[#F9FCF8] rounded-2xl p-6 border border-[#E8EFE8] shadow-2xs hover:shadow-md hover:border-[#8CCF24]/50 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] text-[#064E32] flex items-center justify-center mb-4">
                  <Boxes className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                  Packaging & Export Formats
                </h3>
                <p className="text-[14px] text-gray-700 leading-relaxed">
                  {product.cutsPackagingFormats || "Calibrated individual vacuum packaging, bulk master export cartons, and tamper-evident barrier seals."}
                </p>
              </div>
              <span className="text-[11px] text-gray-400 mt-4 block pt-3 border-t border-gray-200/60">
                Retail & Industrial Bulk Ready
              </span>
            </div>

            {/* Spec 5: Certifications & Compliance */}
            <div className="bg-[#F9FCF8] rounded-2xl p-6 border border-[#E8EFE8] shadow-2xs hover:shadow-md hover:border-[#8CCF24]/50 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] text-[#064E32] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                  Certifications & Standards
                </h3>
                <p className="text-[14px] text-emerald-800 font-medium leading-relaxed">
                  {product.certificationsStandards || "ISO 22000, HACCP, Halal Certified, Department of Livestock Services (DLS) Approved."}
                </p>
              </div>
              <span className="text-[11px] text-gray-400 mt-4 block pt-3 border-t border-gray-200/60">
                International Export Regulatory Accreditation
              </span>
            </div>

            {/* Spec 6: Export Logistics & Shipping */}
            <div className="bg-[#F9FCF8] rounded-2xl p-6 border border-[#E8EFE8] shadow-2xs hover:shadow-md hover:border-[#8CCF24]/50 transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] text-[#064E32] flex items-center justify-center mb-4">
                  <Ship className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                  Export Logistics & Shipping
                </h3>
                <p className="text-[14px] text-gray-700 leading-relaxed">
                  {product.exportLogisticsShipping || "Direct multimodal refrigerated dispatch from Chattogram industrial corridor to global ports."}
                </p>
              </div>
              <span className="text-[11px] text-gray-400 mt-4 block pt-3 border-t border-gray-200/60">
                Air Freight & Maritime Reefer Access
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LIFECYCLE & OPERATIONS JOURNEY (5-Step Production Pipeline) */}
      {lifecycleSteps.length > 0 && (
        <section className="w-full py-12 sm:py-16 bg-[#FAFCF8] border-b border-[#E8EFE8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="text-xs font-bold text-[#064E32] uppercase tracking-[2px] block mb-2">
                Operational Lifecycle
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#003F29]">
                5-Stage Farm-to-Market Journey
              </h2>
              <p className="text-gray-600 text-sm sm:text-base mt-2">
                Every stage is bio-tracked to preserve freshness, animal welfare, and nutritional purity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
              {lifecycleSteps.map((step) => {
                const stepImg = step.imageUrl || fallbackImage;
                return (
                  <div
                    key={step.stepNumber}
                    className="bg-white rounded-2xl border border-[#E8EFE8] overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col group"
                  >
                    {/* Step Image Thumbnail */}
                    <div className="relative w-full aspect-16/10 bg-gray-100 overflow-hidden">
                      <Image
                        src={stepImg}
                        alt={step.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-2.5 left-2.5 bg-[#003F29] text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                        Stage 0{step.stepNumber}
                      </div>
                    </div>

                    {/* Step Details */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-[#003F29] text-[14px] leading-snug mb-1.5 line-clamp-2">
                          {step.title}
                        </h4>
                        {step.description && (
                          <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">
                            {step.description}
                          </p>
                        )}
                      </div>
                      <div className="pt-2.5 mt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-[#064E32] font-semibold">
                        <span>Quality Verified</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. COMMERCIAL TRADE INQUIRY & OFFTAKE SECTION */}
      <section
        id="trade-inquiry"
        className="w-full py-12 sm:py-16 bg-gradient-to-r from-[#003F29] via-[#064E32] to-[#043322] text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#A6E51B] text-[#003F29] mb-3">
                Commercial Partnerships & Bulk Supply
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-3">
                Partner with Merchants Agro Valley
              </h2>
              <p className="text-gray-200 text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
                We supply international importers, hotel & restaurant chains, corporate retailers, and industrial feed processors with guaranteed quality and year-round volume consistency.
              </p>

              <div className="space-y-3 text-sm text-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#A6E51B]" />
                  </div>
                  <span>Custom packaging, private labeling, and port-side FOB/CIF contracting.</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#A6E51B]" />
                  </div>
                  <span>Third-party laboratory analysis and international export health certificates provided.</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-7 text-gray-800 shadow-2xl border-2 border-[#D4A72C]/40">
                <h3 className="text-lg font-bold text-[#003F29] mb-1">
                  Commercial Trade Inquiry
                </h3>
                <p className="text-xs text-gray-500 mb-5">
                  Direct inquiry for: <span className="font-semibold text-[#064E32]">{product.commodityName}</span>
                </p>

                <form
                  action="/who-we-are#contact"
                  method="GET"
                  className="space-y-3.5"
                >
                  <input
                    type="hidden"
                    name="product"
                    value={product.commodityName}
                  />
                  <div>
                    <label className="text-[11.5px] font-bold text-gray-500 uppercase block mb-1">
                      Organization / Company
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. British Trading Corp or Domestic Hotel"
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]"
                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-bold text-gray-500 uppercase block mb-1">
                      Business Email / Phone
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="trade@company.com / +880..."
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]"
                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-bold text-gray-500 uppercase block mb-1">
                      Volume / Requirements
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Estimated monthly volume, destination port, or specific cuts..."
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32] resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#003F29] hover:bg-[#064E32] text-white font-semibold text-xs tracking-wide transition-all shadow-md cursor-pointer"
                  >
                    Submit Commercial Offtake Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RELATED OPERATIONS IN SAME DIVISION */}
      {relatedProducts.length > 0 && (
        <section className="w-full py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10">
              <div>
                <span className="text-xs font-bold text-[#064E32] uppercase tracking-[2px] block mb-1">
                  Explore More
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#003F29]">
                  Related Agro Operations
                </h3>
              </div>
              <Link
                href="/products-services"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#064E32] hover:text-[#002D1B] mt-2 sm:mt-0"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => {
                const relImg = rel.image || fallbackImage;
                const relUrl = `/products-services${rel.slug}`;
                return (
                  <Link
                    key={rel.id}
                    href={relUrl}
                    className="group bg-[#F9FCF8] rounded-2xl border border-[#E8EFE8] overflow-hidden shadow-2xs hover:shadow-lg hover:border-[#8CCF24]/50 transition-all flex flex-col"
                  >
                    <div className="relative w-full aspect-16/10 bg-gray-100 overflow-hidden">
                      <Image
                        src={relImg}
                        alt={rel.commodityName}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {rel.cardBadgeText && (
                        <div className="absolute top-3 left-3 bg-[#EAF5DC] text-[#064E32] text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-[#8CCF24]/40 shadow-xs">
                          {rel.cardBadgeText}
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-[#003F29] group-hover:text-[#064E32] text-base leading-snug transition-colors line-clamp-2 mb-2">
                          {rel.commodityName}
                        </h4>
                        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                          {rel.description}
                        </p>
                      </div>
                      <div className="pt-3 mt-4 border-t border-gray-200/60 flex items-center justify-between text-xs font-semibold text-[#064E32]">
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
