import { asc, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { categories } from "@/db/schema";

export interface CategoryNode {
  id: string;
  parent_id: string | null;
  name_bn: string;
  name_en: string;
  description?: string | null;
  icon: string;
  sort_order: number;
  is_active: number;
  children: CategoryNode[];
}

export const DEFAULT_CATEGORY_TREE: CategoryNode[] = [
  {
    id: "plot",
    parent_id: null,
    name_bn: "প্লট",
    name_en: "Plot",
    icon: "landscape",
    sort_order: 1,
    is_active: 1,
    children: [
      {
        id: "commercial-plot",
        parent_id: "plot",
        name_bn: "বাণিজ্যিক প্লট",
        name_en: "Commercial Plot",
        icon: "storefront",
        sort_order: 1,
        is_active: 1,
        children: [],
      },
      {
        id: "residential-plot",
        parent_id: "plot",
        name_bn: "আবাসিক প্লট",
        name_en: "Residential Plot",
        icon: "home",
        sort_order: 2,
        is_active: 1,
        children: [],
      },
    ],
  },
  {
    id: "flat",
    parent_id: null,
    name_bn: "ফ্ল্যাট",
    name_en: "Flat",
    icon: "apartment",
    sort_order: 2,
    is_active: 1,
    children: [
      {
        id: "residential-flat",
        parent_id: "flat",
        name_bn: "আবাসিক ফ্ল্যাট",
        name_en: "Residential Flat",
        icon: "apartment",
        sort_order: 1,
        is_active: 1,
        children: [],
      },
      {
        id: "commercial-flat",
        parent_id: "flat",
        name_bn: "বাণিজ্যিক ফ্ল্যাট",
        name_en: "Commercial Flat",
        icon: "business",
        sort_order: 2,
        is_active: 1,
        children: [],
      },
    ],
  },
  {
    id: "building",
    parent_id: null,
    name_bn: "বিল্ডিং",
    name_en: "Building",
    icon: "domain",
    sort_order: 3,
    is_active: 1,
    children: [
      {
        id: "commercial-building",
        parent_id: "building",
        name_bn: "বাণিজ্যিক",
        name_en: "Commercial",
        icon: "corporate_fare",
        sort_order: 1,
        is_active: 1,
        children: [],
      },
      {
        id: "residential-building",
        parent_id: "building",
        name_bn: "আবাসিক",
        name_en: "Residential",
        icon: "location_city",
        sort_order: 2,
        is_active: 1,
        children: [],
      },
      {
        id: "commercial-residential-building",
        parent_id: "building",
        name_bn: "বাণিজ্যিক ও আবাসিক",
        name_en: "Commercial & Residential",
        icon: "domain_add",
        sort_order: 3,
        is_active: 1,
        children: [],
      },
    ],
  },
  {
    id: "development-project",
    parent_id: null,
    name_bn: "ডেভেলপমেন্ট প্রোজেক্ট",
    name_en: "Development Project",
    icon: "handshake",
    sort_order: 4,
    is_active: 1,
    children: [],
  },
];

export async function getCategoryTree(includeInactive = false): Promise<CategoryNode[]> {
  try {
    const db = await getDb();
    const rows = await db
      .select()
      .from(categories)
      .where(isNull(categories.deleted_at))
      .orderBy(asc(categories.sort_order), asc(categories.created_at))
      .all();

    if (!rows || rows.length === 0) {
      return DEFAULT_CATEGORY_TREE;
    }

    const filtered = includeInactive ? rows : rows.filter((r) => r.is_active === 1);
    const map = new Map<string, CategoryNode>();
    const roots: CategoryNode[] = [];

    for (const r of filtered) {
      map.set(r.id, {
        id: r.id,
        parent_id: r.parent_id ?? null,
        name_bn: r.name_bn,
        name_en: r.name_en,
        description: r.description,
        icon: r.icon || "category",
        sort_order: r.sort_order ?? 0,
        is_active: r.is_active ?? 1,
        children: [],
      });
    }

    for (const node of map.values()) {
      if (node.parent_id && map.has(node.parent_id)) {
        map.get(node.parent_id)!.children.push(node);
      } else if (!node.parent_id) {
        roots.push(node);
      }
    }

    roots.sort((a, b) => a.sort_order - b.sort_order);
    for (const root of roots) {
      root.children.sort((a, b) => a.sort_order - b.sort_order);
    }

    return roots.length > 0 ? roots : DEFAULT_CATEGORY_TREE;
  } catch (err) {
    console.warn("[getCategoryTree] Fallback to default category tree:", err);
    return DEFAULT_CATEGORY_TREE;
  }
}

export function flattenCategoryTree(tree: CategoryNode[]): CategoryNode[] {
  const flat: CategoryNode[] = [];
  for (const parent of tree) {
    flat.push(parent);
    for (const child of parent.children) {
      flat.push(child);
    }
  }
  return flat;
}

export function expandCategoryMatchIds(categoryId: string, tree?: CategoryNode[]): string[] {
  const raw = (categoryId || "").toLowerCase().trim();
  if (!raw || raw === "all") return [];

  const ids = new Set<string>([raw]);
  const sourceTree = tree && tree.length > 0 ? tree : DEFAULT_CATEGORY_TREE;

  // If raw matches a main category, include all its children
  for (const parent of sourceTree) {
    if (parent.id === raw) {
      for (const c of parent.children) {
        ids.add(c.id);
      }
    }
  }

  // Legacy slug compatibility
  if (raw === "plot" || raw === "land") {
    ids.add("plot");
    ids.add("land");
    ids.add("commercial-plot");
    ids.add("residential-plot");
    ids.add("commercial_plot");
    ids.add("residential_plot");
  } else if (raw === "flat" || raw === "apartment" || raw === "residential-flat") {
    ids.add("flat");
    ids.add("apartment");
    ids.add("residential-flat");
    ids.add("flat_apartment");
    if (raw === "flat") {
      ids.add("commercial-flat");
    }
  } else if (raw === "building") {
    ids.add("building");
    ids.add("commercial-building");
    ids.add("residential-building");
    ids.add("commercial-residential-building");
    ids.add("commercial_building");
    ids.add("residential_building");
  } else if (
    raw === "development-project" ||
    raw === "development-land" ||
    raw === "developer-project" ||
    raw === "other" ||
    raw === "others"
  ) {
    ids.add("development-project");
    ids.add("development-land");
    ids.add("developer-project");
    ids.add("development_land");
    ids.add("developer_project");
  }

  return Array.from(ids);
}
