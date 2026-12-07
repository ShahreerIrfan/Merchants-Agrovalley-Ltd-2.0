"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";

const SubmitInquirySchema = z
  .object({
    commodityName: z.string().trim().min(2, "Commodity is required").max(160),
    name: z.string().trim().min(2, "Contact name must be at least 2 characters").max(120),
    email: z.string().trim().email("Valid corporate email is required").max(160),
    phone: z.string().trim().min(5, "Phone / WhatsApp is required").max(50),
    company: z.string().trim().max(160).optional().default(""),
    targetVolume: z.string().trim().max(120).optional().default(""),
    specifications: z.string().trim().max(2000).optional().default(""),
  })
  .strict();

export async function submitTradeInquiryAction(input: {
  commodityName: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  targetVolume?: string;
  specifications?: string;
}): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const validated = SubmitInquirySchema.safeParse(input);
    if (!validated.success) {
      return {
        success: false,
        error: validated.error.issues[0]?.message || "Invalid inquiry details.",
      };
    }

    const { commodityName, name, email, phone, company, targetVolume, specifications } =
      validated.data;

    const subject = `Trade Inquiry: ${commodityName}${targetVolume ? ` (${targetVolume})` : ""}`;
    const messageLines = [
      `Commodity / Service: ${commodityName}`,
      company ? `Company / Importer: ${company}` : null,
      targetVolume ? `Target Volume / Capacity: ${targetVolume}` : null,
      specifications ? `Specifications & Destination:\n${specifications}` : null,
    ].filter(Boolean);

    const inquiry = await prisma.inquiry.create({
      data: {
        name,
        email,
        phone,
        subject,
        message: messageLines.join("\n\n"),
      },
      select: { id: true },
    });

    revalidatePath("/admin/inquiries");
    revalidatePath("/admin/dashboard");

    return { success: true, id: inquiry.id };
  } catch {
    return {
      success: false,
      error: "Unable to submit inquiry at this moment. Please try again later.",
    };
  }
}
