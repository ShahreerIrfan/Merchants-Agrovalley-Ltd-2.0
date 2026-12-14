"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X,
  Mail,
  User,
  Home,
  Users,
  Briefcase,
  Package,
  Globe,
  Leaf,
  HeartHandshake,
  ShieldCheck,
  Heart,
  ChevronDown,
  Layers,
} from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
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

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  categories?: NavCategoryItem[];
}

export default function MobileMenu({
  isOpen,
  onClose,
  categories = FALLBACK_NAV_CATEGORIES,
}: MobileMenuProps) {
  const pathname = usePathname();
  const [productsExpanded, setProductsExpanded] = useState(true);

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out Drawer with Matching Dark Forest Green & Gold Theme */}
      <div className="relative ml-auto w-full max-w-[320px] sm:max-w-sm bg-gradient-to-b from-[#012611] via-[#043D1F] to-[#012611] border-l-2 border-[#D4A72C] h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header with Clean Logo */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4 border-b border-[#D4A72C]/40 bg-[#012611]/90">
          <Link href="/" onClick={onClose} className="block">
            <Image
              src="/logo/logo.png"
              alt="Merchants Agro Valley LTD Logo"
              width={150}
              height={60}
              className="h-[36px] sm:h-[40px] w-auto object-contain"
              priority
            />
          </Link>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 -mr-1 text-[#F5BA24] hover:bg-white/10 rounded-full transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#D4A72C]"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-2">
          {NAV_ITEMS.map((item) => {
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
                <div key={item.name} className="space-y-1">
                  <div
                    className={`flex items-center justify-between py-2.5 sm:py-3 px-3.5 sm:px-4 rounded-xl text-[14px] sm:text-[14.5px] transition-all cursor-pointer ${
                      isActive || productsExpanded
                        ? "bg-gradient-to-r from-[#FDE68A] via-[#FBBF24] to-[#F59E0B] text-[#063B1E] font-bold shadow-[0_2px_8px_rgba(245,158,11,0.35)] border border-[#F59E0B]/60"
                        : "bg-black/25 hover:bg-black/40 backdrop-blur-xs border border-white/20 text-white font-medium shadow-2xs"
                    }`}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex items-center gap-3 flex-1"
                    >
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive || productsExpanded
                            ? "bg-[#063B1E]/15 text-[#063B1E]"
                            : "bg-white/10 text-white"
                        }`}
                      >
                        <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <span className="flex-1">{item.name}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setProductsExpanded(!productsExpanded)}
                      className={`p-1 ${isActive || productsExpanded ? "text-[#063B1E]" : "text-white/80 hover:text-white"}`}
                      aria-label="Toggle divisions submenu"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          productsExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {/* Submenu for categories */}
                  {productsExpanded && (
                    <div className="pl-3 pr-1 py-1 space-y-1">
                      {categories.map((cat, idx) => (
                        <Link
                          key={cat.id || idx}
                          href={`/products-services?division=${encodeURIComponent(cat.name)}`}
                          onClick={onClose}
                          className="flex items-center justify-between p-2 rounded-lg bg-[#022813]/80 hover:bg-[#064E24] border border-[#D4A72C]/20 text-white text-[13px] font-medium transition-all"
                        >
                          <div className="flex items-center gap-2 truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F5BA24] shrink-0" />
                            <span className="truncate">{cat.name}</span>
                          </div>
                          {cat.productsCount !== undefined && (
                            <span className="text-[10px] font-semibold bg-[#03361A] text-[#F5BA24] px-1.5 py-0.5 rounded border border-[#0A4D26] shrink-0">
                              {cat.productsCount}
                            </span>
                          )}
                        </Link>
                      ))}

                      {/* View Full Portfolio Overview in Mobile Menu */}
                      <Link
                        href="/products-services"
                        onClick={onClose}
                        className="flex items-center justify-between p-2 mt-1 rounded-lg bg-[#F5BA24] text-[#063B1E] text-[12.5px] font-bold hover:bg-[#FDE68A] transition-all"
                      >
                        <span>View Full Portfolio Overview</span>
                        <span>→</span>
                      </Link>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 py-2.5 sm:py-3 px-3.5 sm:px-4 rounded-xl text-[14px] sm:text-[14.5px] transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#FDE68A] via-[#FBBF24] to-[#F59E0B] text-[#063B1E] font-bold shadow-[0_2px_8px_rgba(245,158,11,0.35)] border border-[#F59E0B]/60"
                    : "bg-black/25 hover:bg-black/40 backdrop-blur-xs border border-white/20 text-white font-medium shadow-2xs"
                }`}
              >
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive
                      ? "bg-[#063B1E]/15 text-[#063B1E]"
                      : "bg-white/10 text-white"
                  }`}
                >
                  <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <span className="flex-1">{item.name}</span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-[#063B1E]" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Drawer Footer CTA */}
        <div className="p-5 sm:p-6 border-t border-[#D4A72C]/40 bg-[#012611]/90">
          <Link
            href="/login"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 py-2.5 sm:py-3 px-5 rounded-full bg-[#022813] hover:bg-[#063B1E] text-white font-semibold text-[13.5px] sm:text-[14px] border-2 border-[#D4A72C] shadow-[0_3px_12px_rgba(0,0,0,0.3)] transition-all duration-200"
          >
            <User className="w-4 h-4 text-[#F5BA24]" />
            <span>Sign In</span>
          </Link>
          <p className="text-center text-[11px] sm:text-xs text-white/70 mt-2.5 font-bold tracking-wide">
            <strong className="font-bold">Merchants Agro Valley LTD</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
