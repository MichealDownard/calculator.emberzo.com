export interface ScopeTier {
  id: string;
  label: string;
  description?: string;
  minPrice: number;
  maxPrice: number;
  estimatedHours: { min: number; max: number };
}

export interface ProjectType {
  id: string;
  label: string;
  description: string;
  scopeTiers: ScopeTier[];
  unit: "project" | "month";
}

export interface AddOn {
  id: string;
  label: string;
  description?: string;
  minModifier: number;
  maxModifier: number;
  appliesTo?: string[];
}

export const PROJECT_TYPES: ProjectType[] = [
  {
    id: "custom-react",
    label: "Custom React / Next.js website",
    description: "Custom-built site with React or Next.js",
    scopeTiers: [
      {
        id: "small",
        label: "Small (5–10 pages)",
        minPrice: 1500,
        maxPrice: 5000,
        estimatedHours: { min: 40, max: 100 },
      },
      {
        id: "medium",
        label: "Medium (10–25 pages)",
        minPrice: 5000,
        maxPrice: 12000,
        estimatedHours: { min: 100, max: 200 },
      },
      {
        id: "large",
        label: "Large (25+ pages)",
        minPrice: 8000,
        maxPrice: 25000,
        estimatedHours: { min: 200, max: 400 },
      },
    ],
    unit: "project",
  },
  {
    id: "shopify-customisation",
    label: "Shopify theme customisation",
    description: "Changes to an existing Shopify theme",
    scopeTiers: [
      {
        id: "small",
        label: "Small (tweaks, few sections)",
        minPrice: 300,
        maxPrice: 1500,
        estimatedHours: { min: 8, max: 30 },
      },
      {
        id: "medium",
        label: "Medium (new sections, layout)",
        minPrice: 1000,
        maxPrice: 4000,
        estimatedHours: { min: 30, max: 60 },
      },
      {
        id: "large",
        label: "Large (heavy customisation)",
        minPrice: 3000,
        maxPrice: 6000,
        estimatedHours: { min: 60, max: 100 },
      },
    ],
    unit: "project",
  },
  {
    id: "shopify-custom-theme",
    label: "Shopify custom theme",
    description: "Bespoke theme built from scratch",
    scopeTiers: [
      {
        id: "small",
        label: "Small (limited templates)",
        minPrice: 2000,
        maxPrice: 6000,
        estimatedHours: { min: 40, max: 100 },
      },
      {
        id: "medium",
        label: "Medium (full custom)",
        minPrice: 6000,
        maxPrice: 12000,
        estimatedHours: { min: 100, max: 200 },
      },
      {
        id: "large",
        label: "Large (premium, advanced)",
        minPrice: 12000,
        maxPrice: 20000,
        estimatedHours: { min: 200, max: 350 },
      },
    ],
    unit: "project",
  },
  {
    id: "maintenance",
    label: "Site updates & maintenance",
    description: "Ongoing support and updates",
    scopeTiers: [
      {
        id: "small",
        label: "Small business site",
        minPrice: 50,
        maxPrice: 150,
        estimatedHours: { min: 1, max: 3.5 },
      },
      {
        id: "medium",
        label: "E-commerce site",
        minPrice: 100,
        maxPrice: 300,
        estimatedHours: { min: 2, max: 7 },
      },
      {
        id: "large",
        label: "Custom / complex site",
        minPrice: 300,
        maxPrice: 1500,
        estimatedHours: { min: 7, max: 33 },
      },
    ],
    unit: "month",
  },
  {
    id: "ecommerce-features",
    label: "E-commerce features / store build",
    description: "Shopify or e-commerce build/features",
    scopeTiers: [
      {
        id: "small",
        label: "Standard store build",
        minPrice: 1000,
        maxPrice: 3000,
        estimatedHours: { min: 25, max: 60 },
      },
      {
        id: "medium",
        label: "Custom features & integrations",
        minPrice: 3000,
        maxPrice: 10000,
        estimatedHours: { min: 60, max: 150 },
      },
      {
        id: "large",
        label: "Complex e-commerce",
        minPrice: 8000,
        maxPrice: 20000,
        estimatedHours: { min: 150, max: 300 },
      },
    ],
    unit: "project",
  },
  {
    id: "api-integrations",
    label: "API integrations",
    description: "Connect systems and third-party APIs",
    scopeTiers: [
      {
        id: "small",
        label: "Simple (one API)",
        minPrice: 300,
        maxPrice: 1000,
        estimatedHours: { min: 8, max: 20 },
      },
      {
        id: "medium",
        label: "Standard (1–2 integrations)",
        minPrice: 1000,
        maxPrice: 2500,
        estimatedHours: { min: 20, max: 40 },
      },
      {
        id: "large",
        label: "Complex (multiple APIs)",
        minPrice: 2000,
        maxPrice: 4000,
        estimatedHours: { min: 40, max: 80 },
      },
    ],
    unit: "project",
  },
  {
    id: "product-work",
    label: "Product work (copy, photography, upload)",
    description: "Product descriptions, photos, data entry",
    scopeTiers: [
      {
        id: "small",
        label: "Descriptions (per 10 SKUs)",
        minPrice: 500,
        maxPrice: 2000,
        estimatedHours: { min: 5, max: 15 },
      },
      {
        id: "medium",
        label: "Photography (per day)",
        minPrice: 500,
        maxPrice: 1000,
        estimatedHours: { min: 8, max: 8 },
      },
      {
        id: "large",
        label: "Upload & formatting (hourly)",
        minPrice: 25,
        maxPrice: 100,
        estimatedHours: { min: 10, max: 40 },
      },
    ],
    unit: "project",
  },
];

export const ADD_ONS: AddOn[] = [
  {
    id: "seo-setup",
    label: "SEO setup",
    minModifier: 200,
    maxModifier: 500,
    appliesTo: ["all"],
  },
  {
    id: "analytics-setup",
    label: "Analytics setup",
    minModifier: 100,
    maxModifier: 300,
    appliesTo: ["all"],
  },
  {
    id: "cms-integration",
    label: "CMS integration",
    minModifier: 300,
    maxModifier: 800,
    appliesTo: ["custom-react", "ecommerce-features"],
  },
  {
    id: "extra-api",
    label: "Extra API integration",
    minModifier: 300,
    maxModifier: 1500,
    appliesTo: ["all"],
  },
  {
    id: "website-copy",
    label: "Website copy (per page)",
    minModifier: 200,
    maxModifier: 350,
    appliesTo: [
      "custom-react",
      "shopify-custom-theme",
      "shopify-customisation",
    ],
  },
  {
    id: "product-photography",
    label: "Product photography (day)",
    minModifier: 500,
    maxModifier: 1000,
    appliesTo: [
      "ecommerce-features",
      "shopify-customisation",
      "shopify-custom-theme",
      "product-work",
    ],
  },
  {
    id: "product-descriptions",
    label: "Product descriptions (per 10 SKUs)",
    minModifier: 500,
    maxModifier: 2000,
    appliesTo: ["ecommerce-features", "product-work"],
  },
];

export function getAddOnsForProject(projectTypeId: string | null): AddOn[] {
  if (!projectTypeId) return [];
  return ADD_ONS.filter(
    (a) =>
      !a.appliesTo ||
      a.appliesTo.includes("all") ||
      a.appliesTo.includes(projectTypeId),
  );
}
