"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  Workflow,
  Settings,
  UploadCloud,
  CheckCircle,
  AlertCircle,
  Trash2,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import { DIVISIONS_LIST } from "@/data/adminProducts";
import { ProductItem, createProductAction, updateProductAction } from "@/app/admin/products/actions";
import { CategoryItem, getCategoriesAction } from "@/app/admin/products-services/categories/actions";
import { PRODUCT_TYPE_OPTIONS, getProductTypeMeta } from "@/lib/productUnits";
import { useRouter } from "next/navigation";

interface AddProductFormViewProps {
  onBack?: () => void;
  onOpenNotice?: (title: string) => void;
  initialData?: ProductItem;
  categories?: CategoryItem[];
  mode?: "create" | "edit";
}

interface LifecycleStepState {
  url: string;
  file: File | null;
  previewUrl: string;
}

export default function AddProductFormView({
  onBack,
  onOpenNotice,
  initialData,
  categories,
  mode = "create",
}: AddProductFormViewProps) {
  const router = useRouter();

  // Dynamic Categories State
  const [availableCategories, setAvailableCategories] = useState<CategoryItem[]>(categories || []);
  const [categoryId, setCategoryId] = useState<string>(initialData?.categoryId || "");

  // 1. Basic Information State
  const [mainTitle, setMainTitle] = useState(
    initialData?.mainTitle || initialData?.serviceTitle || initialData?.commodityName || ""
  );
  const [commodityName, setCommodityName] = useState(
    initialData?.commodityName || initialData?.mainTitle || initialData?.serviceTitle || ""
  );
  const [serviceTitle, setServiceTitle] = useState(
    initialData?.serviceTitle || initialData?.mainTitle || initialData?.commodityName || ""
  );
  const [shortDescription, setShortDescription] = useState(
    initialData?.shortDescription || initialData?.description || ""
  );
  const [description, setDescription] = useState(
    initialData?.description || initialData?.shortDescription || ""
  );
  const [targetDivision, setTargetDivision] = useState(
    initialData?.division || ""
  );
  const [cardBadgeText, setCardBadgeText] = useState(initialData?.cardBadgeText || initialData?.division || "");

  // Sync / fetch dynamic categories
  React.useEffect(() => {
    if (categories && categories.length > 0) {
      setAvailableCategories(categories);
      if (!categoryId && !initialData?.categoryId) {
        setCategoryId(categories[0].id);
        if (!targetDivision) setTargetDivision(categories[0].name);
        if (!cardBadgeText) setCardBadgeText(categories[0].name);
      }
    } else {
      getCategoriesAction().then((res) => {
        if (res.success && res.categories && res.categories.length > 0) {
          setAvailableCategories(res.categories);
          if (!categoryId && !initialData?.categoryId) {
            setCategoryId(res.categories[0].id);
            if (!targetDivision) setTargetDivision(res.categories[0].name);
            if (!cardBadgeText) setCardBadgeText(res.categories[0].name);
          }
        }
      });
    }
  }, [categories]);

  // Auto-generate URL slug
  const slugBase = mainTitle || serviceTitle || commodityName;
  const generatedSlug = slugBase
    ? `/${slugBase
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")}`
    : "";

  // 2. Visual / Media State
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [mainImagePreview, setMainImagePreview] = useState<string>(
    initialData?.image || "/assets/admin/products/fresh-grocery.jpg"
  );
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 3. Service Specifications & Export Details State (6 Fields)
  const [breedSpeciesVariety, setBreedSpeciesVariety] = useState(initialData?.breedSpeciesVariety || "");
  const [farmingHusbandryMethod, setFarmingHusbandryMethod] = useState(initialData?.farmingHusbandryMethod || "");
  const [processingColdChainTech, setProcessingColdChainTech] = useState(initialData?.processingColdChainTech || "");
  const [cutsPackagingFormats, setCutsPackagingFormats] = useState(initialData?.cutsPackagingFormats || "");
  const [certificationsStandards, setCertificationsStandards] = useState(initialData?.certificationsStandards || "");

  // 3B. Trade Inquiry Product Type & Dynamic Units
  const [productType, setProductType] = useState<string>(
    initialData?.productType || PRODUCT_TYPE_OPTIONS[0].value
  );
  const [inquiryUnits, setInquiryUnits] = useState<string[]>(() => {
    if (Array.isArray(initialData?.inquiryUnits) && initialData.inquiryUnits.length > 0) {
      return initialData.inquiryUnits;
    }
    return getProductTypeMeta(initialData?.productType || PRODUCT_TYPE_OPTIONS[0].value).defaultUnits;
  });
  const [customUnitInput, setCustomUnitInput] = useState("");

  const handleProductTypeChange = (nextType: string) => {
    setProductType(nextType);
    setInquiryUnits(getProductTypeMeta(nextType).defaultUnits);
  };

  const toggleInquiryUnit = (unit: string) => {
    setInquiryUnits((prev) =>
      prev.includes(unit) ? prev.filter((u) => u !== unit) : [...prev, unit]
    );
  };

  const handleAddCustomUnit = () => {
    const trimmed = customUnitInput.trim();
    if (!trimmed) return;
    if (!inquiryUnits.includes(trimmed)) {
      setInquiryUnits((prev) => [...prev, trimmed]);
    }
    setCustomUnitInput("");
  };
  const [exportLogisticsShipping, setExportLogisticsShipping] = useState(initialData?.exportLogisticsShipping || "");

  // 4. 5-Step Commercial Lifecycle Images State
  const [lifecycleSteps, setLifecycleSteps] = useState<LifecycleStepState[]>(() => {
    if (initialData?.lifecycleImages) {
      if (Array.isArray(initialData.lifecycleImages)) {
        const arr = initialData.lifecycleImages as unknown as Array<{ stepNumber?: number; title?: string; imageUrl?: string; image?: string }>;
        return [1, 2, 3, 4, 5].map((num) => {
          const found = arr.find((item) => item.stepNumber === num) || arr[num - 1];
          const img = found?.imageUrl || found?.image || "";
          return {
            url: img,
            file: null,
            previewUrl: img,
          };
        });
      } else if (typeof initialData.lifecycleImages === "object") {
        const obj = initialData.lifecycleImages as Record<string, string>;
        return [1, 2, 3, 4, 5].map((num) => {
          const img = obj[`step${num}`] || "";
          return {
            url: img,
            file: null,
            previewUrl: img,
          };
        });
      }
    }
    return [
      { url: "", file: null, previewUrl: "" },
      { url: "", file: null, previewUrl: "" },
      { url: "", file: null, previewUrl: "" },
      { url: "", file: null, previewUrl: "" },
      { url: "", file: null, previewUrl: "" },
    ];
  });

  // 5. Publishing & Ordering State
  const [displayOrder, setDisplayOrder] = useState<number>(initialData?.displayOrder ?? 0);
  const [isPublished, setIsPublished] = useState<boolean>(
    initialData ? initialData.status === "ACTIVE" : true
  );

  // Form State
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [formErrors, setFormErrors] = useState<string[]>([]);

  // Allowed MIME types (Max 15MB)
  const ALLOWED_MIME_TYPES = [
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp",
    "image/avif",
  ];
  const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB

  // Main Image Upload Handler
  const handleMainFileSelect = (file: File) => {
    setUploadError("");

    if (file.type === "image/svg+xml") {
      setUploadError(
        "SVG format requires server-side XML sanitization. Please upload PNG, JPG, WebP, or AVIF."
      );
      return;
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      setUploadError("Invalid image format. Allowed: PNG, JPG, WebP, AVIF.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setUploadError("Image exceeds 15 MB limit. Please optimize the file.");
      return;
    }

    setMainImageFile(file);
    const objectUrl = URL.createObjectURL(file);
    setMainImagePreview(objectUrl);
  };

  const handleMainDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleMainFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleRemoveMainImage = () => {
    setMainImageFile(null);
    setMainImagePreview("/assets/admin/products/fresh-grocery.jpg");
    setUploadError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Lifecycle Step Handlers

  const handleLifecycleFileChange = (index: number, file: File | null) => {
    if (!file) return;

    if (file.type === "image/svg+xml") {
      alert("SVG format requires server-side XML sanitization. Please use PNG, JPG, WebP, or AVIF.");
      return;
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      alert("Invalid format. Allowed: PNG, JPG, WebP, AVIF.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      alert("File exceeds 15 MB limit.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = (e.target?.result as string) || "";
      setLifecycleSteps((prev) => {
        const next = [...prev];
        next[index] = { file, previewUrl: dataUrl, url: dataUrl };
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLifecycleImage = (index: number) => {
    setLifecycleSteps((prev) => {
      const next = [...prev];
      next[index] = { url: "", file: null, previewUrl: "" };
      return next;
    });
  };

  // Form Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];

    const finalMainTitle = mainTitle.trim() || serviceTitle.trim() || commodityName.trim();
    const finalShortDesc = shortDescription.trim();
    const finalDetailedDesc = description.trim() || finalShortDesc;

    if (!finalMainTitle) {
      errors.push("Main Title is required.");
    }
    if (!targetDivision) {
      errors.push("Target Division / Category is required.");
    }
    if (!finalShortDesc) {
      errors.push("Short Description is required.");
    }
    if (displayOrder < 0 || isNaN(displayOrder)) {
      errors.push("Display Order must be a valid non-negative integer.");
    }

    if (errors.length > 0) {
      setFormErrors(errors);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setFormErrors([]);
    setSubmitting(true);

    try {
      const selectedCategoryObj = availableCategories.find((c) => c.id === categoryId);
      const effectiveDivision = targetDivision || selectedCategoryObj?.name || "";
      const effectiveBadge = cardBadgeText.trim() || effectiveDivision;

      const formattedLifecycleImages = lifecycleSteps.map((step, idx) => ({
        stepNumber: idx + 1,
        title: lifecycleStepTitles[idx].title,
        imageUrl: step.previewUrl || step.url || undefined,
      }));

      if (mode === "edit" && initialData?.id) {
        const res = await updateProductAction(initialData.id, {
          commodityName: finalMainTitle,
          mainTitle: finalMainTitle,
          serviceTitle: finalMainTitle,
          shortDescription: finalShortDesc,
          categoryId: categoryId || undefined,
          division: effectiveDivision,
          cardBadgeText: effectiveBadge,
          description: finalDetailedDesc,
          image: mainImagePreview,
          breedSpeciesVariety: breedSpeciesVariety.trim() || undefined,
          farmingHusbandryMethod: farmingHusbandryMethod.trim() || undefined,
          processingColdChainTech: processingColdChainTech.trim() || undefined,
          cutsPackagingFormats: cutsPackagingFormats.trim() || undefined,
          certificationsStandards: certificationsStandards.trim() || undefined,
          exportLogisticsShipping: exportLogisticsShipping.trim() || undefined,
          productType,
          inquiryUnits,
          displayOrder: Number(displayOrder) || 0,
          status: isPublished ? "ACTIVE" : "INACTIVE",
          lifecycleImages: formattedLifecycleImages,
        });

        if (res.success) {
          setSuccessMessage("Commodity updated in database successfully!");
          setTimeout(() => {
            if (onBack) onBack();
            else router.push("/admin/products");
          }, 800);
        } else {
          setFormErrors([res.error || "Failed to update commodity."]);
        }
      } else {
        const res = await createProductAction({
          commodityName: finalMainTitle,
          mainTitle: finalMainTitle,
          serviceTitle: finalMainTitle,
          shortDescription: finalShortDesc,
          categoryId: categoryId || undefined,
          division: effectiveDivision,
          cardBadgeText: effectiveBadge,
          description: finalDetailedDesc,
          image: mainImagePreview,
          breedSpeciesVariety: breedSpeciesVariety.trim() || undefined,
          farmingHusbandryMethod: farmingHusbandryMethod.trim() || undefined,
          processingColdChainTech: processingColdChainTech.trim() || undefined,
          cutsPackagingFormats: cutsPackagingFormats.trim() || undefined,
          certificationsStandards: certificationsStandards.trim() || undefined,
          exportLogisticsShipping: exportLogisticsShipping.trim() || undefined,
          productType,
          inquiryUnits,
          displayOrder: Number(displayOrder) || 0,
          status: isPublished ? "ACTIVE" : "INACTIVE",
          lifecycleImages: formattedLifecycleImages,
        });

        if (res.success) {
          setSuccessMessage("Commodity created and saved to PostgreSQL successfully!");
          setTimeout(() => {
            if (onBack) onBack();
            else router.push("/admin/products");
          }, 800);
        } else {
          setFormErrors([res.error || "Failed to create commodity."]);
        }
      }
    } catch {
      setFormErrors(["Network error submitting commodity."]);
    } finally {
      setSubmitting(false);
    }
  };

  const lifecycleStepTitles = [
    { number: 1, title: "Step 1: Farming / Production Image", example: "/services/goat/step1.jpg" },
    { number: 2, title: "Step 2: Processing / Abattoir Image", example: "/services/goat/step2.jpg" },
    { number: 3, title: "Step 3: Packaging / Export Pack Image", example: "/services/goat/step3.jpg" },
    { number: 4, title: "Step 4: Maritime Export & Shipping Image", example: "/services/goat/step4.jpg" },
    { number: 5, title: "Step 5: Culinary Application Image", example: "/services/goat/step5.jpg" },
  ];

  return (
    <div className="w-full pb-16">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
        <div>
          <span className="text-[11px] font-bold tracking-[1.5px] text-[#013D26] uppercase">
            SERVICES & PRODUCTS
          </span>
          <h1 className="font-serif text-[#013D26] text-[28px] sm:text-[34px] font-bold tracking-tight leading-tight mt-0.5">
            {mode === "edit" ? "Edit Commodity / Service" : "Add New Commodity / Service"}
          </h1>
          <p className="text-gray-600 text-[13.5px] sm:text-[14.5px] mt-1">
            {mode === "edit"
              ? "Update commodity specifications, division, lifecycle and publishing."
              : "Configure commodity title, category, description, publishing options, and preview image."}
          </p>
        </div>

        {/* Back Link */}
        <div className="shrink-0">
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300/90 bg-white hover:bg-[#F4F9F2] text-[#013D26] text-[13.5px] font-semibold shadow-2xs hover:shadow-xs transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Services</span>
          </Link>
        </div>
      </div>

      {/* Success Banner */}
      {successMessage && (
        <div className="mb-6 p-4 rounded-2xl bg-[#E8F5E9] border border-[#A5D6A7] text-[#1E7E34] text-[13.5px] flex items-center gap-2.5">
          <CheckCircle className="w-4 h-4 text-[#2E7D32] shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Validation Error Banner */}
      {formErrors.length > 0 && (
        <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-[13.5px]">
          <div className="flex items-center gap-2 font-bold mb-1">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <span>Please correct the following errors before proceeding:</span>
          </div>
          <ul className="list-disc list-inside space-y-0.5 text-[13px] text-red-700 pl-2">
            {formErrors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* UPPER GRID: 2 COLUMNS (Basic Info + Visual/Media) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* 2. BASIC INFORMATION (UPPER-LEFT COLUMN) */}
          <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-6 sm:p-7 h-full flex flex-col justify-between">
            <div>
              {/* Card Header */}
              <div className="flex items-start gap-3.5 pb-5 mb-5 border-b border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 text-[#013D26]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[16px] font-bold text-gray-900 leading-tight">
                    Basic Information
                  </h2>
                  <p className="text-[12.5px] text-gray-500 mt-0.5">
                    Provide the key details about this commodity or service.
                  </p>
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                {/* 1. Main Title * */}
                <div>
                  <label className="block text-[13px] font-bold text-gray-700 mb-1.5">
                    Main Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={mainTitle}
                    onChange={(e) => {
                      const val = e.target.value;
                      setMainTitle(val);
                      setServiceTitle(val);
                      setCommodityName(val);
                    }}
                    placeholder="e.g. Commercial Cattle Farming & Halal Beef Export"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13.5px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all"
                  />
                  {generatedSlug && (
                    <p className="mt-1.5 text-[11.5px] text-gray-500 flex items-center gap-1.5 font-mono">
                      <span className="text-gray-400">Auto-generated URL:</span>
                      <span className="text-[#013D26] font-semibold bg-[#EAF5DC] px-2 py-0.5 rounded-md border border-[#8CCF24]/30">
                        {generatedSlug}
                      </span>
                    </p>
                  )}
                </div>

                {/* 2. Short Description * */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[13px] font-bold text-gray-700">
                      Short Description <span className="text-red-500">*</span>
                    </label>
                    <span
                      className={`text-[11.5px] font-mono font-medium ${
                        shortDescription.length >= 500 ? "text-red-600 font-bold" : "text-gray-400"
                      }`}
                    >
                      {shortDescription.length}/500
                    </span>
                  </div>
                  <textarea
                    required
                    maxLength={500}
                    rows={3}
                    value={shortDescription}
                    onChange={(e) => {
                      const val = e.target.value;
                      setShortDescription(val);
                      if (!description || description === shortDescription) {
                        setDescription(val);
                      }
                    }}
                    placeholder="Brief summary of products & services shown on archive cards and hero section..."
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13.5px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all leading-relaxed"
                  />
                </div>

                {/* 3. Target Division / Category (Dynamic Foreign Key) * */}
                <div>
                  <label className="block text-[13px] font-bold text-gray-700 mb-1.5">
                    Target Division / Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => {
                      const selectedId = e.target.value;
                      setCategoryId(selectedId);
                      const selectedCat = availableCategories.find((c) => c.id === selectedId);
                      if (selectedCat) {
                        setTargetDivision(selectedCat.name);
                        if (!cardBadgeText || cardBadgeText === targetDivision) {
                          setCardBadgeText(selectedCat.name);
                        }
                      }
                    }}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13.5px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all cursor-pointer font-medium"
                  >
                    <option value="">-- Select Dynamic Category / Phase --</option>
                    {availableCategories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  {availableCategories.length === 0 && (
                    <p className="mt-1 text-[11.5px] text-gray-400">Loading categories...</p>
                  )}
                </div>

                {/* 4. Card Badge Text */}
                <div>
                  <label className="block text-[13px] font-bold text-gray-700 mb-1.5">
                    Card Badge Text
                  </label>
                  <input
                    type="text"
                    value={cardBadgeText}
                    onChange={(e) => setCardBadgeText(e.target.value)}
                    placeholder="Bulk Commodities"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13.5px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all"
                  />
                </div>

                {/* 5. Detailed Description (About This Operation - Optional) */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[13px] font-bold text-gray-700">
                      Detailed Description <span className="text-gray-400 font-normal">(About This Operation - Optional)</span>
                    </label>
                    <span className="text-[11.5px] font-mono text-gray-400">
                      {description.length}/3000
                    </span>
                  </div>
                  <textarea
                    maxLength={3000}
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Extended operational details for the single product/service page (optional - automatically falls back to Short Description if left empty)..."
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13.5px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all leading-relaxed"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3. VISUAL / MEDIA (UPPER-RIGHT COLUMN) */}
          <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-6 sm:p-7 h-full flex flex-col justify-between">
            <div>
              {/* Card Header */}
              <div className="flex items-start gap-3.5 pb-5 mb-5 border-b border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 text-[#013D26]">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[16px] font-bold text-gray-900 leading-tight">
                    Visual / Media
                  </h2>
                  <p className="text-[12.5px] text-gray-500 mt-0.5">
                    Upload an attractive image to represent this commodity or service.
                  </p>
                </div>
              </div>

              {/* Upload & Preview Dual Layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                {/* Drag and Drop Upload Area */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragOver(true);
                  }}
                  onDragLeave={() => setIsDragOver(false)}
                  onDrop={handleMainDrop}
                  className={`border-2 border-dashed rounded-2xl p-5 text-center flex flex-col items-center justify-center min-h-[220px] transition-all cursor-pointer ${
                    isDragOver
                      ? "border-[#013D26] bg-[#EAF5DC]/40 scale-[1.01]"
                      : "border-gray-200 hover:border-[#013D26]/40 bg-gray-50/50 hover:bg-[#F0F7EB]/30"
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".png,.jpg,.jpeg,.webp,.avif"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleMainFileSelect(e.target.files[0]);
                      }
                    }}
                  />

                  <div className="w-11 h-11 rounded-full bg-[#EAF5DC] flex items-center justify-center text-[#013D26] mb-2.5 shadow-2xs">
                    <UploadCloud className="w-5 h-5" />
                  </div>

                  <p className="text-[13px] font-bold text-gray-800 leading-tight mb-1">
                    Drag & drop your image here
                  </p>
                  <span className="text-[11.5px] text-gray-400 mb-2.5">or</span>

                  <button
                    type="button"
                    className="bg-[#013D26] hover:bg-[#025234] text-white text-[12px] font-semibold px-4 py-2 rounded-xl transition-all shadow-2xs cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                  >
                    Choose File from Local Computer
                  </button>

                  <p className="text-[11px] text-gray-400 mt-3 leading-tight max-w-[200px]">
                    PNG, JPG, WebP, AVIF up to 15MB
                  </p>
                </div>

                {/* Active Preview Box */}
                <div className="flex flex-col items-center justify-center">
                  <div className="w-full flex items-center justify-between mb-1.5 px-1">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#34A853] animate-pulse" />
                      Active Preview
                    </span>

                    {mainImageFile && (
                      <button
                        type="button"
                        onClick={handleRemoveMainImage}
                        className="text-[11.5px] text-red-600 hover:text-red-700 flex items-center gap-1 cursor-pointer"
                        title="Remove uploaded image"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>

                  <div className="w-full h-[185px] rounded-2xl overflow-hidden border border-gray-200 relative shadow-xs bg-gray-100 group">
                    <Image
                      src={mainImagePreview}
                      alt="Commodity Preview"
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      unoptimized
                      className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <span className="text-[11px] font-medium text-white/90 truncate">
                        {mainImageFile ? mainImageFile.name : "Default Commodity Image"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Upload Error Banner */}
              {uploadError && (
                <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[12px] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{uploadError}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4. SERVICE SPECIFICATIONS & EXPORT DETAILS (CORPORATE AGRO) */}
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-6 sm:p-7">
          {/* Card Header */}
          <div className="flex items-start gap-3.5 pb-5 mb-5 border-b border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 text-[#013D26]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-gray-900 leading-tight">
                Service Specifications & Export Details (Corporate Agro)
              </h2>
              <p className="text-[12.5px] text-gray-500 mt-0.5">
                Key attributes displayed on the single service details page according to Corporate Agro Profile.
              </p>
            </div>
          </div>

          {/* Row 1: 4 Fields on Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Field 1 */}
            <div>
              <label className="block text-[12.5px] font-bold text-gray-700 mb-1.5">
                Breed / Species / Variety
              </label>
              <input
                type="text"
                value={breedSpeciesVariety}
                onChange={(e) => setBreedSpeciesVariety(e.target.value)}
                placeholder="American Brahman Crosses, Black Bengal Goat"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all"
              />
            </div>

            {/* Field 2 */}
            <div>
              <label className="block text-[12.5px] font-bold text-gray-700 mb-1.5">
                Farming & Husbandry Method
              </label>
              <input
                type="text"
                value={farmingHusbandryMethod}
                onChange={(e) => setFarmingHusbandryMethod(e.target.value)}
                placeholder="90-120 Day TMR Feedlot, RFID Individual Tracking"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all"
              />
            </div>

            {/* Field 3 */}
            <div>
              <label className="block text-[12.5px] font-bold text-gray-700 mb-1.5">
                Processing & Cold-Chain Tech
              </label>
              <input
                type="text"
                value={processingColdChainTech}
                onChange={(e) => setProcessingColdChainTech(e.target.value)}
                placeholder="Certified Halal Abattoir, -40°C IQF Blast Freeze"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all"
              />
            </div>

            {/* Field 4 */}
            <div>
              <label className="block text-[12.5px] font-bold text-gray-700 mb-1.5">
                Cuts & Packaging Formats
              </label>
              <input
                type="text"
                value={cutsPackagingFormats}
                onChange={(e) => setCutsPackagingFormats(e.target.value)}
                placeholder="Prime Ribeye, Chops, Vacuum Skin & 5-Ply Box"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all"
              />
            </div>
          </div>

          {/* Row 2: 2 Fields on Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Field 5 */}
            <div>
              <label className="block text-[12.5px] font-bold text-gray-700 mb-1.5">
                Certifications & Standards
              </label>
              <input
                type="text"
                value={certificationsStandards}
                onChange={(e) => setCertificationsStandards(e.target.value)}
                placeholder="100% Halal Certified, HACCP, ISO 22000, DLS"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all"
              />
            </div>

            {/* Field 6 */}
            <div>
              <label className="block text-[12.5px] font-bold text-gray-700 mb-1.5">
                Export Logistics & Shipping
              </label>
              <input
                type="text"
                value={exportLogisticsShipping}
                onChange={(e) => setExportLogisticsShipping(e.target.value)}
                placeholder="40ft High-Cube Reefer (-20°C), Air Freight (0-2°C)"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all"
              />
            </div>
          </div>
        </div>

        {/* 4. TRADE INQUIRY PRODUCT TYPE & VOLUME UNITS */}
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-6 sm:p-7">
          <div className="flex items-start gap-3.5 pb-5 mb-5 border-b border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 text-[#013D26]">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-gray-900 leading-tight">
                Trade Inquiry Product Type &amp; Volume Units
              </h2>
              <p className="text-[12.5px] text-gray-500 mt-0.5">
                Choose the product type and customize which units appear in the frontend Trade Inquiry form.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[12.5px] font-bold text-gray-700 mb-1.5">
                Product Type
              </label>
              <select
                value={productType}
                onChange={(e) => handleProductTypeChange(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all cursor-pointer"
              >
                {PRODUCT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[12.5px] font-bold text-gray-700 mb-2">
                Active Inquiry Units ({inquiryUnits.length} selected)
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {Array.from(
                  new Set([
                    ...getProductTypeMeta(productType).defaultUnits,
                    ...inquiryUnits,
                    "Custom Volume / Quantity",
                  ])
                ).map((unit) => {
                  const checked = inquiryUnits.includes(unit);
                  return (
                    <button
                      key={unit}
                      type="button"
                      onClick={() => toggleInquiryUnit(unit)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        checked
                          ? "bg-[#013D26] text-white border-[#013D26]"
                          : "bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {checked ? "✓ " : "+ "}
                      {unit}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={customUnitInput}
                  onChange={(e) => setCustomUnitInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustomUnit();
                    }
                  }}
                  placeholder="Add custom unit (e.g. 25,000 Liters / Month)"
                  className="flex-1 px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-[13px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26]"
                />
                <button
                  type="button"
                  onClick={handleAddCustomUnit}
                  className="px-4 py-2 rounded-xl bg-[#EAF5DC] hover:bg-[#d9ebc4] text-[#013D26] text-xs font-bold border border-[#8CCF24]/40 transition-colors cursor-pointer"
                >
                  Add Unit
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 5. 5-STEP COMMERCIAL LIFECYCLE IMAGES (SINGLE SERVICE PAGE PIPELINE) */}
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-6 sm:p-7">
          {/* Card Header */}
          <div className="flex items-start gap-3.5 pb-5 mb-5 border-b border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 text-[#013D26]">
              <Workflow className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-gray-900 leading-tight">
                5-Step Commercial Lifecycle Images (Single Service Page Pipeline)
              </h2>
              <p className="text-[12.5px] text-gray-500 mt-0.5">
                Upload images for the 5 lifecycle pipeline steps displayed on the single service page.
              </p>
            </div>
          </div>

          {/* 5 Columns Grid on Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {lifecycleStepTitles.map((step, idx) => {
              const current = lifecycleSteps[idx];
              const activeImage = current.previewUrl || current.url;

              return (
                <div
                  key={step.number}
                  className="p-3.5 rounded-2xl border border-gray-200/90 bg-white hover:border-[#013D26]/40 shadow-xs transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Step Header */}
                    <div className="mb-2.5">
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="text-[12px] font-bold text-gray-800 leading-tight">
                          {step.title}
                        </span>
                        {activeImage && (
                          <button
                            type="button"
                            onClick={() => handleRemoveLifecycleImage(idx)}
                            className="text-[11px] text-red-600 hover:text-red-700 flex items-center gap-1 cursor-pointer transition-colors"
                            title="Remove image"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>

                      {activeImage && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#34A853] animate-pulse" />
                          Active Preview
                        </span>
                      )}
                    </div>

                    {/* Image Preview Container (if active image exists) */}
                    {activeImage ? (
                      <div className="space-y-2">
                        <div
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                              handleLifecycleFileChange(idx, e.dataTransfer.files[0]);
                            }
                          }}
                          className="relative w-full h-[125px] rounded-xl overflow-hidden border border-gray-200 bg-gray-100 group shadow-2xs"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={activeImage}
                            alt={step.title}
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                          />
                          <label
                            htmlFor={`lifecycle-file-${idx}`}
                            className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[11px] font-semibold cursor-pointer gap-1"
                          >
                            <UploadCloud className="w-4 h-4 text-white" />
                            <span>Change Image</span>
                          </label>
                        </div>

                        <input
                          type="file"
                          accept=".png,.jpg,.jpeg,.webp,.avif"
                          id={`lifecycle-file-${idx}`}
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleLifecycleFileChange(idx, e.target.files[0]);
                            }
                          }}
                        />

                        <label
                          htmlFor={`lifecycle-file-${idx}`}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-[#F0F7EB] text-[11px] font-semibold text-[#013D26] cursor-pointer transition-all shadow-2xs hover:border-[#013D26]/40"
                        >
                          <UploadCloud className="w-3.5 h-3.5 text-[#013D26]" />
                          <span>Change File</span>
                        </label>
                      </div>
                    ) : (
                      /* Upload Dropzone Container (when no image exists) */
                      <div>
                        <input
                          type="file"
                          accept=".png,.jpg,.jpeg,.webp,.avif"
                          id={`lifecycle-file-${idx}`}
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleLifecycleFileChange(idx, e.target.files[0]);
                            }
                          }}
                        />
                        <label
                          htmlFor={`lifecycle-file-${idx}`}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                              handleLifecycleFileChange(idx, e.dataTransfer.files[0]);
                            }
                          }}
                          className="border-2 border-dashed border-gray-200 hover:border-[#013D26]/40 rounded-xl p-4 text-center flex flex-col items-center justify-center min-h-[145px] bg-gray-50/50 hover:bg-[#F0F7EB]/30 transition-all cursor-pointer group"
                        >
                          <div className="w-9 h-9 rounded-full bg-[#EAF5DC] flex items-center justify-center text-[#013D26] mb-2 shadow-2xs group-hover:scale-105 transition-transform">
                            <UploadCloud className="w-4 h-4" />
                          </div>
                          <span className="text-[11.5px] font-bold text-gray-800 leading-tight mb-1">
                            Choose File
                          </span>
                          <span className="text-[10px] text-gray-400">
                            PNG, JPG, WebP up to 15MB
                          </span>
                        </label>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6. PUBLISHING & ORDERING */}
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-6 sm:p-7">
          {/* Card Header */}
          <div className="flex items-start gap-3.5 pb-5 mb-5 border-b border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-[#EAF5DC] border border-[#8CCF24]/40 flex items-center justify-center shrink-0 text-[#013D26]">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-gray-900 leading-tight">
                Publishing & Ordering
              </h2>
              <p className="text-[12.5px] text-gray-500 mt-0.5">
                Configure publishing status and display order for this commodity or service.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Display Order (Sorting) */}
            <div className="w-full md:w-[320px]">
              <div className="flex items-center gap-1.5 mb-1.5">
                <label className="text-[13px] font-bold text-gray-700">
                  Display Order (Sorting)
                </label>
                <span title="Integer value to prioritize ordering on public cards" className="cursor-help inline-flex items-center">
                  <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
                </span>
              </div>
              <input
                type="number"
                min={0}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[14px] font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26] transition-all"
              />
            </div>

            {/* Publish Active on Public Website (Toggle Switch) */}
            <div className="flex items-center gap-4 bg-gray-50/70 border border-gray-200/80 p-4 rounded-xl flex-1 max-w-[540px]">
              <button
                type="button"
                role="switch"
                aria-checked={isPublished}
                onClick={() => setIsPublished(!isPublished)}
                className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 ${
                  isPublished ? "bg-[#013D26]" : "bg-gray-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    isPublished ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>

              <div>
                <p className="text-[13.5px] font-bold text-gray-900 leading-tight">
                  Publish active on public website
                </p>
                <p className="text-[12px] text-gray-500 mt-0.5 leading-relaxed">
                  When enabled, this commodity/service will be visible on the public website. If disabled, the record must remain unpublished.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 7. FORM BUTTONS (BOTTOM-RIGHT) */}
        <div className="flex items-center justify-end gap-3 pt-3">
          <Link
            href="/admin/products"
            className="px-6 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-700 text-[13.5px] font-semibold hover:bg-gray-100 transition-all cursor-pointer shadow-2xs"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="px-7 py-2.5 rounded-xl bg-[#013D26] hover:bg-[#025234] text-white text-[13.5px] font-semibold shadow-xs hover:shadow transition-all cursor-pointer flex items-center gap-2 disabled:opacity-70"
          >
            <Sparkles className="w-4 h-4 text-[#8CCF24]" />
            <span>{submitting ? "Saving..." : mode === "edit" ? "Update Commodity" : "Create Commodity"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
