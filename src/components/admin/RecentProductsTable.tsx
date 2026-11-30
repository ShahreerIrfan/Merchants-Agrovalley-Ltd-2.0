"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Edit2, Trash2, ArrowRight, Package } from "lucide-react";
import { ProductItem } from "@/app/admin/products/actions";

interface RecentProductsTableProps {
  products?: ProductItem[];
  onEdit: (id: string) => void;
  onDelete: (id: string, title: string) => void;
  onViewAll: () => void;
}

export default function RecentProductsTable({
  products = [],
  onEdit,
  onDelete,
  onViewAll,
}: RecentProductsTableProps) {
  const displayProducts = products.slice(0, 6);

  return (
    <div className="bg-white rounded-2xl border border-gray-200/70 shadow-[0_4px_16px_rgba(0,0,0,0.03)] overflow-hidden">
      {/* Header Row */}
      <div className="p-5 sm:px-6 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="w-1 h-5 rounded-full bg-[#8CCF24]" />
          <h2 className="text-[17px] font-bold text-gray-900 tracking-tight">
            Recent Products & Services
          </h2>
          <span className="text-[12px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            {products.length} Total
          </span>
        </div>
        <button
          onClick={onViewAll}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 hover:border-[#8CCF24] hover:bg-[#F2F9EA] text-[13px] font-semibold text-gray-700 hover:text-[#013D26] transition-all cursor-pointer"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        {displayProducts.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-gray-800">No Products Found</h3>
            <p className="text-sm text-gray-500 mt-1 max-w-sm mx-auto">
              There are no products or services currently registered. Use the &quot;Add Product / Service&quot; button above to create one.
            </p>
            <Link
              href="/admin/products/new"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-[#013D26] text-white rounded-xl text-sm font-semibold hover:bg-[#024F32] transition-colors"
            >
              Add Product
            </Link>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAFDF8] border-b border-gray-100 text-[13px] font-bold text-[#013D26]">
                <th className="py-3.5 px-6 w-16">#</th>
                <th className="py-3.5 px-6">Title</th>
                <th className="py-3.5 px-6">Category / Division</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6">Updated At</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-[14px]">
              {displayProducts.map((item, index) => {
                const formattedDate = item.updatedAt
                  ? new Date(item.updatedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  : "Recently";

                return (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50/70 transition-colors group"
                  >
                    <td className="py-4 px-6 text-gray-500 font-medium">
                      {index + 1}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3.5">
                        <Link
                          href={`/admin/products/${item.id}/edit`}
                          className="w-12 h-9 rounded-lg overflow-hidden relative bg-gray-100 shrink-0 border border-gray-200/60 shadow-2xs flex items-center justify-center group-hover:border-emerald-600 transition-colors"
                        >
                          {item.image ? (
                            <Image
                              src={item.image}
                              alt={item.commodityName}
                              fill
                              sizes="48px"
                              unoptimized
                              className="object-cover group-hover:scale-105 transition-transform"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = "none";
                              }}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#013D26] font-bold text-xs bg-[#EAF5DC]">
                              {item.commodityName.charAt(0)}
                            </div>
                          )}
                        </Link>
                        <div>
                          <Link
                            href={`/admin/products/${item.id}/edit`}
                            className="font-bold text-gray-900 hover:text-emerald-700 transition-colors block leading-tight"
                          >
                            {item.commodityName}
                          </Link>
                          {item.slug && (
                            <span className="text-[11.5px] text-gray-400 font-mono">
                              {item.slug}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600 font-medium">
                      <span className="truncate max-w-[200px] block">
                        {item.division || "Agro Commodity"}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold ${
                          item.status === "ACTIVE"
                            ? "bg-[#E7F8DA] text-[#1E7822]"
                            : item.status === "DRAFT"
                            ? "bg-amber-50 text-amber-700 border border-amber-200"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item.status || "ACTIVE"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-500 font-medium text-[13px]">
                      {formattedDate}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onEdit(item.id)}
                          className="p-1.5 rounded-lg text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer"
                          title="Edit Product"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(item.id, item.commodityName)}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
