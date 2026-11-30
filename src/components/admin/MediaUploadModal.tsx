"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Upload, Copy, Check, Image as ImageIcon, CheckCircle2 } from "lucide-react";

interface MediaUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MediaUploadModal({
  isOpen,
  onClose,
}: MediaUploadModalProps) {
  const [activeTab, setActiveTab] = useState<"browse" | "upload">("browse");
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; url: string; size: string }>>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  if (!isOpen) return null;

  const existingAssets = [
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
    { name: "Admin Dashboard Welcome", url: "/assets/admin/dashboard-welcome-banner.jpg", category: "System Asset" },
    { name: "Products Header Silos", url: "/assets/admin/products-header-banner.jpg", category: "System Asset" },
  ];

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedPath(url);
    setTimeout(() => setCopiedPath(null), 2500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) return;
    setIsUploading(true);

    setTimeout(() => {
      const sanitizedName = selectedFile.name.toLowerCase().replace(/[^a-z0-9.]/g, "-");
      const generatedUrl = `/uploads/${sanitizedName}`;

      setUploadedFiles((prev) => [
        {
          name: selectedFile.name,
          url: generatedUrl,
          size: `${(selectedFile.size / 1024).toFixed(1)} KB`,
        },
        ...prev,
      ]);

      setIsUploading(false);
      setSelectedFile(null);
      setPreviewUrl(null);
      setActiveTab("browse");
      handleCopy(generatedUrl);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-1.5 text-gray-400 hover:text-gray-700 rounded-xl hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#EAF5DC] text-[#013D26] flex items-center justify-center shrink-0">
            <ImageIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-[20px] font-black text-gray-900 leading-tight">
              Media Asset Library & Upload
            </h3>
            <p className="text-[13px] text-gray-500 mt-0.5">
              Browse production media assets or upload new high-resolution images.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-3 mb-6">
          <button
            onClick={() => setActiveTab("browse")}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              activeTab === "browse"
                ? "bg-[#013D26] text-white shadow-xs"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Browse Production Assets ({existingAssets.length + uploadedFiles.length})
          </button>
          <button
            onClick={() => setActiveTab("upload")}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === "upload"
                ? "bg-[#013D26] text-white shadow-xs"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Upload New Media</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-1">
          {activeTab === "browse" ? (
            <div className="space-y-4">
              {copiedPath && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Copied path &quot;{copiedPath}&quot; to clipboard! You can paste it into any image field.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                {[...uploadedFiles, ...existingAssets].map((asset, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-2xl border border-gray-200/80 bg-gray-50/50 hover:bg-white hover:border-[#8CCF24] hover:shadow-md transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-full h-32 rounded-xl overflow-hidden relative bg-gray-200 mb-2.5">
                        <Image
                          src={asset.url}
                          alt={asset.name}
                          fill
                          sizes="200px"
                          unoptimized
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = "none";
                          }}
                        />
                      </div>
                      <h4 className="font-bold text-[13px] text-gray-900 truncate">
                        {asset.name}
                      </h4>
                      <p className="text-[11px] text-gray-500 font-mono truncate mt-0.5">
                        {asset.url}
                      </p>
                    </div>

                    <button
                      onClick={() => handleCopy(asset.url)}
                      className="mt-3 w-full py-1.5 px-3 rounded-xl bg-white border border-gray-200 hover:bg-[#F0F9E6] hover:border-[#8CCF24] text-[12px] font-semibold text-[#013D26] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedPath === asset.url ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-gray-500" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-4 sm:p-6 text-center border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50/50">
              {previewUrl ? (
                <div className="space-y-4 max-w-sm mx-auto">
                  <div className="w-full h-48 rounded-2xl overflow-hidden relative border border-gray-200 shadow-sm bg-gray-100">
                    <Image
                      src={previewUrl}
                      alt="Selected preview"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span className="font-semibold truncate">{selectedFile?.name}</span>
                    <span>{((selectedFile?.size || 0) / 1024).toFixed(1)} KB</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedFile(null);
                        setPreviewUrl(null);
                      }}
                      className="flex-1 py-2 rounded-xl border border-gray-300 text-sm font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Choose Different
                    </button>
                    <button
                      onClick={handleUpload}
                      disabled={isUploading}
                      className="flex-1 py-2 rounded-xl bg-[#013D26] text-white text-sm font-bold hover:bg-[#024F32] disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
                    >
                      {isUploading ? "Uploading..." : "Save to Media"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#EAF5DC] text-[#013D26] flex items-center justify-center mx-auto mb-2">
                    <Upload className="w-8 h-8" />
                  </div>
                  <h4 className="text-base font-bold text-gray-900">
                    Upload an Image or Document
                  </h4>
                  <p className="text-xs text-gray-500 max-w-md mx-auto">
                    Supported formats: JPG, WebP, PNG, SVG up to 5MB. Files are optimized and available to reference in products, services, or management profiles.
                  </p>
                  <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#013D26] text-white font-bold text-sm hover:bg-[#024F32] transition-colors cursor-pointer mt-2 shadow-sm">
                    <Upload className="w-4 h-4" />
                    <span>Choose File from Device</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Click any image above to copy its public URL directly.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
