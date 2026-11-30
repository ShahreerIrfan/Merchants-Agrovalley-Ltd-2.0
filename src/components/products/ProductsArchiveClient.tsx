"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Search,
  Layers,
  Tag,
  RotateCcw,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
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
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialDivision = searchParams.get("division") || "all";
  const initialCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedDivision, setSelectedDivision] = useState(initialDivision);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [currentPage, setCurrentPage] = useState(1);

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
        const inName = p.commodityName.toLowerCase().includes(q) || (p.mainTitle || "").toLowerCase().includes(q) || (p.serviceTitle || "").toLowerCase().includes(q);
        const inDesc = p.description.toLowerCase().includes(q) || (p.shortDescription || "").toLowerCase().includes(q);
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

  const isFiltered =
    searchQuery.trim() !== "" ||
    selectedDivision !== "all" ||
    selectedCategory !== "all";

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedDivision("all");
    setSelectedCategory("all");
    setCurrentPage(1);
    router.push("/products-services", { scroll: false });
  };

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
          
          {/* Search Input (4 Cols on LG, Full width on SM) */}
          <div className="sm:col-span-2 lg:col-span-4 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products or services..."
              className="w-full h-11 pl-10 pr-9 bg-[#F9FCF8] rounded-xl border border-[#E8EFE8] text-[13.5px] text-gray-800 placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#064E32] focus:bg-white transition-all"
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

          {/* All Divisions Filter (3 Cols on LG, 1 Col on SM) */}
          <div className="sm:col-span-1 lg:col-span-3 relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#064E32]">
              <Layers className="w-4 h-4" />
            </div>
            <select
              value={selectedDivision}
              onChange={(e) => setSelectedDivision(e.target.value)}
              className="w-full h-11 pl-10 pr-8 bg-[#F9FCF8] rounded-xl border border-[#E8EFE8] text-[13px] font-medium text-[#064E32] focus:outline-hidden focus:ring-2 focus:ring-[#064E32] focus:bg-white transition-all appearance-none cursor-pointer truncate"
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

          {/* All Categories / Badges Filter (3 Cols on LG, 1 Col on SM) */}
          <div className="sm:col-span-1 lg:col-span-3 relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#064E32]">
              <Tag className="w-4 h-4" />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full h-11 pl-10 pr-8 bg-[#F9FCF8] rounded-xl border border-[#E8EFE8] text-[13px] font-medium text-[#064E32] focus:outline-hidden focus:ring-2 focus:ring-[#064E32] focus:bg-white transition-all appearance-none cursor-pointer truncate"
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

          {/* Reset Filters Button (2 Cols on LG, Spans full on SM/Mobile) */}
          <div className="sm:col-span-2 lg:col-span-2">
            <button
              type="button"
              onClick={handleResetFilters}
              className={`group w-full h-11 flex items-center justify-center gap-2 px-3.5 rounded-xl text-[13px] font-semibold transition-all duration-200 shadow-2xs whitespace-nowrap cursor-pointer ${
                isFiltered
                  ? "bg-[#F4F9F2] hover:bg-[#EAF5DC] text-[#064E32] border border-[#064E32]/30 hover:border-[#064E32]"
                  : "bg-white hover:bg-gray-50 text-gray-600 hover:text-gray-900 border border-gray-200 hover:border-gray-300"
              }`}
            >
              <RotateCcw
                className={`w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:-rotate-90 ${
                  isFiltered ? "text-[#064E32]" : "text-gray-400 group-hover:text-gray-600"
                }`}
              />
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
        <div className="flex flex-wrap justify-center gap-6 sm:gap-7">
          {paginatedProducts.map((product) => {
            const fallbackImage = "/services/cattle/primary.jpg";
            const imageUrl = product.image || fallbackImage;

            return (
              <div
                key={product.id}
                className="w-full md:w-[calc(50%-14px)] lg:w-[calc((100%-56px)/3)] max-w-md md:max-w-none group bg-white rounded-2xl sm:rounded-3xl border border-[#E8EFE8] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_rgba(6,78,50,0.12)] hover:border-[#8CCF24]/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  {/* 1. Full-Width Photo / Image across Top */}
                  <Link
                    href={`/products-services${product.slug}`}
                    className="w-full aspect-16/10 relative overflow-hidden bg-gray-100 block group/img"
                  >
                    <Image
                      src={imageUrl}
                      alt={product.mainTitle || product.serviceTitle || product.commodityName}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  {/* 2. Main Title, Short Description, and Detailed Description */}
                  <div className="px-5 sm:px-6 pt-5">
                    {/* Main Title */}
                    <Link
                      href={`/products-services${product.slug}`}
                      className="block font-bold text-[#003F29] group-hover:text-[#064E32] text-[17px] sm:text-[18px] leading-snug line-clamp-2 transition-colors cursor-pointer"
                    >
                      {product.mainTitle || product.serviceTitle || product.commodityName}
                    </Link>

                    {/* Short Description (Clean Deep Cerulean Blue for sharp contrast and modern corporate look) */}
                    {product.shortDescription && (
                      <p className="text-[#0369A1] font-semibold text-[14.5px] sm:text-[15.5px] leading-snug mt-2 line-clamp-2">
                        {product.shortDescription}
                      </p>
                    )}

                    {/* Main Detailed Description (Showing 4 lines) */}
                    <p className="text-gray-600 text-[12.5px] sm:text-[13px] leading-relaxed line-clamp-4 mt-2">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* 4. Action Button Vertically at Bottom (Primary Brand Green) */}
                <div className="px-5 sm:px-6 pt-4 pb-5 sm:pb-6 mt-4">
                  <Link
                    href={`/products-services${product.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#064E32] hover:bg-[#013D26] text-white text-xs sm:text-[13px] font-semibold tracking-wide shadow-xs hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer group/btn"
                  >
                    <span>Explore More</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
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
    </div>
  );
}
