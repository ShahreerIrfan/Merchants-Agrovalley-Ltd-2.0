import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth/session";
import InquiriesView from "@/components/admin/InquiriesView";
import AdminContentSkeleton from "@/components/admin/AdminContentSkeleton";
import { getInquiriesAction } from "./actions";

export const metadata = {
  title: "Inquiries & Quotations | Merchants Agro Valley LTD Admin",
  description: "View and manage customer and trade inquiries.",
};

async function InquiriesContent() {
  await requireAdmin();
  const res = await getInquiriesAction();

  return <InquiriesView initialInquiries={res.inquiries || []} />;
}

export default function AdminInquiriesPage() {
  return (
    <Suspense fallback={<AdminContentSkeleton />}>
      <InquiriesContent />
    </Suspense>
  );
}
