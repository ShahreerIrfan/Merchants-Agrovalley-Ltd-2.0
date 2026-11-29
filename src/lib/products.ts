import prisma from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export interface ProductArchiveItem {
  id: string;
  commodityName: string;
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
