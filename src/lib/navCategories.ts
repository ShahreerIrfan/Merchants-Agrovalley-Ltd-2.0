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
    id: "phase-01",
    name: "Phase-01: Agro-Industrial Base",
    slug: "/phase-01",
    description: "Layer Chicken Aviaries, Automated Feed Mill, Biogas Cogeneration, Solar PV & Bio-Fertilizer.",
    productsCount: 5,
  },
  {
    id: "phase-02",
    name: "Phase-02: Commercial Livestock",
    slug: "/phase-02",
    description: "Commercial Feedlot Cattle Farming, Beef Processing & Automated Commercial Dairy.",
    productsCount: 2,
  },
  {
    id: "phase-03",
    name: "Phase-03: Sylhet Regional Verticals",
    slug: "/phase-03",
    description: "Black Bengal Goat Breeding, Halal Abattoir, Wetland Duck Rearing & Commercial Aquaculture.",
    productsCount: 3,
  },
  {
    id: "phase-04",
    name: "Phase-04: Poultry Breeding Hatchery",
    slug: "/phase-04",
    description: "Multi-Stage Automated Setters, In-Ovo Vaccination & Day-Old Chick (DOC) Distribution.",
    productsCount: 1,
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
