"use client";

import React, { useState, useMemo } from "react";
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
  MapPin,
  ShieldCheck,
  Sprout,
  Compass,
} from "lucide-react";
import { ProductArchiveItem } from "@/lib/products";
import { NavCategoryItem } from "@/lib/navCategories";

interface ProductsArchiveClientProps {
  products: ProductArchiveItem[];
  categories: NavCategoryItem[];
}

const ITEMS_PER_PAGE = 9;
const FALLBACK_IMAGE = "/services/cattle/primary.jpg";

/**
 * Extracts concise operational highlights from structured product fields
 * for spotlight and wide-card views without inventing data.
 */
function getProductHighlights(product: ProductArchiveItem) {
  return [
    { label: "Species / Focus", value: product.breedSpeciesVariety },
    { label: "Husbandry / System", value: product.farmingHusbandryMethod },
    { label: "Standards & QA", value: product.certificationsStandards },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value?.trim()));
}

/**
 * Full-width horizontal spotlight showcase when a filter yields exactly 1 product.
 */
function FeaturedSingleProductCard({ product }: { product: ProductArchiveItem }) {
  const imageUrl = product.image || FALLBACK_IMAGE;
  const title = product.mainTitle || product.serviceTitle || product.commodityName;
  const highlights = getProductHighlights(product);

  return (
    <div className="w-full group bg-white rounded-3xl border border-[#E8EFE8] overflow-hidden shadow-[0_6px_24px_rgba(6,78,50,0.06)] hover:shadow-[0_18px_42px_rgba(6,78,50,0.12)] hover:border-[#8CCF24]/60 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12">
      {/* Left Visual Column */}
      <Link
        href={`/products-services${product.slug}`}
        className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] overflow-hidden bg-gray-100 block"
      >
        <Image
          src={imageUrl}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />
        {(product.cardBadgeText || product.division) && (
          <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#002817]/85 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold tracking-wide shadow-sm">
            <Sprout className="w-3.5 h-3.5 text-[#8CCF24]" />
            <span>{product.cardBadgeText || product.division}</span>
          </div>
        )}
      </Link>

      {/* Right Content Column */}
      <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-gradient-to-br from-white to-[#FAFCF8]">
        <div>
          {product.division && (
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[#064E32] bg-[#EAF5DC]/80 px-3 py-1 rounded-full mb-3.5">
              <MapPin className="w-3.5 h-3.5 text-[#064E32]" />
              <span>{product.division}</span>
            </div>
          )}

          <Link
            href={`/products-services${product.slug}`}
            className="block font-extrabold text-[#003F29] group-hover:text-[#064E32] text-2xl sm:text-[28px] leading-tight transition-colors"
          >
            {title}
          </Link>

          {product.shortDescription && (
            <p className="text-[#0369A1] font-semibold text-[15.5px] sm:text-[17px] leading-snug mt-2.5">
              {product.shortDescription}
            </p>
          )}

          <p className="text-gray-600 text-[13.5px] sm:text-[14.5px] leading-relaxed mt-3.5">
            {product.description}
          </p>

          {highlights.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5 pt-5 border-t border-[#E8EFE8]">
              {highlights.slice(0, 2).map((item) => (
                <div
                  key={item.label}
                  className="bg-[#F4F9F2] border border-[#E1EDE1] rounded-xl px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#064E32]/80">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#064E32] shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  <p className="text-xs text-gray-700 font-medium line-clamp-2 mt-1">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-6 mt-6 border-t border-[#E8EFE8] flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/products-services${product.slug}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#064E32] hover:bg-[#013D26] text-white text-[13.5px] font-semibold tracking-wide shadow-xs hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer group/btn"
          >
            <span>Explore Full Division</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </Link>

          <span className="text-xs font-medium text-gray-500">
            Active Regional Operation
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Standard 3-column or wide 2-column product archive card.
 */
function ProductGridCard({
  product,
  variant = "standard",
}: {
  product: ProductArchiveItem;
  variant?: "wide" | "standard";
}) {
  const imageUrl = product.image || FALLBACK_IMAGE;
  const title = product.mainTitle || product.serviceTitle || product.commodityName;
  const isWide = variant === "wide";
  const highlights = isWide ? getProductHighlights(product) : [];

  return (
    <div
      className={`w-full group bg-white rounded-2xl sm:rounded-3xl border border-[#E8EFE8] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_rgba(6,78,50,0.12)] hover:border-[#8CCF24]/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${
        isWide ? "" : "md:w-[calc(50%-14px)] lg:w-[calc((100%-56px)/3)] max-w-md md:max-w-none"
      }`}
    >
      <div>
        {/* Full-Width Photo */}
        <Link
          href={`/products-services${product.slug}`}
          className="w-full aspect-16/10 relative overflow-hidden bg-gray-100 block group/img"
        >
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes={
              isWide
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            }
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {isWide && (product.cardBadgeText || product.division) && (
            <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#002817]/80 backdrop-blur-sm border border-white/20 text-white text-[10.5px] font-semibold">
              <Sprout className="w-3 h-3 text-[#8CCF24]" />
              <span>{product.cardBadgeText || product.division}</span>
            </div>
          )}
        </Link>

        {/* Card Text Body */}
        <div className={isWide ? "px-6 sm:px-7 pt-5 sm:pt-6" : "px-5 sm:px-6 pt-5"}>
          <Link
            href={`/products-services${product.slug}`}
            className={`block font-bold text-[#003F29] group-hover:text-[#064E32] leading-snug line-clamp-2 transition-colors cursor-pointer ${
              isWide ? "text-[19px] sm:text-[21px]" : "text-[17px] sm:text-[18px]"
            }`}
          >
            {title}
          </Link>

          {product.shortDescription && (
            <p
              className={`text-[#0369A1] font-semibold leading-snug mt-2 line-clamp-2 ${
                isWide ? "text-[15px] sm:text-[16px]" : "text-[14.5px] sm:text-[15.5px]"
              }`}
            >
              {product.shortDescription}
            </p>
          )}

          <p
            className={`text-gray-600 leading-relaxed mt-2 ${
              isWide ? "text-[13.5px] line-clamp-4 sm:line-clamp-5" : "text-[12.5px] sm:text-[13px] line-clamp-4"
            }`}
          >
            {product.description}
          </p>

          {isWide && highlights.length > 0 && (
            <div className="mt-4 pt-3.5 border-t border-[#E8EFE8] flex flex-wrap gap-2">
              {highlights.slice(0, 2).map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F4F9F2] border border-[#E1EDE1] text-[11.5px] text-[#064E32] font-medium max-w-full"
                >
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#064E32]" />
                  <span className="truncate max-w-[230px]">{item.value}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action Button */}
      <div className={isWide ? "px-6 sm:px-7 pt-4 pb-6 mt-4" : "px-5 sm:px-6 pt-4 pb-5 sm:pb-6 mt-4"}>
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
}

export default function ProductsArchiveClient({
  products,
  categories,
}: ProductsArchiveClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedDivision = searchParams.get("division") || "all";
  const selectedCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [currentPage, setCurrentPage] = useState(1);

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
      if (selectedDivision !== "all") {
        const divisionMatch =
          p.division === selectedDivision ||
          p.category?.name === selectedDivision ||
          p.category?.slug === selectedDivision;
        if (!divisionMatch) return false;
      }

      if (selectedCategory !== "all") {
        if (p.cardBadgeText !== selectedCategory) return false;
      }

      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        const inName =
          p.commodityName.toLowerCase().includes(q) ||
          (p.mainTitle || "").toLowerCase().includes(q) ||
          (p.serviceTitle || "").toLowerCase().includes(q);
        const inDesc =
          p.description.toLowerCase().includes(q) ||
          (p.shortDescription || "").toLowerCase().includes(q);
        const inBadge = (p.cardBadgeText || "").toLowerCase().includes(q);
        const inDivision = (p.division || "").toLowerCase().includes(q);
        if (!inName && !inDesc && !inBadge && !inDivision) return false;
      }

      return true;
    });
  }, [products, selectedDivision, selectedCategory, searchQuery]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  const activePage = Math.min(currentPage, totalPages);
  const paginatedProducts = useMemo(() => {
    const start = (activePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, activePage]);

  const isFiltered =
    searchQuery.trim() !== "" ||
    selectedDivision !== "all" ||
    selectedCategory !== "all";

  // Match active category metadata when filtering by division
  const activeDivisionMeta = useMemo(() => {
    if (selectedDivision === "all") return null;
    return (
      categories.find(
        (c) => c.name === selectedDivision || c.slug === selectedDivision
      ) || null
    );
  }, [categories, selectedDivision]);

  // Other divisions to offer as cross-navigation when viewing a sparse/filtered slice
  const otherDivisions = useMemo(() => {
    return categories.filter(
      (c) => c.name !== selectedDivision && c.slug !== selectedDivision
    );
  }, [categories, selectedDivision]);

  const updateUrlParams = (division: string, category: string) => {
    const params = new URLSearchParams();
    if (division !== "all") params.set("division", division);
    if (category !== "all") params.set("category", category);
    const qs = params.toString();
    router.push(qs ? `/products-services?${qs}` : "/products-services", {
      scroll: false,
    });
  };

  const handleDivisionSelect = (division: string) => {
    setCurrentPage(1);
    updateUrlParams(division, selectedCategory);
  };

  const handleCategorySelect = (category: string) => {
    setCurrentPage(1);
    updateUrlParams(selectedDivision, category);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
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
      <div className="bg-white rounded-2xl border border-[#E8EFE8] shadow-[0_2px_12px_rgba(0,0,0,0.04)] p-3 sm:p-4 mb-6 sm:mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 items-center">
          {/* Search Input */}
          <div className="sm:col-span-2 lg:col-span-4 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search products or services..."
              className="w-full h-11 pl-10 pr-9 bg-[#F9FCF8] rounded-xl border border-[#E8EFE8] text-[13.5px] text-gray-800 placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#064E32] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                aria-label="Clear search text"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* All Divisions Filter */}
          <div className="sm:col-span-1 lg:col-span-3 relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#064E32]">
              <Layers className="w-4 h-4" />
            </div>
            <select
              value={selectedDivision}
              onChange={(e) => handleDivisionSelect(e.target.value)}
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

          {/* All Categories / Badges Filter */}
          <div className="sm:col-span-1 lg:col-span-3 relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#064E32]">
              <Tag className="w-4 h-4" />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => handleCategorySelect(e.target.value)}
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

          {/* Reset Filters Button */}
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

      {/* 2B. ACTIVE DIVISION / FILTER OVERVIEW STRIP */}
      {isFiltered && filteredProducts.length > 0 && (
        <div className="bg-gradient-to-r from-[#F4F9F2] via-white to-[#F4F9F2] rounded-2xl border border-[#D9E8D7] px-5 py-4 sm:px-6 sm:py-5 mb-7 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#064E32] bg-[#EAF5DC] px-2.5 py-0.5 rounded-full">
                <MapPin className="w-3 h-3" />
                <span>
                  {activeDivisionMeta?.name ||
                    (selectedDivision !== "all"
                      ? selectedDivision
                      : selectedCategory !== "all"
                      ? selectedCategory
                      : "Filtered Portfolio")}
                </span>
              </span>
              <span className="text-xs font-semibold text-[#0369A1]">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "Active Operation" : "Active Operations"}
              </span>
            </div>
            <p className="text-xs sm:text-[13.5px] text-gray-600 max-w-3xl leading-relaxed">
              {activeDivisionMeta?.description ||
                `Showing tailored agro operations matching your active filter selection across Merchants Agro Valley.`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetFilters}
            className="self-start sm:self-center shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#EAF5DC] text-[#064E32] border border-[#D4E3D1] text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>View All {products.length} Divisions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 3. ADAPTIVE PRODUCT CARDS GRID */}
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
      ) : paginatedProducts.length === 1 && filteredProducts.length === 1 ? (
        /* Case A: 1 Product -> Full-Width Horizontal Spotlight Card */
        <FeaturedSingleProductCard product={paginatedProducts[0]} />
      ) : paginatedProducts.length === 2 && filteredProducts.length === 2 ? (
        /* Case B: 2 Products -> Balanced Wide 2-Column Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {paginatedProducts.map((product) => (
            <ProductGridCard key={product.id} product={product} variant="wide" />
          ))}
        </div>
      ) : (
        /* Case C: 3+ Products -> Classic 3-Column Portfolio Grid */
        <div className="flex flex-wrap justify-center gap-6 sm:gap-7">
          {paginatedProducts.map((product) => (
            <ProductGridCard key={product.id} product={product} variant="standard" />
          ))}
        </div>
      )}

      {/* 4. PAGINATION CONTROLS */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-10 sm:mt-12">
          <button
            type="button"
            disabled={activePage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-1 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          {Array.from({ length: totalPages }).map((_, i) => {
            const pageNum = i + 1;
            const isActive = pageNum === activePage;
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

          <button
            type="button"
            disabled={activePage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="flex items-center gap-1 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 5. EXPLORE OTHER REGIONAL DIVISIONS (eliminates sparse bottom whitespace on filtered views) */}
      {isFiltered && otherDivisions.length > 0 && (
        <section className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t border-[#E8EFE8]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#064E32] mb-1">
                <Compass className="w-3.5 h-3.5" />
                <span>Integrated Ecosystem</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#003F29]">
                Explore Other Regional Divisions
              </h2>
            </div>

            <button
              type="button"
              onClick={handleResetFilters}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#064E32] hover:text-[#013D26] transition-colors cursor-pointer"
            >
              <span>Browse Full Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {otherDivisions.map((div) => (
              <button
                key={div.id}
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                  router.push(
                    `/products-services?division=${encodeURIComponent(div.name)}`,
                    { scroll: false }
                  );
                  if (typeof window !== "undefined") {
                    window.scrollTo({ top: 320, behavior: "smooth" });
                  }
                }}
                className="text-left group bg-white hover:bg-[#F9FCF8] rounded-2xl border border-[#E8EFE8] hover:border-[#064E32]/35 p-5 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#064E32] bg-[#EAF5DC] px-2.5 py-0.5 rounded-full">
                      {div.productsCount}{" "}
                      {div.productsCount === 1 ? "Operation" : "Operations"}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#064E32] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="font-bold text-[#003F29] group-hover:text-[#064E32] text-[15.5px] leading-snug">
                    {div.name}
                  </h3>
                  {div.description && (
                    <p className="text-xs text-gray-600 line-clamp-2 mt-1.5 leading-relaxed">
                      {div.description}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
