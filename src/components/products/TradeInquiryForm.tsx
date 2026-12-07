"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, Lock } from "lucide-react";
import { submitTradeInquiryAction } from "@/app/products-services/actions";

interface TradeInquiryFormProps {
  commodityName: string;
  volumeLabel: string;
  volumeOptions: string[];
}

export default function TradeInquiryForm({
  commodityName,
  volumeLabel,
  volumeOptions,
}: TradeInquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [targetVolume, setTargetVolume] = useState(volumeOptions[0] || "");
  const [customVolume, setCustomVolume] = useState("");
  const [specifications, setSpecifications] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const isCustomVolumeSelected = targetVolume.toLowerCase().includes("custom");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    const effectiveTargetVolume = isCustomVolumeSelected
      ? customVolume.trim() || "Custom Volume / Quantity"
      : targetVolume;

    try {
      const result = await submitTradeInquiryAction({
        commodityName,
        name,
        email,
        phone,
        company,
        targetVolume: effectiveTargetVolume,
        specifications,
      });

      if (!result.success) {
        setErrorMsg(result.error || "Unable to submit inquiry. Please verify your details.");
        return;
      }

      setSubmittedId(result.id || "submitted");
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setCustomVolume("");
      setSpecifications("");
    } catch {
      setErrorMsg("Network error while submitting your inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="rounded-2xl bg-[#F4F9F2] border border-[#8CCF24]/50 p-6 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-[#EAF5DC] text-[#064E32] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h4 className="text-base font-bold text-[#003F29]">
          Trade Inquiry Submitted
        </h4>
        <p className="text-xs text-gray-600 leading-relaxed">
          Thank you for your inquiry regarding{" "}
          <span className="font-semibold text-gray-800">{commodityName}</span>.
          Our commercial desk has received your request and will respond within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedId(null)}
          className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#064E32] hover:bg-[#013D26] text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Selected Commodity / Service */}
      <div>
        <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
          Selected Commodity / Service
        </label>
        <input
          type="text"
          readOnly
          value={commodityName}
          className="w-full px-3.5 py-2.5 bg-gray-50/80 rounded-xl border border-gray-200 text-xs text-gray-800 font-medium focus:outline-hidden"
        />
      </div>

      {/* Buyer / Contact Name */}
      <div>
        <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
          Buyer / Contact Name <span className="text-[#064E32] font-bold">*</span>
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Jonathan Davis"
          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all bg-gray-50/30 hover:bg-white"
        />
      </div>

      {/* Corporate Email */}
      <div>
        <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
          Corporate Email <span className="text-[#064E32] font-bold">*</span>
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g. j.davis@globalfoods.co.uk"
          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all bg-gray-50/30 hover:bg-white"
        />
      </div>

      {/* Phone / WhatsApp */}
      <div>
        <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
          Phone / WhatsApp <span className="text-[#064E32] font-bold">*</span>
        </label>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. +44 20 7946 0912"
          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all bg-gray-50/30 hover:bg-white"
        />
      </div>

      {/* Company / Importer Name */}
      <div>
        <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
          Company / Importer Name
        </label>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="e.g. Anglo-European Wholesale Ltd."
          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all bg-gray-50/30 hover:bg-white"
        />
      </div>

      {/* Dynamic Target Volume / Unit Selector */}
      <div>
        <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
          {volumeLabel}
        </label>
        <select
          value={targetVolume}
          onChange={(e) => setTargetVolume(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all bg-white cursor-pointer"
        >
          {volumeOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>

        {isCustomVolumeSelected && (
          <input
            type="text"
            required
            value={customVolume}
            onChange={(e) => setCustomVolume(e.target.value)}
            placeholder="Enter your custom quantity & unit (e.g. 2,500 Liters/week or 3 FCL)"
            className="mt-2.5 w-full px-3.5 py-2.5 rounded-xl border border-[#064E32]/40 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all bg-[#FAFDF8]"
          />
        )}
      </div>

      {/* Destination Port & Cut Specifications */}
      <div>
        <label className="text-[11.5px] font-semibold text-gray-600 block mb-1">
          Destination Port &amp; Cut Specifications
        </label>
        <textarea
          rows={3}
          value={specifications}
          onChange={(e) => setSpecifications(e.target.value)}
          placeholder="Specify target destination port: e.g. Felixstowe, Rotterdam, Jebel Ali, packaging requirements, or delivery schedule..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-[#064E32]/20 focus:border-[#064E32] transition-all resize-none bg-gray-50/30 hover:bg-white"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 rounded-xl bg-[#064E32] hover:bg-[#013D26] disabled:opacity-60 text-white font-semibold text-xs sm:text-[13px] tracking-wider uppercase transition-all shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
      >
        <span>{isSubmitting ? "Submitting Inquiry..." : "Submit Trade Inquiry"}</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* Confidentiality Lock Notice */}
      <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 pt-1 text-center font-medium">
        <Lock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
        <span>Strictly Confidential &amp; Protected by Commercial Trade Governance.</span>
      </div>
    </form>
  );
}
