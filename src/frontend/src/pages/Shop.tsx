import { useSearch } from "@tanstack/react-router";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { products, subcategoryMap } from "../data/products";

const categories = [
  "All",
  "Seating Furniture",
  "Bedroom Furniture",
  "Living Room Furniture",
  "Dining Room Furniture",
  "Storage Furniture",
  "Office Furniture",
  "Outdoor Furniture",
  "Study Furniture",
  "Kids Furniture",
  "Decor / Utility Furniture",
];
const sortOptions = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Top Rated", value: "rating" },
];

type ShopSearch = { q?: string; category?: string; filter?: string };

export default function Shop() {
  const search = useSearch({ strict: false }) as ShopSearch;
  const [selectedCategory, setSelectedCategory] = useState<string>(
    search.category || "All",
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 70000]);
  const [sortBy, setSortBy] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const searchQuery = search.q || "";

  const subcategories = useMemo(
    () =>
      selectedCategory !== "All"
        ? (subcategoryMap[selectedCategory] ?? [])
        : [],
    [selectedCategory],
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedSubcategory("All");
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.filter) list = list.filter((p) => p.badge === search.filter);
    if (selectedCategory !== "All")
      list = list.filter((p) => p.category === selectedCategory);
    if (selectedSubcategory !== "All")
      list = list.filter((p) => p.subcategory === selectedSubcategory);
    list = list.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1],
    );
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q),
      );
    }
    if (sortBy === "price_asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price_desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [
    selectedCategory,
    selectedSubcategory,
    priceRange,
    searchQuery,
    sortBy,
    search.filter,
  ]);

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "var(--fm-background)" }}
    >
      <div
        className="py-10 text-center"
        style={{
          backgroundColor: "var(--fm-beige)",
          borderBottom: "1px solid var(--fm-border)",
        }}
      >
        <p className="section-title mb-2">Browse Our</p>
        <h1
          className="font-serif text-3xl font-bold"
          style={{ color: "var(--fm-brown-primary)" }}
        >
          {searchQuery ? `Results for "${searchQuery}"` : "Shop All Furniture"}
        </h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex gap-8">
          <aside
            className="hidden lg:block w-64 shrink-0"
            data-ocid="shop.panel"
          >
            <FilterPanel
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={handleCategoryChange}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
            />
          </aside>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <p
                className="text-sm"
                style={{ color: "var(--fm-brown-secondary)" }}
              >
                {filtered.length} product{filtered.length !== 1 ? "s" : ""}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="lg:hidden flex items-center gap-2 px-3 py-1.5 rounded text-xs btn-outline-espresso"
                  onClick={() => setFiltersOpen(!filtersOpen)}
                  data-ocid="shop.toggle"
                >
                  <SlidersHorizontal size={13} />
                  Filters
                </button>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none pl-3 pr-8 py-1.5 text-xs rounded outline-none font-sans cursor-pointer"
                    style={{
                      backgroundColor: "var(--fm-beige)",
                      border: "1px solid var(--fm-border)",
                      color: "var(--fm-brown-primary)",
                    }}
                    data-ocid="shop.select"
                  >
                    {sortOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={12}
                    className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: "var(--fm-brown-secondary)" }}
                  />
                </div>
              </div>
            </div>

            {/* Subcategory chips — shown when a category is active */}
            {subcategories.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6" data-ocid="shop.panel">
                <button
                  type="button"
                  onClick={() => setSelectedSubcategory("All")}
                  className="px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-all"
                  style={{
                    backgroundColor:
                      selectedSubcategory === "All"
                        ? "var(--fm-gold)"
                        : "transparent",
                    color:
                      selectedSubcategory === "All"
                        ? "white"
                        : "var(--fm-brown-primary)",
                    border:
                      selectedSubcategory === "All"
                        ? "1.5px solid var(--fm-gold)"
                        : "1.5px solid var(--fm-border)",
                  }}
                  data-ocid="shop.tab"
                >
                  All {selectedCategory}
                </button>
                {subcategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubcategory(sub)}
                    className="px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-all"
                    style={{
                      backgroundColor:
                        selectedSubcategory === sub
                          ? "var(--fm-gold)"
                          : "transparent",
                      color:
                        selectedSubcategory === sub
                          ? "white"
                          : "var(--fm-brown-primary)",
                      border:
                        selectedSubcategory === sub
                          ? "1.5px solid var(--fm-gold)"
                          : "1.5px solid var(--fm-border)",
                    }}
                    data-ocid="shop.tab"
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}

            {filtersOpen && (
              <div
                className="lg:hidden mb-6 p-5 rounded-xl"
                style={{
                  backgroundColor: "var(--fm-beige)",
                  border: "1px solid var(--fm-border)",
                }}
                data-ocid="shop.panel"
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="font-sans font-semibold text-sm"
                    style={{ color: "var(--fm-brown-primary)" }}
                  >
                    Filters
                  </span>
                  <button type="button" onClick={() => setFiltersOpen(false)}>
                    <X size={16} />
                  </button>
                </div>
                <FilterPanel
                  categories={categories}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={handleCategoryChange}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                />
              </div>
            )}
            {filtered.length === 0 ? (
              <div className="text-center py-20" data-ocid="shop.empty_state">
                <p
                  className="font-serif text-2xl mb-2"
                  style={{ color: "var(--fm-brown-primary)" }}
                >
                  No products found
                </p>
                <p
                  className="text-sm"
                  style={{ color: "var(--fm-brown-secondary)" }}
                >
                  Try adjusting your filters
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i + 1} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function FilterPanel({
  categories,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
}: {
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  priceRange: [number, number];
  setPriceRange: (r: [number, number]) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <p
          className="font-sans font-bold text-xs uppercase tracking-widest mb-3"
          style={{ color: "var(--fm-brown-primary)" }}
        >
          Category
        </p>
        <ul className="space-y-1">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="w-full text-left text-sm py-1.5 px-2 rounded transition-all font-sans"
                style={{
                  backgroundColor:
                    selectedCategory === cat ? "var(--fm-gold)" : "transparent",
                  color:
                    selectedCategory === cat
                      ? "white"
                      : "var(--fm-brown-secondary)",
                  fontWeight: selectedCategory === cat ? 600 : 400,
                }}
                data-ocid="shop.tab"
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p
          className="font-sans font-bold text-xs uppercase tracking-widest mb-3"
          style={{ color: "var(--fm-brown-primary)" }}
        >
          Price Range
        </p>
        <p
          className="text-xs mb-2"
          style={{ color: "var(--fm-brown-secondary)" }}
        >
          ₹{priceRange[0].toLocaleString("en-IN")} — ₹
          {priceRange[1].toLocaleString("en-IN")}
        </p>
        <input
          type="range"
          min={0}
          max={70000}
          step={1000}
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([priceRange[0], Number(e.target.value)])
          }
          className="w-full cursor-pointer"
          style={{ accentColor: "var(--fm-gold)" }}
          data-ocid="shop.toggle"
        />
      </div>
    </div>
  );
}
