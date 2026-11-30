"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Copy, Check, Upload, CheckCircle2, Image as ImageIcon } from "lucide-react";

export default function MediaLibraryView() {
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; url: string; size: string; category: string }>>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const mediaAssets = [
    { name: "Cattle Farming Primary", url: "/services/cattle/primary.jpg", category: "Agro Livestock" },
    { name: "Dairy Processing Primary", url: "/services/dairy/primary.jpg", category: "Dairy & Milk" },
    { name: "Black Bengal Goat Primary", url: "/services/goat/primary.jpg", category: "Small Ruminants" },
    { name: "Layer Chicken Aviary", url: "/services/poultry/primary.jpg", category: "Poultry" },
    { name: "Duck Farming Wetland", url: "/services/duck/primary.jpg", category: "Waterfowl" },
    { name: "Aquaculture RAS Primary", url: "/services/fish/primary.jpg", category: "Fisheries" },
    { name: "Feed Milling Plant", url: "/services/feed-mill/primary.jpg", category: "Animal Nutrition" },
    { name: "Biogas Cogeneration", url: "/services/biogas/primary.jpg", category: "Clean Energy" },
    { name: "Solar PV Farm", url: "/services/solar/primary.jpg", category: "Solar Energy" },
    { name: "Bio-Fertilizer Primary", url: "/services/bio-fertilizer/primary.jpg", category: "Soil Health" },
    { name: "Admin Dashboard Welcome", url: "/assets/admin/dashboard-welcome-banner.jpg", category: "Banners" },
    { name: "Products Header Silos", url: "/assets/admin/products-header-banner.jpg", category: "Banners" },
    { name: "Chairman Portrait", url: "/assets/management-leaders/01_Mohammed_H_Rahman_Chairman.webp", category: "Management" },
    { name: "Managing Director Portrait", url: "/assets/management-leaders/02_Rahat_F_Chowdhury_Managing_Director.webp", category: "Management" },
    { name: "Business Advisor Portrait", url: "/assets/management-leaders/03_Mr_Michael_Sander_Business_Advisor_UK_Europe.webp", category: "Management" },
  ];

  const allAssets = [...uploadedFiles, ...mediaAssets];

  const categories = ["ALL", ...Array.from(new Set(allAssets.map((a) => a.category)))];

  const filteredAssets =
    selectedCategory === "ALL"
      ? allAssets
      : allAssets.filter((a) => a.category === selectedCategory);

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedPath(url);
    setTimeout(() => setCopiedPath(null), 2500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSaveUpload = () => {
    if (!selectedFile) return;
    const sanitizedName = selectedFile.name.toLowerCase().replace(/[^a-z0-9.]/g, "-");
    const generatedUrl = `/uploads/${sanitizedName}`;

    setUploadedFiles((prev) => [
      {
        name: selectedFile.name,
        url: generatedUrl,
        size: `${(selectedFile.size / 1024).toFixed(1)} KB`,
        category: "Uploaded",
      },
      ...prev,
    ]);

    setSelectedFile(null);
    setPreviewUrl(null);
    handleCopy(generatedUrl);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-1.5 h-6 rounded-full bg-[#8CCF24]" />
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Media Asset Library
            </h1>
          </div>
          <p className="text-sm text-gray-500 max-w-xl">
            Central repository of all high-resolution commodity images, leadership portraits, facility photography, and system assets.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#013D26] hover:bg-[#024F32] text-white font-bold text-sm transition-all cursor-pointer shadow-sm self-start md:self-auto">
          <Upload className="w-4 h-4 text-[#8CCF24]" />
          <span>Upload Image</span>
          <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
        </label>
      </div>

      {/* Upload Preview Bar if file chosen */}
      {previewUrl && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl overflow-hidden relative border border-emerald-300">
              <Image src={previewUrl} alt="Upload Preview" fill unoptimized className="object-cover" />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-950">Ready to save: {selectedFile?.name}</p>
              <p className="text-xs text-emerald-700">{((selectedFile?.size || 0) / 1024).toFixed(1)} KB</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedFile(null);
                setPreviewUrl(null);
              }}
              className="px-3 py-1.5 rounded-xl border border-emerald-300 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveUpload}
              className="px-4 py-1.5 rounded-xl bg-[#013D26] text-white text-xs font-bold hover:bg-[#024F32]"
            >
              Save to Library
            </button>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {copiedPath && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Copied path &quot;{copiedPath}&quot; to clipboard! You can paste it into any image field.</span>
        </div>
      )}

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? "bg-[#013D26] text-white shadow-xs"
                : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"
            }`}
          >
            {cat} ({cat === "ALL" ? allAssets.length : allAssets.filter((a) => a.category === cat).length})
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredAssets.map((asset, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-xs hover:shadow-md hover:border-[#8CCF24] transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="w-full h-40 rounded-2xl overflow-hidden relative bg-gray-100 mb-3 border border-gray-100">
                <Image
                  src={asset.url}
                  alt={asset.name}
                  fill
                  sizes="260px"
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                  }}
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold">
                  {asset.category}
                </span>
              </div>
              <h4 className="font-bold text-sm text-gray-900 truncate">{asset.name}</h4>
              <p className="text-xs text-gray-400 font-mono truncate mt-0.5">{asset.url}</p>
            </div>

            <button
              onClick={() => handleCopy(asset.url)}
              className="mt-3 w-full py-2 px-3 rounded-xl bg-gray-50 border border-gray-200 hover:bg-[#F0F9E6] hover:border-[#8CCF24] text-xs font-bold text-[#013D26] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedPath === asset.url ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-gray-400" />
                  <span>Copy Image URL</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
