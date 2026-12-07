export interface ProductTypeOption {
  value: string;
  label: string;
  volumeFieldLabel: string;
  defaultUnits: string[];
}

export const PRODUCT_TYPE_OPTIONS: ProductTypeOption[] = [
  {
    value: "LIVESTOCK_MEAT",
    label: "Livestock & Meat (Cattle, Goat, Duck, Poultry)",
    volumeFieldLabel: "Target Volume / Containers",
    defaultUnits: [
      "500 Metric Tons",
      "1 FCL (Full Container Load)",
      "5 FCL",
      "10+ FCL Continuous Contract",
      "Trial / Sample Shipment",
    ],
  },
  {
    value: "DAIRY_LIQUID",
    label: "Dairy & Liquid Products (Milk, Ghee, Chilled Dairy)",
    volumeFieldLabel: "Target Volume / Supply Capacity",
    defaultUnits: [
      "10,000 Liters / Week",
      "50,000 Liters / Month",
      "1 Insulated Road Tanker",
      "5+ Tankers Continuous Contract",
      "Trial / Sample Batch",
    ],
  },
  {
    value: "POULTRY_EGGS",
    label: "Poultry & Table Eggs",
    volumeFieldLabel: "Target Volume / Cartons & Containers",
    defaultUnits: [
      "500 Egg Cartons",
      "1 Reefer Container (FCL)",
      "5 FCL",
      "10+ FCL Continuous Contract",
      "Trial / Sample Shipment",
    ],
  },
  {
    value: "AQUACULTURE",
    label: "Fisheries & Aquaculture",
    volumeFieldLabel: "Target Volume / Containers",
    defaultUnits: [
      "100 Metric Tons",
      "1 Reefer Container (FCL)",
      "5 FCL",
      "10+ FCL Continuous Contract",
      "Trial / Sample Shipment",
    ],
  },
  {
    value: "FEED_FERTILIZER",
    label: "Feed Milling & Bio-Fertilizer",
    volumeFieldLabel: "Target Tonnage / Bulk Supply",
    defaultUnits: [
      "50 Metric Tons",
      "250 Metric Tons",
      "500 Metric Tons",
      "1,000+ Metric Tons Annual Contract",
      "Trial / Sample Bag Lot",
    ],
  },
  {
    value: "RENEWABLE_ENERGY",
    label: "Renewable Energy (Biogas & Solar PV)",
    volumeFieldLabel: "Target Capacity / Offtake Scope",
    defaultUnits: [
      "100 kW – 500 kW Plant",
      "1 MW+ Industrial PPA",
      "Biogas Feedstock / Offtake Contract",
      "Technical Site Audit",
    ],
  },
];

export function getProductTypeMeta(productType?: string | null): ProductTypeOption {
  return (
    PRODUCT_TYPE_OPTIONS.find((opt) => opt.value === productType) ||
    PRODUCT_TYPE_OPTIONS[0]
  );
}

/**
 * Resolves the inquiry volume options for a product:
 * 1) Admin-configured custom/selected `inquiryUnits` if non-empty
 * 2) Preset defaults for `productType`
 * 3) Smart fallback based on slug (e.g. dairy-farming -> DAIRY_LIQUID)
 */
export function resolveInquiryUnits(
  productType?: string | null,
  inquiryUnits?: unknown,
  slug?: string | null
): { label: string; units: string[] } {
  const inferredType =
    productType ||
    (slug?.includes("dairy")
      ? "DAIRY_LIQUID"
      : slug?.includes("bio-gas") || slug?.includes("solar")
      ? "RENEWABLE_ENERGY"
      : slug?.includes("fish")
      ? "AQUACULTURE"
      : slug?.includes("feed") || slug?.includes("fertilizer")
      ? "FEED_FERTILIZER"
      : slug?.includes("layer")
      ? "POULTRY_EGGS"
      : "LIVESTOCK_MEAT");

  const meta = getProductTypeMeta(inferredType);

  if (Array.isArray(inquiryUnits)) {
    const cleaned = inquiryUnits
      .filter((u): u is string => typeof u === "string" && u.trim().length > 0)
      .map((u) => u.trim());
    if (cleaned.length > 0) {
      return { label: meta.volumeFieldLabel, units: cleaned };
    }
  }

  return { label: meta.volumeFieldLabel, units: meta.defaultUnits };
}
