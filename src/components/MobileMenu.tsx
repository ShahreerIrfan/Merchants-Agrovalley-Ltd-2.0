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
  Package: Package,
  Leaf: Leaf,
  HeartHandshake: HeartHandshake,
  ShieldCheck: ShieldCheck,
  Heart: Heart,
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

      {/* Slide-out Drawer with Eye-Catching Golden-Lime Gradient */}
      <div className="relative ml-auto w-full max-w-[320px] sm:max-w-sm bg-gradient-to-b from-[#FDF0BE] via-[#F3F2BA] to-[#D8F0B0] border-l-2 border-[#D4A72C] h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header with Clean, Balanced Mobile Logo */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4 border-b border-[#D4A72C]/40 bg-[#FDF0BE]/80">
          <Link href="/" onClick={onClose} className="block">
            <Image
              src="/logo/logo.png"
              alt="Merchants Agro Valley Logo"
              width={150}
              height={60}
              className="h-[38px] sm:h-[44px] w-auto object-contain"
              priority
            />
          </Link>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 -mr-1 text-[#003F29] hover:bg-[#003F29]/10 rounded-full transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#003F29]"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Navigation Items with Glass Pill styling on all items */}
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
                        ? "bg-[#003F29] text-white font-semibold shadow-sm border border-[#003F29]"
                        : "bg-white/45 backdrop-blur-xs border border-[#064E32]/18 text-[#064E32] hover:bg-white/75 font-semibold shadow-2xs"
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
                            ? "bg-white/20 text-white"
                            : "bg-[#064E32]/10 text-[#064E32]"
                        }`}
                      >
                        <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <span className="flex-1">{item.name}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setProductsExpanded(!productsExpanded)}
                      className="p-1 text-white/80 hover:text-white"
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
                          className="flex items-center justify-between p-2 rounded-lg bg-white/35 hover:bg-white/60 border border-[#064E32]/10 text-[#064E32] text-[13px] font-medium transition-all"
                        >
                          <div className="flex items-center gap-2 truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#8CCF24] shrink-0" />
                            <span className="truncate">{cat.name}</span>
                          </div>
                          {cat.productsCount !== undefined && (
                            <span className="text-[10px] font-semibold bg-[#EAF5DC] text-[#064E32] px-1.5 py-0.5 rounded shrink-0">
                              {cat.productsCount}
                            </span>
                          )}
                        </Link>
                      ))}

                      {/* View Full Portfolio Overview in Mobile Menu */}
                      <Link
                        href="/products-services"
                        onClick={onClose}
                        className="flex items-center justify-between p-2 mt-1 rounded-lg bg-[#003F29] text-white text-[12.5px] font-semibold hover:bg-[#064E32] transition-all"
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
                    ? "bg-[#003F29] text-white font-semibold shadow-sm border border-[#003F29]"
                    : "bg-white/45 backdrop-blur-xs border border-[#064E32]/18 text-[#064E32] hover:bg-white/75 font-semibold shadow-2xs"
                }`}
              >
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#064E32]/10 text-[#064E32]"
                  }`}
                >
                  <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <span className="flex-1">{item.name}</span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-[#D4A72C]" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Drawer Footer CTA */}
        <div className="p-5 sm:p-6 border-t border-[#D4A72C]/40 bg-[#FDF0BE]/80">
          <Link
            href="/login"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 py-2.5 sm:py-3 px-5 rounded-full bg-[#003F29] hover:bg-[#064E32] text-white font-semibold text-[13.5px] sm:text-[14px] border-2 border-[#D4A72C] shadow-[0_3px_12px_rgba(0,63,41,0.25)] transition-all duration-200"
          >
            <User className="w-4 h-4 text-[#F3C34D]" />
            <span>Sign In / Register</span>
          </Link>
          <p className="text-center text-[11px] sm:text-xs text-[#064E32]/80 mt-2.5 font-bold">
            Merchants Agro Valley Ltd
          </p>
        </div>
      </div>
    </div>
  );
}
