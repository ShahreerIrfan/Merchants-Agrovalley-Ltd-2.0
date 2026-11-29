"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Layers,
  Tag,
  RotateCcw,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Ship,
  ShieldCheck,
  PackageCheck,
  Building2,
  Mail,
} from "lucide-react";
import { ProductArchiveItem } from "@/lib/products";
import { NavCategoryItem } from "@/lib/navCategories";

interface ProductsArchiveClientProps {
  products: ProductArchiveItem[];
  categories: NavCategoryItem[];
}

const ITEMS_PER_PAGE = 9;

export default function ProductsArchiveClient({
  products,
  categories,
}: ProductsArchiveClientProps) {
  const searchParams = useSearchParams();
  const initialDivision = searchParams.get("division") || "all";
  const initialCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedDivision, setSelectedDivision] = useState(initialDivision);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<ProductArchiveItem | null>(null);

  // Sync state if URL query params change
  useEffect(() => {
    const div = searchParams.get("division");
    if (div) setSelectedDivision(div);
  }, [searchParams]);

  // Extract distinct badges / categories for filter dropdown
  const allBadges = useMemo(() => {
    const badgeSet = new Set<string>();
    products.forEach((p) => {
      if (p.cardBadgeText) badgeSet.add(p.cardBadgeText);
    });
    return Array.from(badgeSet).sort();
  }, [products]);

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // 1. Division filter
      if (selectedDivision !== "all") {
        const divisionMatch =
          p.division === selectedDivision ||
          p.category?.name === selectedDivision ||
          p.category?.slug === selectedDivision;
        if (!divisionMatch) return false;
      }

      // 2. Category / Badge filter
      if (selectedCategory !== "all") {
        if (p.cardBadgeText !== selectedCategory) return false;
      }

      // 3. Search query
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        const inName = p.commodityName.toLowerCase().includes(q);
        const inDesc = p.description.toLowerCase().includes(q);
        const inBadge = (p.cardBadgeText || "").toLowerCase().includes(q);
        const inDivision = (p.division || "").toLowerCase().includes(q);
        if (!inName && !inDesc && !inBadge && !inDivision) return false;
      }

      return true;
    });
  }, [products, selectedDivision, selectedCategory, searchQuery]);

  // Reset to page 1 on filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedDivision, selectedCategory]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedDivision("all");
    setSelectedCategory("all");
    setCurrentPage(1);
  };

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    if (selectedProduct) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProduct]);

  return (
    <div className="w-full">
      {/* 1. BREADCRUMB NAVIGATION */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs sm:text-[13px] text-gray-500 mb-6 sm:mb-8 font-medium"
      >
        <Link
          href="/"
          className="flex items-center gap-1.5 hover:text-[#064E32] transition-colors"
        >
          <span className="text-sm">🏠</span>
          <span>Home</span>
        </Link>
        <span className="text-gray-400">/</span>
        <span className="text-[#064E32] font-semibold">Products & Services</span>
      </nav>

      {/* 2. FILTER & SEARCH CONTROL BAR */}
      <div className="bg-white rounded-2xl border border-[#E8EFE8] shadow-[0_2px_12px_rgba(0,0,0,0.04)] p-3 sm:p-4 mb-8 sm:mb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 items-center">
          
          {/* Search Input (5 Cols on LG) */}
          <div className="lg:col-span-5 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products or services..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#F9FCF8] rounded-xl border border-[#E8EFE8] text-[13.5px] text-gray-800 placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#064E32] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                aria-label="Clear search text"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* All Divisions Filter (3 Cols on LG) */}
          <div className="lg:col-span-3 relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#064E32]">
              <Layers className="w-4 h-4" />
            </div>
            <select
              value={selectedDivision}
              onChange={(e) => setSelectedDivision(e.target.value)}
              className="w-full pl-10 pr-8 py-2.5 bg-[#F9FCF8] rounded-xl border border-[#E8EFE8] text-[13px] font-medium text-[#064E32] focus:outline-hidden focus:ring-2 focus:ring-[#064E32] focus:bg-white transition-all appearance-none cursor-pointer"
            >
              <option value="all">All Divisions</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">
              ▼
            </div>
          </div>

          {/* All Categories / Badges Filter (2.5 Cols on LG) */}
          <div className="lg:col-span-2.5 relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#064E32]">
              <Tag className="w-4 h-4" />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-10 pr-8 py-2.5 bg-[#F9FCF8] rounded-xl border border-[#E8EFE8] text-[13px] font-medium text-[#064E32] focus:outline-hidden focus:ring-2 focus:ring-[#064E32] focus:bg-white transition-all appearance-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              {allBadges.map((badge) => (
                <option key={badge} value={badge}>
                  {badge}
                </option>
              ))}
            </select>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">
              ▼
            </div>
          </div>

          {/* Reset Filters Button (1.5 Cols on LG) */}
          <div className="lg:col-span-1.5 flex justify-end">
            <button
              type="button"
              onClick={handleResetFilters}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 rounded-xl text-[12.5px] font-semibold text-gray-600 hover:text-gray-900 transition-all shadow-2xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. PRODUCT CARDS GRID */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 px-4 bg-[#F9FCF8] rounded-3xl border border-[#E8EFE8] my-8">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#EAF5DC] flex items-center justify-center text-[#064E32] mb-4">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#003F29] mb-1">
            No products or services found
          </h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto mb-5">
            We could not find any matches for your selected search or filter criteria. Try resetting your filters.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#003F29] hover:bg-[#064E32] text-white rounded-full text-xs font-semibold shadow-xs transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {paginatedProducts.map((product) => {
            const fallbackImage = "/services/cattle/primary.jpg";
            const imageUrl = product.image || fallbackImage;

            return (
              <div
                key={product.id}
                className="group bg-white rounded-2xl border border-[#E8EFE8] shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,63,41,0.12)] hover:border-[#8CCF24]/50 transition-all duration-300 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-4.5 items-start"
              >
                {/* Product Thumbnail Image */}
                <Link
                  href={`/products-services${product.slug}`}
                  className="w-full sm:w-[130px] md:w-[135px] lg:w-[135px] xl:w-[145px] h-[155px] sm:h-[125px] md:h-[130px] rounded-xl overflow-hidden relative shrink-0 bg-gray-100 block"
                >
                  <Image
                    src={imageUrl}
                    alt={product.commodityName}
                    fill
                    sizes="(max-width: 640px) 100vw, 150px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                {/* Content Area */}
                <div className="flex-1 min-w-0 flex flex-col justify-between h-full w-full">
                  <div>
                    {/* Badge */}
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#EAF5DC] text-[#064E32] border border-[#8CCF24]/30 mb-1.5">
                      {product.cardBadgeText || product.division || "Agro Division"}
                    </span>

                    {/* Title */}
                    <Link
                      href={`/products-services${product.slug}`}
                      className="block font-bold text-[#003F29] group-hover:text-[#064E32] text-[15px] sm:text-[15.5px] leading-snug line-clamp-2 transition-colors cursor-pointer"
                    >
                      {product.commodityName}
                    </Link>

                    {/* Description */}
                    <p className="text-gray-500 text-[12px] sm:text-[12.5px] line-clamp-2 mt-1 mb-3">
                      {product.description}
                    </p>
                  </div>

                  {/* View Details Link */}
                  <Link
                    href={`/products-services${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#064E32] hover:text-[#002D1B] transition-colors mt-auto group/btn cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. PAGINATION CONTROLS */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-10 sm:mt-12">
          {/* Previous Button */}
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-1 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          {/* Page Number Buttons */}
          {Array.from({ length: totalPages }).map((_, i) => {
            const pageNum = i + 1;
            const isActive = pageNum === currentPage;
            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-xs sm:text-[13px] font-semibold transition-all ${
                  isActive
                    ? "bg-[#003F29] text-white shadow-xs"
                    : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          {/* Next Button */}
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="flex items-center gap-1 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 5. INTERACTIVE PRODUCT DETAIL MODAL */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0"
            onClick={() => setSelectedProduct(null)}
            aria-hidden="true"
          />

          <div className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10 border border-[#D4A72C]/40 flex flex-col">
            {/* Modal Header Image with Close Button */}
            <div className="relative w-full h-[220px] sm:h-[280px] bg-gray-900 shrink-0">
              <Image
                src={selectedProduct.image || "/services/cattle/primary.jpg"}
                alt={selectedProduct.commodityName}
                fill
                className="object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-colors focus:outline-hidden"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#A6E51B] text-[#003F29] mb-2 shadow-xs">
                  {selectedProduct.cardBadgeText || "Commercial Division"}
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight drop-shadow-xs">
                  {selectedProduct.commodityName}
                </h2>
                {selectedProduct.division && (
                  <p className="text-xs sm:text-sm text-gray-200 mt-1 flex items-center gap-1.5 font-medium">
                    <Building2 className="w-3.5 h-3.5 text-[#F3C34D]" />
                    <span>{selectedProduct.division}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-7 space-y-6">
              {/* Description */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-1.5">
                  About this Operation
                </h4>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {selectedProduct.description}
                </p>
              </div>

              {/* Technical Specifications Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-[#F9FCF8] p-4 sm:p-5 rounded-2xl border border-[#E8EFE8]">
                {selectedProduct.breedSpeciesVariety && (
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase block mb-0.5">
                      Breed / Species / Variety
                    </span>
                    <span className="text-[13px] text-[#003F29] font-semibold">
                      {selectedProduct.breedSpeciesVariety}
                    </span>
                  </div>
                )}
                {selectedProduct.farmingHusbandryMethod && (
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase block mb-0.5">
                      Farming & Husbandry Method
                    </span>
                    <span className="text-[13px] text-gray-700">
                      {selectedProduct.farmingHusbandryMethod}
                    </span>
                  </div>
                )}
                {selectedProduct.processingColdChainTech && (
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase block mb-0.5">
                      Processing & Cold-Chain Tech
                    </span>
                    <span className="text-[13px] text-gray-700">
                      {selectedProduct.processingColdChainTech}
                    </span>
                  </div>
                )}
                {selectedProduct.cutsPackagingFormats && (
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase block mb-0.5">
                      Packaging & Export Formats
                    </span>
                    <span className="text-[13px] text-gray-700">
                      {selectedProduct.cutsPackagingFormats}
                    </span>
                  </div>
                )}
                {selectedProduct.certificationsStandards && (
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase block mb-0.5">
                      Certifications & Compliance
                    </span>
                    <span className="text-[13px] text-emerald-800 font-medium flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      {selectedProduct.certificationsStandards}
                    </span>
                  </div>
                )}
                {selectedProduct.exportLogisticsShipping && (
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase block mb-0.5">
                      Export Logistics & Shipping
                    </span>
                    <span className="text-[13px] text-gray-700 flex items-center gap-1">
                      <Ship className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      {selectedProduct.exportLogisticsShipping}
                    </span>
                  </div>
                )}
              </div>

              {/* Modal Footer CTA */}
              <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs text-gray-500">
                  Ready to partner or place bulk commercial orders?
                </span>
                <Link
                  href="/who-we-are#contact"
                  onClick={() => setSelectedProduct(null)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#003F29] hover:bg-[#064E32] text-white font-semibold text-xs tracking-wide shadow-md hover:shadow-lg transition-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#F3C34D]" />
                  <span>Send Trade Inquiry</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
