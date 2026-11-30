"use client";

import React, { useState } from "react";
import { Mail, Search, Trash2, CheckCircle2, Clock, Phone, ExternalLink, X, Eye } from "lucide-react";
import { InquiryItem, toggleInquiryReadAction, deleteInquiryAction } from "@/app/admin/inquiries/actions";
import DeleteConfirmModal from "./DeleteConfirmModal";

interface InquiriesViewProps {
  initialInquiries?: InquiryItem[];
}

export default function InquiriesView({ initialInquiries = [] }: InquiriesViewProps) {
  const [inquiries, setInquiries] = useState<InquiryItem[]>(initialInquiries);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "UNREAD" | "READ">("ALL");
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; id: string; name: string }>({
    isOpen: false,
    id: "",
    name: "",
  });

  // Filter inquiries
  const filtered = inquiries.filter((inq) => {
    const matchesSearch =
      inq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.message.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (statusFilter === "UNREAD") return !inq.isRead;
    if (statusFilter === "READ") return inq.isRead;
    return true;
  });

  const unreadCount = inquiries.filter((i) => !i.isRead).length;

  const handleToggleRead = async (id: string, currentStatus: boolean) => {
    const nextStatus = !currentStatus;
    // Optimistic UI update
    setInquiries((prev) =>
      prev.map((i) => (i.id === id ? { ...i, isRead: nextStatus } : i))
    );
    if (selectedInquiry && selectedInquiry.id === id) {
      setSelectedInquiry((prev) => (prev ? { ...prev, isRead: nextStatus } : null));
    }
    await toggleInquiryReadAction(id, nextStatus);
  };

  const handleDelete = async () => {
    if (!deleteModal.id) return;
    setIsDeleting(true);
    await deleteInquiryAction(deleteModal.id);
    setInquiries((prev) => prev.filter((i) => i.id !== deleteModal.id));
    if (selectedInquiry?.id === deleteModal.id) {
      setSelectedInquiry(null);
    }
    setIsDeleting(false);
    setDeleteModal({ isOpen: false, id: "", name: "" });
  };

  const handleOpenDetail = (inq: InquiryItem) => {
    setSelectedInquiry(inq);
    if (!inq.isRead) {
      handleToggleRead(inq.id, false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-1.5 h-6 rounded-full bg-[#8CCF24]" />
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Customer & Trade Inquiries
            </h1>
          </div>
          <p className="text-sm text-gray-500 max-w-xl">
            Real-time messages submitted via product quotation forms, partnership proposals, and corporate trade channels.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2.5 rounded-2xl bg-[#EAF5DC] border border-[#8CCF24]/30 text-[#013D26] flex items-center gap-2 font-bold text-sm">
            <Mail className="w-4 h-4 text-[#8CCF24]" />
            <span>{inquiries.length} Total Messages</span>
          </div>
          {unreadCount > 0 && (
            <div className="px-4 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 font-bold text-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span>{unreadCount} Unread</span>
            </div>
          )}
        </div>
      </div>

      {/* Controls Bar: Search & Filter Tabs */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search inquiries..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#013D26]/20 focus:border-[#013D26]"
          />
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setStatusFilter("ALL")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              statusFilter === "ALL"
                ? "bg-white text-gray-900 shadow-xs"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            All ({inquiries.length})
          </button>
          <button
            onClick={() => setStatusFilter("UNREAD")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              statusFilter === "UNREAD"
                ? "bg-white text-red-600 shadow-xs"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Unread ({unreadCount})
          </button>
          <button
            onClick={() => setStatusFilter("READ")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              statusFilter === "READ"
                ? "bg-white text-emerald-800 shadow-xs"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Read ({inquiries.length - unreadCount})
          </button>
        </div>
      </div>

      {/* Inquiries Table / List */}
      <div className="bg-white rounded-3xl border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-16 text-center">
            <Mail className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-gray-800">No Inquiries Found</h3>
            <p className="text-sm text-gray-500 mt-1 max-w-sm mx-auto">
              {searchQuery
                ? "No inquiries matched your search criteria. Try a different query."
                : "You currently have no inquiries in this category."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAFDF8] border-b border-gray-100 text-[13px] font-bold text-[#013D26]">
                  <th className="py-4 px-6">Sender</th>
                  <th className="py-4 px-6">Subject & Message</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6">Received</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-[14px]">
                {filtered.map((inq) => {
                  const dateStr = new Date(inq.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  });

                  return (
                    <tr
                      key={inq.id}
                      className={`hover:bg-gray-50/70 transition-colors ${
                        !inq.isRead ? "bg-amber-50/30 font-semibold" : ""
                      }`}
                    >
                      <td className="py-4 px-6">
                        <div className="font-bold text-gray-900 leading-tight">
                          {inq.name}
                        </div>
                        <div className="text-xs text-gray-500 font-mono mt-0.5">
                          {inq.email}
                        </div>
                        {inq.phone && (
                          <div className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                            <Phone className="w-3 h-3" />
                            <span>{inq.phone}</span>
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-6 max-w-md">
                        <div className="font-bold text-gray-900 truncate">
                          {inq.subject}
                        </div>
                        <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                          {inq.message}
                        </p>
                      </td>
                      <td className="py-4 px-6">
                        {!inq.isRead ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700">
                            NEW
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                            READ
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-xs text-gray-500">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-gray-400" />
                          <span>{dateStr}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenDetail(inq)}
                            className="p-1.5 rounded-lg text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer"
                            title="View Full Inquiry"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleToggleRead(inq.id, inq.isRead)}
                            className="p-1.5 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                            title={inq.isRead ? "Mark as Unread" : "Mark as Read"}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 ${inq.isRead ? "text-emerald-600" : "text-gray-400"}`}
                            />
                          </button>
                          <button
                            onClick={() =>
                              setDeleteModal({ isOpen: true, id: inq.id, name: inq.subject })
                            }
                            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                            title="Delete Inquiry"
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
          </div>
        )}
      </div>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative">
            <button
              onClick={() => setSelectedInquiry(null)}
              className="absolute top-6 right-6 p-1.5 text-gray-400 hover:text-gray-700 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#EAF5DC] text-[#013D26] flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  Customer & Trade Inquiry
                </span>
                <h3 className="text-xl font-bold text-gray-900 mt-1 leading-snug">
                  {selectedInquiry.subject}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-200 mb-6 text-sm">
              <div>
                <span className="text-xs text-gray-400 font-medium block">Sender Name</span>
                <span className="font-bold text-gray-900">{selectedInquiry.name}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 font-medium block">Email Address</span>
                <a
                  href={`mailto:${selectedInquiry.email}`}
                  className="font-bold text-[#013D26] hover:underline"
                >
                  {selectedInquiry.email}
                </a>
              </div>
              {selectedInquiry.phone && (
                <div>
                  <span className="text-xs text-gray-400 font-medium block">Phone / Mobile</span>
                  <span className="font-semibold text-gray-800">{selectedInquiry.phone}</span>
                </div>
              )}
              <div>
                <span className="text-xs text-gray-400 font-medium block">Date Received</span>
                <span className="font-semibold text-gray-800">
                  {new Date(selectedInquiry.createdAt).toLocaleString("en-US")}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">
                Inquiry Message
              </label>
              <div className="p-4 rounded-2xl bg-white border border-gray-200 text-gray-800 text-sm leading-relaxed whitespace-pre-wrap">
                {selectedInquiry.message}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <button
                onClick={() => handleToggleRead(selectedInquiry.id, selectedInquiry.isRead)}
                className="text-xs font-semibold text-gray-600 hover:text-gray-900"
              >
                Mark as {selectedInquiry.isRead ? "Unread" : "Read"}
              </button>
              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${selectedInquiry.email}?subject=Re: ${encodeURIComponent(
                    selectedInquiry.subject
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#013D26] text-white text-sm font-bold hover:bg-[#024F32] transition-colors shadow-xs"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Reply via Email</span>
                </a>
                <button
                  onClick={() => setSelectedInquiry(null)}
                  className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={deleteModal.isOpen}
        title="Delete Inquiry Message"
        itemName={deleteModal.name}
        isDeleting={isDeleting}
        onConfirm={handleDelete}
        onClose={() => setDeleteModal({ isOpen: false, id: "", name: "" })}
      />
    </div>
  );
}
