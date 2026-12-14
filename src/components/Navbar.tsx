"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  Briefcase,
  Package,
  Globe,
  Leaf,
  HeartHandshake,
  ShieldCheck,
  Heart,
  Mail,
  Menu,
  User,
  LogOut,
  ChevronDown,
  ArrowRight,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS } from "@/data/navigation";
import MobileMenu from "./MobileMenu";
import MagneticButton from "./animations/MagneticButton";
import {
  NavCategoryItem,
  FALLBACK_NAV_CATEGORIES,
} from "@/lib/navCategories";

const NAV_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Home: Home,
  Users: Users,
  Briefcase: Briefcase,
  Globe: Globe,
  Package: Globe,
  Leaf: Leaf,
  Heart: Heart,
  HeartHandshake: Heart,
  ShieldCheck: ShieldCheck,
};

// Safe storage helpers for navigation direction tracking
const STORAGE_KEY = "mav_nav_last_index";

function getStoredIndex(): number {
  if (typeof window === "undefined") return -1;
  try {
    const val = sessionStorage.getItem(STORAGE_KEY);
    return val !== null ? parseInt(val, 10) : -1;
  } catch {
    return -1;
  }
}

function setStoredIndex(idx: number) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY, String(idx));
  } catch {
    // ignore
  }
}

interface NavbarProps {
  categories?: NavCategoryItem[];
}

export default function Navbar({
  categories = FALLBACK_NAV_CATEGORIES,
}: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dynamic categories state for Products & Services submenu
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnterProducts = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setProductsDropdownOpen(true);
  };

  const handleMouseLeaveProducts = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setProductsDropdownOpen(false);
    }, 180);
  };

  // Determine current active item index
  const currentIndex = NAV_ITEMS.findIndex((item) =>
    item.href === "/"
      ? pathname === "/"
      : item.href.startsWith("/#")
      ? false
      : item.href.startsWith("/")
      ? pathname === item.href || pathname.startsWith(item.href + "/")
      : false
  );

  // Track previous navigation index to determine horizontal direction (left vs right)
  const [prevIndex, setPrevIndex] = useState<number>(-1);
  const [isClient, setIsClient] = useState(false);
  const [sessionUser, setSessionUser] = useState<{
    email: string;
    role: string;
  } | null>(null);

  useEffect(() => {
    setIsClient(true);
    const stored = getStoredIndex();
    setPrevIndex(stored);

    fetch("/api/admin/auth/session", {
      credentials: "include",
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.authenticated && data?.user) {
          setSessionUser(data.user);
        }
      })
      .catch(() => {
        // Ignore unauthenticated/network errors
      });

    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update stored index whenever currentIndex updates
  useEffect(() => {
    if (currentIndex !== -1 && isClient) {
      setStoredIndex(currentIndex);
    }
  }, [currentIndex, isClient]);

  // Determine horizontal slide animation parameters
  // delta < 0: moving from left to right (e.g. index 0 -> 2) -> came from left (-65px)
  // delta > 0: moving from right to left (e.g. index 3 -> 1) -> came from right (+65px)
  const hasDirection = isClient && prevIndex !== -1 && prevIndex !== currentIndex && currentIndex !== -1;
  const delta = hasDirection ? prevIndex - currentIndex : 0;
  const slideStartX = delta < 0 ? -75 : delta > 0 ? 75 : 0;

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-gradient-to-r from-[#D9BC3D] via-[#619122] via-[#1F661F] via-[#619122] to-[#D9BC3D] border-b-2 border-[#D4A72C] transition-all duration-300 ${
        scrolled
          ? "shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md"
          : "shadow-[0_4px_20px_rgba(0,0,0,0.25)]"
      }`}
      style={{
        backgroundImage: "url('/assets/navbar/navbar-header-bg.svg?v=symmetrical')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#023317",
      }}
    >
      {/* ========================================================= */}
      {/* REAL ORGANIC FOLIAGE (EXACT MATCH TO REFERENCE DESIGN)   */}
      {/* ========================================================= */}

      {/* 1. Left Foliage (Real Tea/Agro Leaves with dew drops) */}
      <div
        className="hidden md:block absolute left-0 top-0 bottom-0 w-[70px] lg:w-[95px] xl:w-[115px] pointer-events-none select-none z-0 overflow-hidden opacity-100"
        aria-hidden="true"
      >
        <Image
          src="/assets/navbar/navbar-left-leaves.png"
          alt=""
          fill
          sizes="(max-width: 1200px) 95px, 115px"
          className="object-contain object-left pointer-events-none"
          priority
        />
      </div>

      {/* 2. Right Foliage (Leaves arching over golden sunlight glow) */}
      <div
        className="hidden md:block absolute right-0 top-0 w-[60px] lg:w-[85px] xl:w-[105px] h-full pointer-events-none select-none z-0 overflow-hidden opacity-100"
        aria-hidden="true"
      >
        <Image
          src="/assets/navbar/navbar-right-leaves.png"
          alt=""
          fill
          sizes="(max-width: 1200px) 85px, 105px"
          className="object-contain object-right-top pointer-events-none"
          priority
        />
      </div>

      {/* ========================================================= */}
      {/* MAIN NAVBAR CONTAINER (PRECISE DESKTOP & MOBILE HEIGHTS)  */}
      {/* ========================================================= */}
      <div className="relative z-10 w-full max-w-[1780px] mx-auto px-3.5 sm:px-6 lg:px-6 xl:px-8 h-[60px] sm:h-[66px] lg:h-[72px] xl:h-[74px] flex items-center justify-between">
        
        {/* LEFT — LOGO AREA */}
        <div className="flex items-center shrink-0">
          <Link
            href="/"
            onClick={() => {
              if (currentIndex !== -1) setStoredIndex(currentIndex);
            }}
            className="relative block group focus:outline-hidden focus:ring-2 focus:ring-[#D4A72C] rounded-lg"
            aria-label="Merchants Agro Valley LTD Home"
          >
            <Image
              src="/logo/logo.png"
              alt="Merchants Agro Valley LTD Logo"
              width={180}
              height={70}
              priority
              className="h-[38px] xs:h-[42px] sm:h-[48px] lg:h-[54px] xl:h-[58px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Vertical Gold Separator */}
          <div
            className="hidden xl:block h-6 w-[1.5px] bg-[#D4A72C] ml-3.5 xl:ml-5 mr-1.5 xl:mr-2.5 shrink-0"
            aria-hidden="true"
          />
        </div>

        {/* CENTER — NAVIGATION LINKS WITH PURE HORIZONTAL DIRECTIONAL SLIDE */}
        <nav
          className="hidden lg:flex items-center justify-center space-x-1 xl:space-x-1.5 2xl:space-x-2"
          aria-label="Main Navigation"
        >
          {NAV_ITEMS.map((item, index) => {
            const IconComponent = NAV_ICONS[item.iconName] || Home;
            const isProducts = item.name === "Products & Services";
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href.startsWith("/#")
                ? false
                : item.href.startsWith("/")
                ? pathname === item.href || pathname.startsWith(item.href + "/")
                : false;

            if (isProducts) {
              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={handleMouseEnterProducts}
                  onMouseLeave={handleMouseLeaveProducts}
                >
                  <Link
                    href={item.href}
                    onClick={() => {
                      if (currentIndex !== -1) setStoredIndex(currentIndex);
                      setProductsDropdownOpen(false);
                    }}
                    className={`relative flex items-center gap-1.5 py-1.5 xl:py-2 px-2.5 xl:px-3 2xl:px-3.5 rounded-full text-[12.5px] xl:text-[13px] 2xl:text-[13.5px] whitespace-nowrap transition-all duration-200 focus:outline-hidden focus:ring-2 focus:ring-[#D4A72C] select-none ${
                      isActive || productsDropdownOpen
                        ? "text-[#063B1E] font-bold shadow-[0_2px_8px_rgba(247,186,36,0.35)]"
                        : "bg-black/20 hover:bg-black/35 backdrop-blur-xs border border-white/25 hover:border-white/45 text-white font-medium hover:text-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
                    }`}
                  >
                    {/* Horizontal-Only Directional Sliding Active Pill */}
                    {(isActive || productsDropdownOpen) && (
                      <motion.div
                        initial={
                          hasDirection
                            ? {
                                x: slideStartX,
                                opacity: 0.35,
                              }
                            : false
                        }
                        animate={{
                          x: 0,
                          opacity: 1,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 190,
                          damping: 24,
                          mass: 0.8,
                        }}
                        style={{ y: 0 }}
                        className="absolute inset-0 bg-gradient-to-b from-[#FDE68A] via-[#FBBF24] to-[#F59E0B] rounded-full border border-[#F59E0B]/60 shadow-[0_2px_10px_rgba(245,158,11,0.4)] -z-0 pointer-events-none"
                      />
                    )}

                    <span className="relative z-10 flex items-center gap-1.5">
                      <IconComponent
                        className={`w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0 transition-colors duration-200 ${
                          isActive || productsDropdownOpen ? "text-[#063B1E]" : "text-white"
                        }`}
                      />
                      <span className={isActive || productsDropdownOpen ? "text-[#063B1E] font-bold" : "text-white font-medium"}>
                        {item.name}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                          productsDropdownOpen ? "rotate-180" : ""
                        } ${
                          isActive || productsDropdownOpen ? "text-[#063B1E]" : "text-white"
                        }`}
                      />
                    </span>
                  </Link>

                  {/* Dropdown Menu for Categories */}
                  <AnimatePresence>
                    {productsDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[380px] xl:w-[420px] bg-[#022813]/95 backdrop-blur-xl rounded-2xl border-2 border-[#D4A72C]/40 shadow-[0_16px_40px_rgba(0,0,0,0.5)] p-3 z-50 overflow-hidden"
                      >
                        {/* Header Badge */}
                        <div className="flex items-center justify-between px-3 py-2 border-b border-[#0A4D26] mb-2 bg-[#03361A] rounded-xl">
                          <div className="flex items-center gap-2">
                            <Layers className="w-4 h-4 text-[#F5BA24]" />
                            <span className="text-[11.5px] font-bold tracking-[1px] uppercase text-[#F5BA24]">
                              Agro-Industrial Divisions
                            </span>
                          </div>
                          <span className="text-[11px] font-semibold bg-[#064E24] text-[#F5BA24] px-2 py-0.5 rounded-full border border-[#D4A72C]/40">
                            {categories.length} Categories
                          </span>
                        </div>

                        {/* Category Items List */}
                        <div className="space-y-1 max-h-[360px] overflow-y-auto custom-scrollbar">
                          {categories.map((cat, idx) => (
                            <Link
                              key={cat.id || idx}
                              href={`/products-services?division=${encodeURIComponent(cat.name)}`}
                              onClick={() => setProductsDropdownOpen(false)}
                              className="group flex items-start justify-between gap-3 p-2.5 rounded-xl transition-all duration-200 hover:bg-[#064E24] hover:border-[#D4A72C]/40 border border-transparent"
                            >
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="w-2 h-2 rounded-full bg-[#F5BA24] group-hover:scale-125 transition-transform shrink-0" />
                                  <span className="text-[13px] xl:text-[13.5px] font-bold text-white group-hover:text-[#F5BA24] truncate">
                                    {cat.name}
                                  </span>
                                </div>
                                {cat.description && (
                                  <p className="text-[11.5px] text-gray-300 line-clamp-1 mt-0.5 pl-4 group-hover:text-gray-100">
                                    {cat.description}
                                  </p>
                                )}
                              </div>
                              {cat.productsCount !== undefined && (
                                <span className="text-[10.5px] font-semibold text-gray-300 group-hover:text-white bg-[#03361A] group-hover:bg-[#064E24] px-2 py-0.5 rounded-md border border-[#0A4D26] shrink-0">
                                  {cat.productsCount} {cat.productsCount === 1 ? "Product" : "Products"}
                                </span>
                              )}
                            </Link>
                          ))}
                        </div>

                        {/* Bottom Footer: Overview link */}
                        <div className="mt-2 pt-2 border-t border-[#0A4D26]">
                          <Link
                            href="/products-services"
                            onClick={() => setProductsDropdownOpen(false)}
                            className="flex items-center justify-between px-3 py-2 rounded-xl text-[12px] font-bold text-[#F5BA24] hover:bg-[#F5BA24] hover:text-[#063B1E] transition-all group"
                          >
                            <span>View Full Agro Portfolio Overview</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => {
                  if (currentIndex !== -1) {
                    setStoredIndex(currentIndex);
                  }
                }}
                className={`relative flex items-center gap-1.5 py-1.5 xl:py-2 px-2.5 xl:px-3 2xl:px-3.5 rounded-full text-[12.5px] xl:text-[13px] 2xl:text-[13.5px] whitespace-nowrap transition-all duration-200 focus:outline-hidden focus:ring-2 focus:ring-[#D4A72C] select-none ${
                  isActive
                    ? "text-[#063B1E] font-bold shadow-[0_2px_8px_rgba(247,186,36,0.35)]"
                    : "bg-black/20 hover:bg-black/35 backdrop-blur-xs border border-white/25 hover:border-white/45 text-white font-medium hover:text-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
                }`}
              >
                {/* Horizontal-Only Directional Sliding Active Pill */}
                {isActive && (
                  <motion.div
                    initial={
                      hasDirection
                        ? {
                            x: slideStartX,
                            opacity: 0.35,
                          }
                        : false
                    }
                    animate={{
                      x: 0,
                      opacity: 1,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 190,
                      damping: 24,
                      mass: 0.8,
                    }}
                    style={{ y: 0 }}
                    className="absolute inset-0 bg-gradient-to-b from-[#FDE68A] via-[#FBBF24] to-[#F59E0B] rounded-full border border-[#F59E0B]/60 shadow-[0_2px_10px_rgba(245,158,11,0.4)] -z-0 pointer-events-none"
                  />
                )}

                <span className="relative z-10 flex items-center gap-1.5">
                  <IconComponent
                    className={`w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0 transition-colors duration-200 ${
                      isActive ? "text-[#063B1E]" : "text-white"
                    }`}
                  />
                  <span className={isActive ? "text-[#063B1E] font-bold" : "text-white font-medium"}>
                    {item.name}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>

        {/* RIGHT — CTA BUTTON & MOBILE HAMBURGER */}
        <div className="flex items-center shrink-0 space-x-2 sm:space-x-3">
          {/* Vertical Gold Separator before Sign In */}
          <div
            className="hidden lg:block h-6 w-[1.5px] bg-[#D4A72C] mr-1 shrink-0"
            aria-hidden="true"
          />

          {/* Sign In CTA Button OR Logged-in User Dashboard Badge */}
          {sessionUser ? (
            <div className="flex items-center gap-2">
              <Link
                href={sessionUser.role === "ADMIN" ? "/admin/dashboard" : "/dashboard"}
                className="inline-flex items-center gap-2.5 bg-[#022813]/70 hover:bg-[#063B1E] pl-1.5 pr-3.5 py-1 rounded-full border border-[#D4A72C]/80 shadow-[0_2px_10px_rgba(0,0,0,0.2)] transition-all duration-200 group focus:outline-hidden focus:ring-2 focus:ring-[#D4A72C]"
                title="Open Dashboard"
              >
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#013D26] border border-[#D4A72C] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                  <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F5BA24]" />
                </span>
                <span className="flex flex-col text-left">
                  <span className="text-[10px] text-[#D8EADB] leading-none font-medium">
                    Welcome
                  </span>
                  <span className="text-[12px] sm:text-[12.5px] font-bold text-white leading-tight capitalize max-w-[90px] truncate">
                    {sessionUser.role === "ADMIN"
                      ? "Admin"
                      : sessionUser.email.split("@")[0]}
                  </span>
                </span>
              </Link>

              <button
                type="button"
                onClick={async () => {
                  try {
                    await fetch("/api/admin/auth/logout", {
                      method: "POST",
                      credentials: "include",
                    });
                  } finally {
                    setSessionUser(null);
                    window.location.reload();
                  }
                }}
                title="Sign Out"
                aria-label="Sign Out"
                className="p-2 rounded-full bg-[#022813]/60 hover:bg-[#063B1E] text-[#F5BA24] border border-[#D4A72C]/60 transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <MagneticButton>
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#022813]/60 hover:bg-[#063B1E] text-white font-semibold text-[12.5px] xl:text-[13px] px-3.5 sm:px-4 xl:px-4.5 py-1.5 sm:py-2 rounded-full border-2 border-[#D4A72C] shadow-[0_2px_10px_rgba(0,0,0,0.25)] hover:shadow-[0_4px_16px_rgba(212,167,44,0.4)] hover:scale-[1.02] transition-all duration-300 group focus:outline-hidden focus:ring-2 focus:ring-[#D4A72C]"
              >
                <User className="w-3.5 h-3.5 text-[#F5BA24] transition-transform duration-300 group-hover:scale-110 shrink-0" />
                <span>Sign In</span>
              </Link>
            </MagneticButton>
          )}

          {/* Mobile / Tablet Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-[#F5BA24] bg-[#022813]/70 hover:bg-[#063B1E] border border-[#D4A72C]/50 rounded-lg transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#D4A72C] min-w-[38px] min-h-[38px] flex items-center justify-center cursor-pointer shadow-xs"
            aria-label="Open mobile navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        categories={categories}
      />
    </header>
  );
}
