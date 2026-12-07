import prisma from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export interface LifecycleStep {
  stepNumber: number;
  title: string;
  description: string;
  imageUrl: string;
}

export function normalizeLifecycleSteps(data: unknown): LifecycleStep[] {
  if (!data) return [];
  if (Array.isArray(data)) {
    return data.map((item: { stepNumber?: number; title?: string; description?: string; desc?: string; imageUrl?: string; image?: string }, idx: number) => ({
      stepNumber: item.stepNumber || idx + 1,
      title: item.title || `Stage 0${idx + 1}`,
      description: item.description || item.desc || "",
      imageUrl: item.imageUrl || item.image || "",
    }));
  }
  if (typeof data === "object") {
    const obj = data as Record<string, string>;
    const steps: LifecycleStep[] = [];
    for (let i = 1; i <= 5; i++) {
      const img = obj[`step${i}`];
      if (img) {
        steps.push({
          stepNumber: i,
          title: obj[`step${i}Title`] || `Production Phase 0${i}`,
          description: obj[`step${i}Desc`] || "",
          imageUrl: img,
        });
      }
    }
    return steps;
  }
  return [];
}

export interface ProductArchiveItem {
  id: string;
  commodityName: string;
  mainTitle?: string | null;
  serviceTitle?: string | null;
  shortDescription?: string | null;
  slug: string;
  division: string | null;
  cardBadgeText: string | null;
  categoryId: string | null;
  description: string;
  image: string | null;
  displayOrder: number;
  status: string;
  breedSpeciesVariety: string | null;
  farmingHusbandryMethod: string | null;
  processingColdChainTech: string | null;
  cutsPackagingFormats: string | null;
  certificationsStandards: string | null;
  exportLogisticsShipping: string | null;
  productType?: string | null;
  inquiryUnits?: unknown;
  lifecycleImages: unknown;
  category: {
    id: string;
    name: string;
    slug: string;
  } | null;
}

export const getArchiveProducts = unstable_cache(
  async (): Promise<ProductArchiveItem[]> => {
    try {
      const records = await prisma.product.findMany({
        where: {
          status: "ACTIVE",
        },
        orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
        include: {
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
      });

      return records.map((r) => ({
        id: r.id,
        commodityName: r.commodityName,
        mainTitle: r.mainTitle,
        serviceTitle: r.serviceTitle,
        shortDescription: r.shortDescription,
        slug: r.slug,
        division: r.division,
        cardBadgeText: r.cardBadgeText,
        categoryId: r.categoryId,
        description: r.description,
        image: r.image,
        displayOrder: r.displayOrder,
        status: r.status,
        breedSpeciesVariety: r.breedSpeciesVariety,
        farmingHusbandryMethod: r.farmingHusbandryMethod,
        processingColdChainTech: r.processingColdChainTech,
        cutsPackagingFormats: r.cutsPackagingFormats,
        certificationsStandards: r.certificationsStandards,
        exportLogisticsShipping: r.exportLogisticsShipping,
        lifecycleImages: r.lifecycleImages,
        category: r.category,
      }));
    } catch {
      return [];
    }
  },
  ["archive-products"],
  {
    tags: ["archive-products"],
    revalidate: 60,
  }
);

export const getProductBySlug = unstable_cache(
  async (slug: string): Promise<ProductArchiveItem | null> => {
    try {
      const normalizedSlug = slug.startsWith("/") ? slug : `/${slug}`;
      const record = await prisma.product.findUnique({
        where: { slug: normalizedSlug },
        include: {
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
      });

      if (!record || record.status !== "ACTIVE") return null;

      return {
        id: record.id,
        commodityName: record.commodityName,
        mainTitle: record.mainTitle,
        serviceTitle: record.serviceTitle,
        shortDescription: record.shortDescription,
        slug: record.slug,
        division: record.division,
        cardBadgeText: record.cardBadgeText,
        categoryId: record.categoryId,
        description: record.description,
        image: record.image,
        displayOrder: record.displayOrder,
        status: record.status,
        breedSpeciesVariety: record.breedSpeciesVariety,
        farmingHusbandryMethod: record.farmingHusbandryMethod,
        processingColdChainTech: record.processingColdChainTech,
        cutsPackagingFormats: record.cutsPackagingFormats,
        certificationsStandards: record.certificationsStandards,
        exportLogisticsShipping: record.exportLogisticsShipping,
        productType: record.productType,
        inquiryUnits: record.inquiryUnits,
        lifecycleImages: record.lifecycleImages,
        category: record.category,
      };
    } catch {
      return null;
    }
  },
  ["product-by-slug"],
  {
    tags: ["archive-products"],
    revalidate: 60,
  }
);

export const getRelatedProducts = unstable_cache(
  async (currentSlug: string, categoryId: string | null): Promise<ProductArchiveItem[]> => {
    try {
      const normalizedSlug = currentSlug.startsWith("/") ? currentSlug : `/${currentSlug}`;
      const records = await prisma.product.findMany({
        where: {
          status: "ACTIVE",
          slug: { not: normalizedSlug },
          ...(categoryId ? { categoryId } : {}),
        },
        take: 3,
        include: {
          category: {
            select: { id: true, name: true, slug: true },
          },
        },
      });

      return records.map((r) => ({
        id: r.id,
        commodityName: r.commodityName,
        mainTitle: r.mainTitle,
        serviceTitle: r.serviceTitle,
        shortDescription: r.shortDescription,
        slug: r.slug,
        division: r.division,
        cardBadgeText: r.cardBadgeText,
        categoryId: r.categoryId,
        description: r.description,
        image: r.image,
        displayOrder: r.displayOrder,
        status: r.status,
        breedSpeciesVariety: r.breedSpeciesVariety,
        farmingHusbandryMethod: r.farmingHusbandryMethod,
        processingColdChainTech: r.processingColdChainTech,
        cutsPackagingFormats: r.cutsPackagingFormats,
        certificationsStandards: r.certificationsStandards,
        exportLogisticsShipping: r.exportLogisticsShipping,
        lifecycleImages: r.lifecycleImages,
        category: r.category,
      }));
    } catch {
      return [];
    }
  },
  ["related-products"],
  {
    tags: ["archive-products"],
    revalidate: 60,
  }
);
