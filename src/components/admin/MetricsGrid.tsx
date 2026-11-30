"use client";

import React from "react";
import Link from "next/link";
import { Package, Layers, Users, Mail } from "lucide-react";

interface MetricsGridProps {
  onCardClick?: (title: string) => void;
  productsCount?: number;
  managementCount?: number;
  categoryCount?: number;
  inquiriesCount?: number;
  unreadInquiriesCount?: number;
}

export default function MetricsGrid({
  onCardClick,
  productsCount,
  managementCount,
  categoryCount,
  inquiriesCount,
  unreadInquiriesCount,
}: MetricsGridProps) {
  const metrics = [
    {
      id: "products",
      title: "Products & Services",
      count: productsCount !== undefined ? String(productsCount) : "0",
      icon: Package,
      badge: null,
      href: "/admin/products",
    },
    {
      id: "categories",
      title: "Categories",
      count: categoryCount !== undefined ? String(categoryCount) : "0",
      icon: Layers,
      badge: null,
      href: "/admin/products-services/categories",
    },
    {
      id: "members",
      title: "Management Members",
      count: managementCount !== undefined ? String(managementCount) : "0",
      icon: Users,
      badge: null,
      href: "/admin/management",
    },
    {
      id: "inquiries",
      title: "Customer & Trade Inquiries",
      count: inquiriesCount !== undefined ? String(inquiriesCount) : "0",
      icon: Mail,
      badge: unreadInquiriesCount && unreadInquiriesCount > 0 ? String(unreadInquiriesCount) : null,
      href: "/admin/inquiries",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
      {metrics.map((item) => {
        const Icon = item.icon;
        const cardContent = (
          <>
            {/* Notification Pill (for New Inquiries) */}
            {item.badge && (
              <span
                className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center shadow-xs"
                title={`${item.badge} unread inquiry`}
              >
                {item.badge} NEW
              </span>
            )}

            {/* Icon Tile */}
            <div className="w-14 h-14 rounded-2xl bg-[#F0F9E6] border border-[#8CCF24]/30 flex items-center justify-center text-[#013D26] shrink-0 group-hover:scale-105 transition-transform">
              <Icon className="w-7 h-7 text-[#013D26]" />
            </div>

            {/* Number & Label */}
            <div>
              <h3 className="text-[28px] font-black text-gray-900 leading-none">
                {item.count}
              </h3>
              <p className="text-[13px] font-medium text-gray-500 mt-1">
                {item.title}
              </p>
            </div>
          </>
        );

        const cardClass =
          "bg-white rounded-2xl p-5 border border-gray-200/70 shadow-[0_4px_16px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(1,61,38,0.08)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center gap-4 relative overflow-hidden group";

        if (item.href) {
          return (
            <Link key={item.id} href={item.href} className={cardClass}>
              {cardContent}
            </Link>
          );
        }

        return (
          <div
            key={item.id}
            onClick={() => onCardClick && onCardClick(item.title)}
            className={cardClass}
          >
            {cardContent}
          </div>
        );
      })}
    </div>
  );
}
