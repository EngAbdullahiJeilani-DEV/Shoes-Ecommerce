import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { useProducts } from '../context/ProductContext';
import { useOrders } from '../context/OrderContext';
import { getBestSellerIds } from '../utils/calculations';
import { getSwatchHex } from '../data/products';

const ITEMS_PER_PAGE = 9;

export default function Products() {
  const { products, categories } = useProducts();
  const { orders } = useOrders();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'All'
  );
  const [selectedBrand, setSelectedBrand] = useState(
    searchParams.get('brand') || 'All'
  );
  const [selectedQuality, setSelectedQuality] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'featured');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramSearch = searchParams.get('search');
    const paramSort = searchParams.get('sort');
    if (paramCat) setSelectedCategory(paramCat);
    if (paramSearch !== null) setSearch(paramSearch);
    if (paramSort) setSortBy(paramSort);
  }, [searchParams]);

  const brands = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.brand))).sort()],
    [products]
  );

  const qualities = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.quality))).sort()],
    [products]
  );

  const allColors = useMemo(
    () =>
      ['All', ...Array.from(new Set(products.flatMap((p) => p.colors || []))).sort()],
    [products]
  );

  const popularityMap = useMemo(() => {
    const list = getBestSellerIds(orders, 100);
    const map = {};
    list.forEach(({ id, sold }) => {
      map[id] = sold;
    });
    return map;
  }, [orders]);

  const filtered = useMemo(() => {
    let list = [...products];
    const q = search.trim().toLowerCase();

    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (selectedBrand !== 'All') {
      list = list.filter((p) => p.brand === selectedBrand);
    }
    if (selectedQuality !== 'All') {
      list = list.filter((p) => p.quality === selectedQuality);
    }
    if (selectedColor !== 'All') {
      list = list.filter((p) => (p.colors || []).includes(selectedColor));
    }
    if (minPrice !== '' && !Number.isNaN(Number(minPrice))) {
      list = list.filter((p) => Number(p.price) >= Number(minPrice));
    }
    if (maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
      list = list.filter((p) => Number(p.price) <= Number(maxPrice));
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case 'price-desc':
        list.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case 'newest':
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'popular':
        list.sort(
          (a, b) =>
            (popularityMap[b.id] || 0) - (popularityMap[a.id] || 0) ||
            (b.rating || 0) - (a.rating || 0)
        );
        break;
      default:
        list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }

    return list;
  }, [
    products,
    search,
    selectedCategory,
    selectedBrand,
    selectedQuality,
    selectedColor,
    minPrice,
    maxPrice,
    sortBy,
    popularityMap,
  ]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedBrand('All');
    setSelectedQuality('All');
    setSelectedColor('All');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('featured');
    setVisibleCount(ITEMS_PER_PAGE);
    setSearchParams({});
  };

  const shownProducts = filtered.slice(0, visibleCount);

  const filterPanel = (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#111111] mb-3">
          Category
        </h3>
        <div className="space-y-1.5">
          {['All', ...categories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(ITEMS_PER_PAGE);
              }}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#111111] text-[#D6FF00] font-bold'
                  : 'text-[#333333] hover:bg-[#F4F4F4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#111111] mb-3">
          Price Range ($)
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min"
            className="h-10 px-3 rounded-xl border border-neutral-300 text-sm focus:border-[#111111] focus:outline-none"
          />
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max"
            className="h-10 px-3 rounded-xl border border-neutral-300 text-sm focus:border-[#111111] focus:outline-none"
          />
        </div>
      </div>

      {/* Brand */}
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#111111] mb-3">
          Brand
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setSelectedBrand(brand)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                selectedBrand === brand
                  ? 'bg-[#D6FF00] border-[#111111] text-[#111111] font-bold'
                  : 'bg-white border-neutral-300 text-[#333333] hover:border-[#111111]'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Quality */}
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#111111] mb-3">
          Quality Tier
        </h3>
        <select
          value={selectedQuality}
          onChange={(e) => setSelectedQuality(e.target.value)}
          className="w-full h-10 px-3 rounded-xl border border-neutral-300 text-sm bg-white focus:border-[#111111] focus:outline-none"
        >
          {qualities.map((q) => (
            <option key={q} value={q}>
              {q === 'All' ? 'All Quality Tiers' : q}
            </option>
          ))}
        </select>
      </div>

      {/* Color */}
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#111111] mb-3">
          Color
        </h3>
        <div className="flex flex-wrap gap-2">
          {allColors.map((color) => {
            const active = selectedColor === color;
            if (color === 'All') {
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor('All')}
                  className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer ${
                    active
                      ? 'bg-[#111111] text-[#D6FF00] border-[#111111]'
                      : 'border-neutral-300 text-[#333333]'
                  }`}
                >
                  All
                </button>
              );
            }
            return (
              <button
                key={color}
                type="button"
                title={color}
                onClick={() => setSelectedColor(color)}
                className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                  active ? 'border-[#111111] scale-115 ring-2 ring-[#D6FF00]' : 'border-neutral-300'
                }`}
                style={{ backgroundColor: getSwatchHex(color) }}
              />
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full h-10 rounded-xl border border-neutral-300 hover:border-[#111111] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Header Banner */}
      <div className="bg-[#111111] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D6FF00]">
            MAVRO Catalogue
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            {selectedCategory === 'All' ? 'All Footwear' : selectedCategory}
          </h1>
          <p className="mt-2 text-sm text-white/70">
            Showing {filtered.length} {filtered.length === 1 ? 'product' : 'products'} across 5 curated categories.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-neutral-200">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#333333]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(ITEMS_PER_PAGE);
              }}
              placeholder="Search by product name or brand..."
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden h-11 px-4 rounded-xl border border-neutral-300 text-sm font-bold flex items-center gap-2 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="hidden sm:inline text-xs font-bold uppercase tracking-wider text-[#333333]/65">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-11 px-3.5 rounded-xl border border-neutral-300 bg-white text-sm font-semibold focus:border-[#111111] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest</option>
                <option value="popular">Popularity</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 p-6 rounded-2xl bg-[#F4F4F4]/60 border border-neutral-200/80">
              {filterPanel}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {shownProducts.length === 0 ? (
              <div className="p-16 rounded-3xl bg-[#F4F4F4] text-center">
                <h2 className="font-display text-xl font-extrabold text-[#111111]">
                  No shoes match your filters
                </h2>
                <p className="mt-2 text-sm text-[#333333]/75">
                  Try clearing one or more filters to explore our full collection.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 h-11 px-6 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {shownProducts.map((product, idx) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={idx}
                      onQuickView={setQuickViewProduct}
                    />
                  ))}
                </div>

                {visibleCount < filtered.length && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                      className="h-12 px-8 rounded-xl bg-[#111111] text-[#D6FF00] hover:bg-[#D6FF00] hover:text-[#111111] text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Load More Products ({filtered.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-[#111111]/60 backdrop-blur-xs"
          />
          <aside className="relative w-80 max-w-[85vw] h-full bg-white shadow-2xl flex flex-col">
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold">Filter Footwear</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-full hover:bg-[#F4F4F4] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterPanel}</div>
            <div className="p-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full h-11 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Show {filtered.length} Results
              </button>
            </div>
          </aside>
        </div>
      )}

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}
