import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth/session";
import AdminContentSkeleton from "@/components/admin/AdminContentSkeleton";
import MediaLibraryView from "@/components/admin/MediaLibraryView";

export const metadata = {
  title: "Media Library | Merchants Agro Valley LTD Admin",
  description: "Browse and manage enterprise media assets.",
};

async function MediaContent() {
  await requireAdmin();
  return <MediaLibraryView />;
}

export default function AdminMediaPage() {
  return (
    <Suspense fallback={<AdminContentSkeleton />}>
      <MediaContent />
    </Suspense>
  );
}
