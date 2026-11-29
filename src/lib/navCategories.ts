import prisma from "@/lib/prisma";
import { unstable_cache } from "next/cache";

export interface NavCategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  productsCount: number;
}

export const FALLBACK_NAV_CATEGORIES: NavCategoryItem[] = [
  {
    id: "cmww230l50000tslsb0h6gdvq",
    name: "Phase-01 - chattogram Region",
    slug: "/phase-01-chattogram-region",
    description: "Layer Chicken Aviaries, Automated Feed Mill, Biogas Cogeneration, Solar PV & Bio-Fertilizer (Chattogram).",
    productsCount: 5,
  },
  {
    id: "cmww230or0001tslsb5c2e4j8",
    name: "Phase-02 - chattogram Region",
    slug: "/phase-02-chattogram-region",
    description: "Commercial Feedlot Cattle Farming, Beef Processing & Automated Commercial Dairy (Chattogram).",
    productsCount: 2,
  },
  {
    id: "cmww230sx0003tslsr8z2f7l1",
    name: "Phase -03 -  chattogram Region",
    slug: "/phase-03-chattogram-region",
    description: "Multi-Stage Automated Setters, In-Ovo Vaccination & Day-Old Chick (DOC) Distribution (Chattogram).",
    productsCount: 1,
  },
  {
    id: "cmww230r20002tslspdakui68",
    name: "Phase -03 -  Sylhet Region",
    slug: "/phase-03-sylhet-region",
    description: "Black Bengal Goat Breeding, Halal Abattoir, Wetland Duck Rearing & Commercial Aquaculture (Sylhet).",
    productsCount: 3,
  },
];

export const getNavCategories = unstable_cache(
  async (): Promise<NavCategoryItem[]> => {
    try {
      const records = await prisma.category.findMany({
        orderBy: { createdAt: "asc" },
        include: {
          _count: { select: { products: true } },
        },
      });

      if (!records || records.length === 0) {
        return FALLBACK_NAV_CATEGORIES;
      }

      return records.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        description: c.description,
        productsCount: c._count.products,
      }));
    } catch {
      return FALLBACK_NAV_CATEGORIES;
    }
  },
  ["nav-categories"],
  {
    tags: ["nav-categories"],
    revalidate: 60,
  }
);
