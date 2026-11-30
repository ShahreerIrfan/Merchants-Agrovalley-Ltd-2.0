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

const CURATED_STEP_DETAILS: Record<
  string,
  Array<{ title: string; phase: string; description: string }>
> = {
  "/cattle-farming-beef": [
    { phase: "FARMING", title: "Pastoral Cattle Grazing", description: "Healthy American Brahman cattle grazing on natural green grass pastures." },
    { phase: "PROCESSING", title: "Hygienic Abattoir", description: "Sanitary meat preparation, carcass dressing & precision cut calibration." },
    { phase: "PACKAGING", title: "Export Packaging", description: "Vacuum skin packaging & blast-frozen export master carton packing." },
    { phase: "MARITIME EXPORT & SHIPPING", title: "Global Reefer Ocean Shipping", description: "Active vessel loading & temperature-locked reefer logistics to international ports." },
    { phase: "CULINARY APPLICATION", title: "Gourmet Beef Steak", description: "Succulent, tender prime ribeye beef steak served in fine restaurants." },
  ],
  "/cattle-farming": [
    { phase: "FARMING", title: "Pastoral Cattle Grazing", description: "Healthy American Brahman cattle grazing on natural green grass pastures." },
    { phase: "PROCESSING", title: "Hygienic Abattoir", description: "Sanitary meat preparation, carcass dressing & precision cut calibration." },
    { phase: "PACKAGING", title: "Export Packaging", description: "Vacuum skin packaging & blast-frozen export master carton packing." },
    { phase: "MARITIME EXPORT & SHIPPING", title: "Global Reefer Ocean Shipping", description: "Active vessel loading & temperature-locked reefer logistics to international ports." },
    { phase: "CULINARY APPLICATION", title: "Gourmet Beef Steak", description: "Succulent, tender prime ribeye beef steak served in fine restaurants." },
  ],
  "/commercial-dairy-farming": [
    { phase: "DAIRY HUSBANDRY", title: "Selective Herd Breeding", description: "High-yield Holstein Friesian cattle maintained under computer-controlled diet regimen." },
    { phase: "AUTOMATED MILKING", title: "Rotary Milking Parlor", description: "Continuous 40-stall rotary platform with automated cluster removal and ACR sensors." },
    { phase: "HYGIENIC PROCESSING", title: "Rapid 4°C Chilling & Pasteurization", description: "Direct plate heat exchange chilling within 15 minutes of milking and aseptic packaging." },
    { phase: "COLD LOGISTICS", title: "Reefer Tanker Fleet", description: "Insulated food-grade stainless steel road tankers operating at continuous 2°C to 4°C." },
    { phase: "RETAIL & COMMERCIAL", title: "Pure Ghee & Dairy Products", description: "Aseptic fresh milk pouches, traditional clarified butter jars, and artisanal dairy blocks." },
  ],
  "/dairy-farming": [
    { phase: "DAIRY HUSBANDRY", title: "Selective Herd Breeding", description: "High-yield Holstein Friesian cattle maintained under computer-controlled diet regimen." },
    { phase: "AUTOMATED MILKING", title: "Rotary Milking Parlor", description: "Continuous 40-stall rotary platform with automated cluster removal and ACR sensors." },
    { phase: "HYGIENIC PROCESSING", title: "Rapid 4°C Chilling & Pasteurization", description: "Direct plate heat exchange chilling within 15 minutes of milking and aseptic packaging." },
    { phase: "COLD LOGISTICS", title: "Reefer Tanker Fleet", description: "Insulated food-grade stainless steel road tankers operating at continuous 2°C to 4°C." },
    { phase: "RETAIL & COMMERCIAL", title: "Pure Ghee & Dairy Products", description: "Aseptic fresh milk pouches, traditional clarified butter jars, and artisanal dairy blocks." },
  ],
  "/chicken-poultry-processing": [
    { phase: "AVIAN BREEDING", title: "Bio-Secure Aviaries", description: "Automated climate regulation, filtered air supply, and monitored nutritional curves." },
    { phase: "DLS HALAL SLAUGHTER", title: "Hygienic Processing Line", description: "Automated evisceration, clean-in-place sanitization, and continuous veterinary screening." },
    { phase: "PORTION & PACKAGING", title: "Modified Atmosphere Packing", description: "Calibrated portion cutting and vacuum tray sealing preventing any microbial contact." },
    { phase: "COLD-CHAIN TRANSIT", title: "Telemetric Reefer Fleet", description: "GPS-tracked cold storage distribution to domestic supermarkets and regional export hubs." },
    { phase: "FOOD SERVICE", title: "Institutional Poultry Supply", description: "Hygienic whole birds and tender fillets supplied to hotels, restaurants, and retail chains." },
  ],
  "/layer-chicken": [
    { phase: "AVIAN BREEDING", title: "Bio-Secure Aviaries", description: "Automated climate regulation, filtered air supply, and monitored nutritional curves." },
    { phase: "DLS HALAL SLAUGHTER", title: "Hygienic Processing Line", description: "Automated evisceration, clean-in-place sanitization, and continuous veterinary screening." },
    { phase: "PORTION & PACKAGING", title: "Modified Atmosphere Packing", description: "Calibrated portion cutting and vacuum tray sealing preventing any microbial contact." },
    { phase: "COLD-CHAIN TRANSIT", title: "Telemetric Reefer Fleet", description: "GPS-tracked cold storage distribution to domestic supermarkets and regional export hubs." },
    { phase: "FOOD SERVICE", title: "Institutional Poultry Supply", description: "Hygienic whole birds and tender fillets supplied to hotels, restaurants, and retail chains." },
  ],
  "/duck-farming-processing": [
    { phase: "WATERFOWL HABITAT", title: "Wetland Free-Range Rearing", description: "Eco-friendly aquatic enclosures with clean flowing fresh water and natural forage." },
    { phase: "ABATTOIR PROCESSING", title: "Precision Wax Plucking & Dressing", description: "Specialized gentle wax defeathering and certified humane Halal dressing line." },
    { phase: "PORTION & IQF", title: "Vacuum Skin & Blast Freezing", description: "-40°C cryogenic blast freezing preserving natural flavor, muscle texture, and tenderness." },
    { phase: "EXPORT LOGISTICS", title: "Refrigerated Container Cargo", description: "Sealed export container transit via Chattogram port directly to international markets." },
    { phase: "GASTRONOMY", title: "Culinary Roast Duck Cuts", description: "Premium grade breast fillets, legs, and whole oven-ready duck for premier hospitality." },
  ],
  "/duck-farming": [
    { phase: "WATERFOWL HABITAT", title: "Wetland Free-Range Rearing", description: "Eco-friendly aquatic enclosures with clean flowing fresh water and natural forage." },
    { phase: "ABATTOIR PROCESSING", title: "Precision Wax Plucking & Dressing", description: "Specialized gentle wax defeathering and certified humane Halal dressing line." },
    { phase: "PORTION & IQF", title: "Vacuum Skin & Blast Freezing", description: "-40°C cryogenic blast freezing preserving natural flavor, muscle texture, and tenderness." },
    { phase: "EXPORT LOGISTICS", title: "Refrigerated Container Cargo", description: "Sealed export container transit via Chattogram port directly to international markets." },
    { phase: "GASTRONOMY", title: "Culinary Roast Duck Cuts", description: "Premium grade breast fillets, legs, and whole oven-ready duck for premier hospitality." },
  ],
  "/goat-farming-halal-mutton": [
    { phase: "HERD BREEDING", title: "Black Bengal Goat Rearing", description: "Purebred indigenous Black Bengal herd raised on nutrient-dense pasture and natural grains." },
    { phase: "HALAL ABATTOIR", title: "Sanitary Carcass Dressing", description: "100% certified Islamic Foundation Halal slaughter with overhead monorail dressing." },
    { phase: "SPECIALTY CUTS", title: "Vacuum Skin Portion Packs", description: "Prime chops, leg roasts, and boneless cubes packed in food-grade barrier films." },
    { phase: "COLD-CHAIN SHIPPING", title: "Sub-Zero Reefer Transit", description: "Continuous temperature monitoring at -20°C from abattoir to destination port." },
    { phase: "FINE DINING", title: "Tender Gourmet Mutton", description: "Exceptional lean meat tenderness sought after by top-tier culinary establishments." },
  ],
  "/goat-farming": [
    { phase: "HERD BREEDING", title: "Black Bengal Goat Rearing", description: "Purebred indigenous Black Bengal herd raised on nutrient-dense pasture and natural grains." },
    { phase: "HALAL ABATTOIR", title: "Sanitary Carcass Dressing", description: "100% certified Islamic Foundation Halal slaughter with overhead monorail dressing." },
    { phase: "SPECIALTY CUTS", title: "Vacuum Skin Portion Packs", description: "Prime chops, leg roasts, and boneless cubes packed in food-grade barrier films." },
    { phase: "COLD-CHAIN SHIPPING", title: "Sub-Zero Reefer Transit", description: "Continuous temperature monitoring at -20°C from abattoir to destination port." },
    { phase: "FINE DINING", title: "Tender Gourmet Mutton", description: "Exceptional lean meat tenderness sought after by top-tier culinary establishments." },
  ],
  "/aquaculture-fish-farming": [
    { phase: "AQUACULTURE", title: "Scientific Biofloc & Ponds", description: "Closed-loop recirculating aquaculture systems ensuring pristine water chemistry." },
    { phase: "HARVESTING", title: "Humane Harvest & Slurry Ice", description: "Instant stress-free harvesting followed by rapid core temperature reduction in slurry ice." },
    { phase: "FILLETING & IQF", title: "HACCP Processing & Freezing", description: "Pin-bone removal, precision portioning, and individual quick freezing in minutes." },
    { phase: "OCEAN CARGO", title: "Super Reefer Container Lines", description: "Marine freight carrying temperature-logged shipments to North America, EU, and GCC." },
    { phase: "CULINARY SERVICE", title: "Export Quality Seafood", description: "Pristine whitefish and specialty fillets ready for international culinary distribution." },
  ],
  "/fish-farming": [
    { phase: "AQUACULTURE", title: "Scientific Biofloc & Ponds", description: "Closed-loop recirculating aquaculture systems ensuring pristine water chemistry." },
    { phase: "HARVESTING", title: "Humane Harvest & Slurry Ice", description: "Instant stress-free harvesting followed by rapid core temperature reduction in slurry ice." },
    { phase: "FILLETING & IQF", title: "HACCP Processing & Freezing", description: "Pin-bone removal, precision portioning, and individual quick freezing in minutes." },
    { phase: "OCEAN CARGO", title: "Super Reefer Container Lines", description: "Marine freight carrying temperature-logged shipments to North America, EU, and GCC." },
    { phase: "CULINARY SERVICE", title: "Export Quality Seafood", description: "Pristine whitefish and specialty fillets ready for international culinary distribution." },
  ],
  "/feed-milling-plant": [
    { phase: "RAW MATERIALS", title: "Raw Material Intake", description: "Pneumatic unloading, rotary drum pre-cleaning & aerated grain storage silos." },
    { phase: "GRINDING", title: "Cleaning & Grinding", description: "High-speed hammer mills with magnetic separators ensuring uniform particle size." },
    { phase: "FORMULATION", title: "Formula Batching", description: "Microprocessor-controlled multi-scale dosing matching life-stage nutritional curves." },
    { phase: "PELLETING", title: "Pelleting & Cooling", description: "Steam conditioning, die extrusion & counterflow cooling for optimum hardness." },
    { phase: "DISPATCH", title: "Bagging & Logistics", description: "Automated 50kg bagging with robotic palletizing and covered fleet transport." },
  ],
  "/feed-mill": [
    { phase: "RAW MATERIALS", title: "Raw Material Intake", description: "Pneumatic unloading, rotary drum pre-cleaning & aerated grain storage silos." },
    { phase: "GRINDING", title: "Cleaning & Grinding", description: "High-speed hammer mills with magnetic separators ensuring uniform particle size." },
    { phase: "FORMULATION", title: "Formula Batching", description: "Microprocessor-controlled multi-scale dosing matching life-stage nutritional curves." },
    { phase: "PELLETING", title: "Pelleting & Cooling", description: "Steam conditioning, die extrusion & counterflow cooling for optimum hardness." },
    { phase: "DISPATCH", title: "Bagging & Logistics", description: "Automated 50kg bagging with robotic palletizing and covered fleet transport." },
  ],
  "/biogas-waste-to-energy": [
    { phase: "FEEDSTOCK", title: "Feedstock Collection", description: "Continuous scraping and slurry pumping from cattle barns and poultry sheds." },
    { phase: "DIGESTION", title: "Anaerobic Digestion", description: "Mesophilic microbial fermentation producing biogas rich in clean methane." },
    { phase: "SCRUBBING", title: "Gas Conditioning", description: "Biological H2S scrubbing, moisture chilling, and gas dome pressure balancing." },
    { phase: "COGENERATION", title: "Heat & Power (CHP)", description: "Biogas generators powering milling machinery while exhaust heat generates steam." },
    { phase: "BY-PRODUCTS", title: "Digestate Recovery", description: "Decanter centrifugation separating solids for organic bio-fertilizer production." },
  ],
  "/bio-gas": [
    { phase: "FEEDSTOCK", title: "Feedstock Collection", description: "Continuous scraping and slurry pumping from cattle barns and poultry sheds." },
    { phase: "DIGESTION", title: "Anaerobic Digestion", description: "Mesophilic microbial fermentation producing biogas rich in clean methane." },
    { phase: "SCRUBBING", title: "Gas Conditioning", description: "Biological H2S scrubbing, moisture chilling, and gas dome pressure balancing." },
    { phase: "COGENERATION", title: "Heat & Power (CHP)", description: "Biogas generators powering milling machinery while exhaust heat generates steam." },
    { phase: "BY-PRODUCTS", title: "Digestate Recovery", description: "Decanter centrifugation separating solids for organic bio-fertilizer production." },
  ],
  "/commercial-solar-pv-plant": [
    { phase: "PLANNING", title: "Site Assessment", description: "Solar irradiance mapping, 3D shading analysis, and high-voltage grid interconnection planning." },
    { phase: "INSTALLATION", title: "PV Installation", description: "Coastal-grade wind-resistant aluminum mounting frames and bifacial panel installation." },
    { phase: "SCADA & INVERTERS", title: "Inverters & SCADA", description: "High-efficiency multi-MPPT string inverters and underground armored cable runs." },
    { phase: "GRID COUPLING", title: "Grid Integration", description: "Automated synchronization with internal farm transformers and zero-export smart meters." },
    { phase: "ESG GOVERNANCE", title: "Maintenance & ESG", description: "Robotic panel cleaning, drone thermal imaging, and verified green carbon credits." },
  ],
  "/solar-plant": [
    { phase: "PLANNING", title: "Site Assessment", description: "Solar irradiance mapping, 3D shading analysis, and high-voltage grid interconnection planning." },
    { phase: "INSTALLATION", title: "PV Installation", description: "Coastal-grade wind-resistant aluminum mounting frames and bifacial panel installation." },
    { phase: "SCADA & INVERTERS", title: "Inverters & SCADA", description: "High-efficiency multi-MPPT string inverters and underground armored cable runs." },
    { phase: "GRID COUPLING", title: "Grid Integration", description: "Automated synchronization with internal farm transformers and zero-export smart meters." },
    { phase: "ESG GOVERNANCE", title: "Maintenance & ESG", description: "Robotic panel cleaning, drone thermal imaging, and verified green carbon credits." },
  ],
  "/organic-bio-fertilizer": [
    { phase: "DIGESTATE", title: "Digestate Reception", description: "Intake of separated solid bio-solids, moisture testing, and pre-fermentation conditioning." },
    { phase: "BLENDING", title: "Formulation Blending", description: "Incorporation of rock phosphate, dolomite, and neem cake for balanced N-P-K ratios." },
    { phase: "GRANULATION", title: "Drum Granulation", description: "Rotary pan agglomeration with liquid bio-binder forming calibrated 2–4mm round pellets." },
    { phase: "SIEVING", title: "Drying & Sieving", description: "Thermal rotary drum drying, vibratory screening, and microbial inoculation spray." },
    { phase: "DISTRIBUTION", title: "Bagging & Dispatch", description: "Moisture-proof 50kg bag packing with automated stitching and regional logistics fleet." },
  ],
  "/fertilizer": [
    { phase: "DIGESTATE", title: "Digestate Reception", description: "Intake of separated solid bio-solids, moisture testing, and pre-fermentation conditioning." },
    { phase: "BLENDING", title: "Formulation Blending", description: "Incorporation of rock phosphate, dolomite, and neem cake for balanced N-P-K ratios." },
    { phase: "GRANULATION", title: "Drum Granulation", description: "Rotary pan agglomeration with liquid bio-binder forming calibrated 2–4mm round pellets." },
    { phase: "SIEVING", title: "Drying & Sieving", description: "Thermal rotary drum drying, vibratory screening, and microbial inoculation spray." },
    { phase: "DISTRIBUTION", title: "Bagging & Dispatch", description: "Moisture-proof 50kg bag packing with automated stitching and regional logistics fleet." },
  ],
};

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

  const title = product.mainTitle || product.serviceTitle || product.commodityName;
  const desc = product.shortDescription || product.description;

  return {
    title: `${title} — Merchants Agro Valley`,
    description: desc.slice(0, 160),
    openGraph: {
      title: `${title} | Merchants Agro Valley`,
      description: desc.slice(0, 160),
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
    <main className="min-h-screen flex flex-col bg-[#FCFDFB] text-[#111827] overflow-x-clip selection:bg-[#064E32] selection:text-white">
      {/* Sticky Premium Navbar */}
      <Navbar categories={categories} />

      {/* TOP HEADER SUB-STRIP: BREADCRUMBS & ACTION BUTTONS */}
      <div className="w-full bg-white border-b border-gray-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-[13px] text-gray-500 font-medium truncate"
          >
            <Link href="/" className="hover:text-[#064E32] transition-colors shrink-0">
              Home
            </Link>
            <span className="text-gray-300">/</span>
            <Link
              href="/products-services"
              className="hover:text-[#064E32] transition-colors shrink-0"
            >
              Services
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-semibold truncate">
              {product.mainTitle || product.serviceTitle || product.commodityName}
            </span>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/products-services"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-gray-300/80 hover:border-[#064E32]/40 bg-white hover:bg-[#F4F9F2] text-xs font-semibold text-gray-700 transition-all shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Services</span>
            </Link>
            <a
              href="#trade-inquiry-card"
              className="inline-flex items-center justify-center px-4 py-1.5 rounded-xl bg-[#064E32] hover:bg-[#013D26] text-white text-xs font-semibold shadow-xs hover:shadow-sm transition-all"
            >
              Quick Quote
            </a>
          </div>
        </div>
      </div>

      {/* SECTION 1: HERO OVERVIEW */}
      <section className="w-full bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              {/* Badges Strip */}
              <div className="flex flex-wrap items-center gap-2 mb-3.5">
                {product.cardBadgeText && (
                  <span className="px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#EAF5DC] text-[#064E32] border border-[#8CCF24]/40 shadow-2xs">
                    {product.cardBadgeText}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium text-emerald-800 bg-emerald-50/80 border border-emerald-200">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>HACCP & ISO 22000</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium text-emerald-800 bg-emerald-50/80 border border-emerald-200">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>100% Halal Assurance</span>
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-[1.2] mb-3.5">
                {product.mainTitle || product.serviceTitle || product.commodityName}
              </h1>

              {/* Short Description */}
              {product.shortDescription && (
                <p className="text-base sm:text-lg font-semibold text-[#92400E] mb-3.5 leading-snug">
                  {product.shortDescription}
                </p>
              )}

              {/* Main Detailed Description (Full Description) */}
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mb-8">
                {product.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#trade-inquiry-card"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#064E32] hover:bg-[#013D26] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-sm hover:shadow-md hover:scale-[1.01] transition-all cursor-pointer"
                >
                  <span>Inquire This Commodity</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/products-services"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl border border-gray-300 hover:border-[#064E32]/40 bg-white hover:bg-[#F4F9F2] text-gray-700 font-semibold text-xs sm:text-sm transition-all shadow-2xs"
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
                  alt={product.mainTitle || product.serviceTitle || product.commodityName}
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

      {/* SECTION 2: 5-STAGE FARM-TO-MARKET JOURNEY */}
      {lifecycleSteps.length > 0 && (
        <section className="w-full py-14 sm:py-20 bg-[#FAFDF9] border-b border-[#E5EBE1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#064E32] bg-[#EAF5DC] border border-[#8CCF24]/40 mb-3 shadow-2xs">
                5-Stage Farm-to-Market Journey
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-gray-900 tracking-tight leading-snug mb-3.5">
                From Ethical Production to Global Culinary Excellence
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
                Complete institutional supply chain governance ensuring certified Halal standards, cryogenic cold-chain integrity, and direct maritime export logistics.
              </p>
            </div>

            {/* 5-Stage Cards Grid: 2 rows (Row 1: 3 columns, Row 2: 2 columns) */}
            <div className="space-y-8 lg:space-y-10">
              {/* Row 1: 3 Columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {lifecycleSteps.slice(0, 3).map((step, idx) => {
                  const curated = (CURATED_STEP_DETAILS[product.slug] || [])[idx];
                  const phaseLabel = curated?.phase || defaultStepLabels[idx]?.replace(/^[▸➔]\s*STEP\s*\d+:\s*/, "") || `PHASE 0${idx + 1}`;
                  const title = (step.title && !step.title.startsWith("Step ") && !step.title.startsWith("Stage ") && !["Farming / Production", "Processing / Abattoir", "Packaging / Export Pack", "Maritime Export & Shipping", "Culinary Application"].includes(step.title))
                    ? step.title
                    : (curated?.title || step.title || `Stage 0${idx + 1}`);
                  const desc = step.description || curated?.description || "";

                  return (
                    <div
                      key={step.stepNumber || idx}
                      className="flex flex-col group bg-white p-3.5 rounded-2xl border border-gray-200/80 shadow-2xs hover:shadow-sm hover:border-[#064E32]/30 transition-all"
                    >
                      {/* Top Step Arrow Indicator */}
                      <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#064E32] uppercase tracking-wider mb-2.5 px-0.5">
                        <span className="text-sm">➔</span>
                        <span>STEP {idx + 1}: {phaseLabel}</span>
                      </div>

                      {/* Step Image */}
                      <div className="relative w-full aspect-16/10 rounded-xl overflow-hidden border border-gray-100 bg-gray-100 shadow-2xs">
                        <Image
                          src={step.imageUrl || fallbackImage}
                          alt={title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                      </div>

                      {/* Step Content */}
                      <div className="pt-3 px-1 pb-1">
                        <h4 className="font-bold text-gray-900 text-[15px] sm:text-[16px] leading-snug mb-1">
                          {title}
                        </h4>
                        {desc && (
                          <p className="text-gray-500 text-xs sm:text-[13px] leading-relaxed">
                            {desc}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Row 2: 2 Columns */}
              {lifecycleSteps.length > 3 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
                  {lifecycleSteps.slice(3, 5).map((step, idx) => {
                    const stepIdx = idx + 3;
                    const curated = (CURATED_STEP_DETAILS[product.slug] || [])[stepIdx];
                    const phaseLabel = curated?.phase || defaultStepLabels[stepIdx]?.replace(/^[▸➔]\s*STEP\s*\d+:\s*/, "") || `PHASE 0${stepIdx + 1}`;
                    const title = (step.title && !step.title.startsWith("Step ") && !step.title.startsWith("Stage ") && !["Farming / Production", "Processing / Abattoir", "Packaging / Export Pack", "Maritime Export & Shipping", "Culinary Application"].includes(step.title))
                      ? step.title
                      : (curated?.title || step.title || `Stage 0${stepIdx + 1}`);
                    const desc = step.description || curated?.description || "";

                    return (
                      <div
                        key={step.stepNumber || stepIdx}
                        className="flex flex-col group bg-white p-3.5 rounded-2xl border border-gray-200/80 shadow-2xs hover:shadow-sm hover:border-[#064E32]/30 transition-all"
                      >
                        {/* Top Step Arrow Indicator */}
                        <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#064E32] uppercase tracking-wider mb-2.5 px-0.5">
                          <span className="text-sm">➔</span>
                          <span>STEP {stepIdx + 1}: {phaseLabel}</span>
                        </div>

                        {/* Step Image */}
                        <div className="relative w-full aspect-16/10 rounded-xl overflow-hidden border border-gray-100 bg-gray-100 shadow-2xs">
                          <Image
                            src={step.imageUrl || fallbackImage}
                            alt={title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover group-hover:scale-103 transition-transform duration-500"
                          />
                        </div>

                        {/* Step Content */}
                        <div className="pt-3 px-1 pb-1">
                          <h4 className="font-bold text-gray-900 text-[15px] sm:text-[16px] leading-snug mb-1">
                            {title}
                          </h4>
                          {desc && (
                            <p className="text-gray-500 text-xs sm:text-[13px] leading-relaxed">
                              {desc}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>
        </section>
      )}

      {/* SECTION 3: TWO-COLUMN SPECIFICATIONS & TRADE INQUIRY */}
      <section className="w-full py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* LEFT COLUMN: 6 SPECIFICATION CARDS & EXPORT GUARANTEE (7 COLS) */}
            <div className="lg:col-span-7 space-y-8">
              {/* Column Header */}
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider text-[#064E32] bg-[#EAF5DC] border border-[#8CCF24]/40 mb-2.5 shadow-2xs">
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
                <div className="bg-[#FAFBF9] rounded-2xl p-5 border border-gray-200/80 flex items-start gap-4 shadow-2xs hover:shadow-xs hover:border-[#064E32]/30 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF5DC] text-[#064E32] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Dna className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                      Breed / Species / Variety
                    </span>
                    <p className="text-xs sm:text-[13.5px] text-gray-800 leading-relaxed font-medium">
                      {product.breedSpeciesVariety || "Standard Commercial Agro-Industrial Grade Formulations & Breeds"}
                    </p>
                  </div>
                </div>

                {/* 2. Farming & Husbandry Method */}
                <div className="bg-[#FAFBF9] rounded-2xl p-5 border border-gray-200/80 flex items-start gap-4 shadow-2xs hover:shadow-xs hover:border-[#064E32]/30 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF5DC] text-[#064E32] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                      Farming & Husbandry Method
                    </span>
                    <p className="text-xs sm:text-[13.5px] text-gray-800 leading-relaxed font-medium">
                      {product.farmingHusbandryMethod || "High-density biosecure housing, automated nutritional delivery, and continuous veterinary quarantine."}
                    </p>
                  </div>
                </div>

                {/* 3. Processing & Cold-Chain Technology */}
                <div className="bg-[#FAFBF9] rounded-2xl p-5 border border-gray-200/80 flex items-start gap-4 shadow-2xs hover:shadow-xs hover:border-[#064E32]/30 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF5DC] text-[#064E32] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <ThermometerSnowflake className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                      Processing & Cold-Chain Technology
                    </span>
                    <p className="text-xs sm:text-[13.5px] text-gray-800 leading-relaxed font-medium">
                      {product.processingColdChainTech || "Medical-grade stainless-steel Halal abattoir with continuous chilling lines, 0°C to 2°C rapid carcass chilling, and -40°C cryogenic blast freezing."}
                    </p>
                  </div>
                </div>

                {/* 4. Available Cuts & Packaging Formats */}
                <div className="bg-[#FAFBF9] rounded-2xl p-5 border border-gray-200/80 flex items-start gap-4 shadow-2xs hover:shadow-xs hover:border-[#064E32]/30 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF5DC] text-[#064E32] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Boxes className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                      Available Cuts & Packaging Formats
                    </span>
                    <p className="text-xs sm:text-[13.5px] text-gray-800 leading-relaxed font-medium">
                      {product.cutsPackagingFormats || "Vacuum skin packaging (VSP), prime cuts (Ribeye, Tenderloin, Striploin, Chops), and heavy-duty 5-ply export master cartons."}
                    </p>
                  </div>
                </div>

                {/* 5. Certifications & Food Safety Standards */}
                <div className="bg-[#FAFBF9] rounded-2xl p-5 border border-gray-200/80 flex items-start gap-4 shadow-2xs hover:shadow-xs hover:border-[#064E32]/30 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF5DC] text-[#064E32] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                      Certifications & Food Safety Standards
                    </span>
                    <p className="text-xs sm:text-[13.5px] text-gray-800 leading-relaxed font-medium">
                      {product.certificationsStandards || "100% Halal Certified (Islamic Foundation), HACCP & GMP certified abattoir, ISO 22000, and DLS Veterinary Health Clearance."}
                    </p>
                  </div>
                </div>

                {/* 6. Export Logistics & Shipping Mode */}
                <div className="bg-[#FAFBF9] rounded-2xl p-5 border border-gray-200/80 flex items-start gap-4 shadow-2xs hover:shadow-xs hover:border-[#064E32]/30 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF5DC] text-[#064E32] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Ship className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                      Export Logistics & Shipping Mode
                    </span>
                    <p className="text-xs sm:text-[13.5px] text-gray-800 leading-relaxed font-medium">
                      {product.exportLogisticsShipping || "40ft High-Cube Super Reefer (-20°C to -25°C) continuous temperature telematics via Chattogram/Mongla ports directly to UK, Europe, and GCC markets."}
                    </p>
                  </div>
                </div>
              </div>

              {/* The Merchants AgroValley Export Guarantee Box */}
              <div className="bg-gradient-to-br from-[#F4F9F1] to-[#FAFDF8] rounded-2xl p-6 sm:p-7 border border-[#8CCF24]/40 shadow-2xs">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <ShieldCheck className="w-5 h-5 text-[#064E32]" />
                  <h4 className="text-[15px] font-bold text-[#013D26]">
                    The Merchants AgroValley Export Guarantee
                  </h4>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  Every commercial contract is backed by rigorous institutional governance and quality assurance.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-800 font-medium">
                  <div className="flex items-center gap-2 bg-white/80 px-3.5 py-2.5 rounded-xl border border-[#8CCF24]/20 shadow-2xs">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>100% Farm-to-Fork Batch Traceability</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/80 px-3.5 py-2.5 rounded-xl border border-[#8CCF24]/20 shadow-2xs">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Confirmed Irrevocable Letters of Credit (L/C)</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/80 px-3.5 py-2.5 rounded-xl border border-[#8CCF24]/20 shadow-2xs">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Independent SGS / Bureau Veritas Pre-Shipment Audit</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/80 px-3.5 py-2.5 rounded-xl border border-[#8CCF24]/20 shadow-2xs">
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
                className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-md"
              >
                {/* Form Header */}
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-[#EAF5DC] flex items-center justify-center text-[#064E32]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                    Trade Inquiry & Quotation
                  </h3>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mb-5">
                  Submit your volume requirements for <span className="font-semibold text-gray-800">{product.mainTitle || product.serviceTitle || product.commodityName}</span>. Our international commercial desk responds within 24 hours.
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
                      value={product.mainTitle || product.serviceTitle || product.commodityName}
                      className="w-full px-3.5 py-2.5 bg-gray-50/80 rounded-xl border border-gray-200 text-xs text-gray-800 font-medium focus:outline-hidden"
                    />
                  </div>

                  {/* Buyer / Contact Name */}
                  <div>
                    <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
                      Buyer / Contact Name <span className="text-[#064E32] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jonathan Davis"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all bg-gray-50/30 hover:bg-white"
                    />
                  </div>

                  {/* Corporate Email */}
                  <div>
                    <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
                      Corporate Email <span className="text-[#064E32] font-bold">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. j.davis@globalfoods.co.uk"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all bg-gray-50/30 hover:bg-white"
                    />
                  </div>

                  {/* Phone / WhatsApp */}
                  <div>
                    <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
                      Phone / WhatsApp <span className="text-[#064E32] font-bold">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +44 20 7946 0912"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all bg-gray-50/30 hover:bg-white"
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
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all bg-gray-50/30 hover:bg-white"
                    />
                  </div>

                  {/* Target Volume / Containers */}
                  <div>
                    <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
                      Target Volume / Containers
                    </label>
                    <select
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all bg-white cursor-pointer"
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
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all resize-none bg-gray-50/30 hover:bg-white"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#064E32] hover:bg-[#013D26] text-white font-semibold text-xs sm:text-[13px] tracking-wider uppercase transition-all shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
                  >
                    <span>Submit Trade Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Confidentiality Lock Notice */}
                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 pt-1 text-center font-medium">
                    <Lock className="w-3.5 h-3.5 text-[#064E32]" />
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
