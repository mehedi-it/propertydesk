"use client";

import { useState } from "react";
import { CategoryOption, AreaOption, CategoryCounts, HomeSearchEngine } from "./home-search-engine";
import { HomePropertyShowcase } from "./home-property-showcase";
import { PublicProperty } from "@/lib/serializers/property";
import type { CategoryNode } from "@/lib/categories";
import type { ThanaItem, LocationAreaItem } from "@/lib/locations";

interface Props {
  categories: CategoryOption[];
  categoryTree?: CategoryNode[];
  thanas?: ThanaItem[];
  locationAreas?: LocationAreaItem[];
  areas: AreaOption[];
  counts: CategoryCounts;
  properties: PublicProperty[];
  initialCategory?: string;
}

export function HomeInteractiveWorkspace({
  categories,
  categoryTree,
  thanas = [],
  locationAreas = [],
  areas,
  counts,
  properties,
  initialCategory = "all",
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);

  return (
    <>
      {/* Search Engine & Category Filter Tabs */}
      <HomeSearchEngine
        categories={categories}
        categoryTree={categoryTree}
        thanas={thanas}
        locationAreas={locationAreas}
        areas={areas}
        counts={counts}
        selectedCategory={selectedCategory}
        onSelectCategory={(catId) => setSelectedCategory(catId)}
      />

      {/* Dynamic Property Sections (Featured, Latest, Verified, JV) */}
      <HomePropertyShowcase
        properties={properties}
        selectedCategory={selectedCategory}
        categoryTree={categoryTree}
      />
    </>
  );
}

