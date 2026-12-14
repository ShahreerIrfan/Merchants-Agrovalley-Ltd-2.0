"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, Bell, ChevronDown, LogOut, ShieldCheck, User, Mail, ExternalLink } from "lucide-react";

interface AdminHeaderProps {
  onToggleSidebar: () => void;
  adminEmail: string;
}

export default function AdminHeader({ onToggleSidebar, adminEmail }: AdminHeaderProps) {
  const router = useRouter();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/admin/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", {
        method: "POST",
      });
    } catch {
      // Ignore network failure and redirect anyway
    } finally {
      window.location.href = "/admin/login";
    }
  };

  const displayName = adminEmail ? adminEmail.split("@")[0] : "Admin";
  const formattedName = displayName.charAt(0).toUpperCase() + displayName.slice(1);

  return (
    <header className="sticky top-0 z-30 h-[72px] bg-white border-b border-gray-200/80 px-4 sm:px-8 flex items-center justify-between shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
      {/* Left side: Hamburger Toggle & Title */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-gray-600 hover:text-[#013D26] hover:bg-gray-100 rounded-xl transition-all cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <Link href="/admin/dashboard" className="text-[18px] sm:text-[20px] font-bold text-[#013D26] tracking-tight hover:opacity-90">
          <strong className="font-bold">Merchants Agro Valley LTD</strong> Admin
        </Link>
      </div>

      {/* Right side: Search, Notifications, Profile */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* Search Input (Desktop) */}
        <form onSubmit={handleSearchSubmit} className="relative hidden md:block w-[240px] lg:w-[280px]">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products or services..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-[13.5px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all"
          />
        </form>

        {/* Visit Website Icon */}
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 text-gray-600 hover:text-[#013D26] hover:bg-gray-100 rounded-full transition-all cursor-pointer"
          title="Visit Website"
          aria-label="Visit Website"
        >
          <ExternalLink className="w-5 h-5" />
        </Link>

        {/* Notifications Icon with Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="p-2.5 text-gray-600 hover:text-[#013D26] hover:bg-gray-100 rounded-full transition-all relative cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.12)] border border-gray-100 py-3 z-50 animate-fadeIn">
              <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                  Live Notifications
                </span>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  2 New
                </span>
              </div>
              <div className="divide-y divide-gray-50 max-h-60 overflow-y-auto custom-scrollbar">
                <Link
                  href="/admin/inquiries"
                  onClick={() => setNotificationsOpen(false)}
                  className="p-3 hover:bg-gray-50 flex items-start gap-3 transition-colors block"
                >
                  <div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Wholesale Halal Beef Export to UAE</p>
                    <p className="text-[11px] text-gray-500 line-clamp-1">From Tariq Al-Mansoor (Gulf Agri Trade LLC)</p>
                    <span className="text-[10px] text-gray-400 mt-1 block">Trade Inquiry</span>
                  </div>
                </Link>
                <Link
                  href="/admin/inquiries"
                  onClick={() => setNotificationsOpen(false)}
                  className="p-3 hover:bg-gray-50 flex items-start gap-3 transition-colors block"
                >
                  <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Non-GMO Feed Milling & Soybean Supply</p>
                    <p className="text-[11px] text-gray-500 line-clamp-1">From David Miller (Euro Agro Import)</p>
                    <span className="text-[10px] text-gray-400 mt-1 block">Trade Inquiry</span>
                  </div>
                </Link>
              </div>
              <div className="p-2 border-t border-gray-100 text-center">
                <Link
                  href="/admin/inquiries"
                  onClick={() => setNotificationsOpen(false)}
                  className="text-xs font-bold text-[#013D26] hover:underline"
                >
                  View All Inquiries &rarr;
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Profile Pill Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            className="flex items-center gap-2.5 p-1.5 sm:px-3 sm:py-2 rounded-full hover:bg-gray-100 transition-all cursor-pointer border border-transparent hover:border-gray-200"
          >
            {/* Avatar Circle */}
            <div className="w-9 h-9 rounded-full bg-[#013D26] text-white flex items-center justify-center font-bold text-[14px] shrink-0 shadow-sm">
              <User className="w-5 h-5 text-white" />
            </div>

            {/* Profile info */}
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-[13.5px] font-bold text-gray-900 leading-tight">
                {formattedName}
              </span>
              <span className="text-[11px] text-gray-500 leading-tight">
                Administrator
              </span>
            </div>

            <ChevronDown className="w-4 h-4 text-gray-500 hidden sm:block" />
          </button>

          {/* Profile Dropdown Menu */}
          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.12)] border border-gray-100 py-2.5 z-50 animate-fadeIn">
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="text-[13.5px] font-bold text-gray-900">{formattedName}</p>
                <p className="text-[12px] text-gray-500 truncate" title={adminEmail}>
                  {adminEmail}
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Authenticated Session
                </div>
              </div>

              <div className="p-1.5">
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-left rounded-xl text-[13.5px] text-red-600 hover:bg-red-50 transition-colors font-medium cursor-pointer disabled:opacity-50"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{isLoggingOut ? "Logging out..." : "Log Out"}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
