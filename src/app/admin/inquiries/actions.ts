"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { revalidatePath } from "next/cache";

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

// 1. READ: Fetch all inquiries
export async function getInquiriesAction(): Promise<{
  success: boolean;
  inquiries: InquiryItem[];
  error?: string;
}> {
  try {
    await requireAdmin();

    const records = await prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
    });

    const inquiries: InquiryItem[] = records.map((inq) => ({
      id: inq.id,
      name: inq.name,
      email: inq.email,
      phone: inq.phone,
      subject: inq.subject,
      message: inq.message,
      isRead: inq.isRead,
      createdAt: inq.createdAt.toISOString(),
    }));

    return { success: true, inquiries };
  } catch {
    return {
      success: false,
      inquiries: [],
      error: "Failed to fetch inquiries from database.",
    };
  }
}

// 2. UPDATE: Toggle read / unread status
export async function toggleInquiryReadAction(
  id: string,
  isRead: boolean
): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    await requireAdmin();

    await prisma.inquiry.update({
      where: { id },
      data: { isRead },
    });

    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/inquiries");

    return { success: true };
  } catch {
    return {
      success: false,
      error: "Failed to update inquiry status.",
    };
  }
}

// 3. DELETE: Remove inquiry
export async function deleteInquiryAction(id: string): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    await requireAdmin();

    await prisma.inquiry.delete({
      where: { id },
    });

    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/inquiries");

    return { success: true };
  } catch {
    return {
      success: false,
      error: "Failed to delete inquiry.",
    };
  }
}
