"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import MetricsGrid from "./MetricsGrid";
import QuickActions from "./QuickActions";
import RecentProductsTable from "./RecentProductsTable";
import MediaUploadModal from "./MediaUploadModal";
import DeleteConfirmModal from "./DeleteConfirmModal";
import { ProductItem, deleteProductAction } from "@/app/admin/products/actions";
import { CategoryItem } from "@/app/admin/products-services/categories/actions";
import { ManagementMemberItem } from "@/app/admin/management/actions";
import { InquiryItem } from "@/app/admin/inquiries/actions";

interface DashboardHomeViewProps {
  initialProducts?: ProductItem[];
  initialCategories?: CategoryItem[];
  initialManagementMembers?: ManagementMemberItem[];
  initialInquiries?: InquiryItem[];
  inquiriesCount?: number;
  unreadInquiriesCount?: number;
}

export default function DashboardHomeView({
  initialProducts = [],
  initialCategories = [],
  initialManagementMembers = [],
  initialInquiries = [],
  inquiriesCount = 0,
  unreadInquiriesCount = 0,
}: DashboardHomeViewProps) {
  const router = useRouter();
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    id: string;
    title: string;
  }>({
    isOpen: false,
    id: "",
    title: "",
  });

  const handleEdit = (id: string) => {
    router.push(`/admin/products/${id}/edit`);
  };

  const promptDelete = (id: string, title: string) => {
    setDeleteModal({
      isOpen: true,
      id,
      title,
    });
  };

  const handleConfirmDelete = async () => {
    if (!deleteModal.id) return;
    setIsDeleting(true);

    try {
      const res = await deleteProductAction(deleteModal.id);
      if (res.success) {
        setProducts((prev) => prev.filter((p) => p.id !== deleteModal.id));
      }
    } catch (e) {
      console.error("Failed to delete product:", e);
    } finally {
      setIsDeleting(false);
      setDeleteModal({ isOpen: false, id: "", title: "" });
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. Dynamic Top Metrics Grid */}
      <MetricsGrid
        productsCount={products.length}
        categoryCount={initialCategories.length}
        managementCount={initialManagementMembers.length}
        inquiriesCount={inquiriesCount}
        unreadInquiriesCount={unreadInquiriesCount}
      />

      {/* 2. Interactive Quick Actions Bar */}
      <QuickActions
        onActionClick={(action) => {
          if (action === "upload-media") {
            setIsMediaModalOpen(true);
          }
        }}
      />

      {/* 3. Live Recent Products Data Table */}
      <RecentProductsTable
        products={products}
        onEdit={handleEdit}
        onDelete={promptDelete}
        onViewAll={() => router.push("/admin/products")}
      />

      {/* Media Upload & Asset Browser Modal */}
      <MediaUploadModal
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={deleteModal.isOpen}
        title="Delete Commodity Record"
        itemName={deleteModal.title}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteModal({ isOpen: false, id: "", title: "" })}
      />
    </div>
  );
}
