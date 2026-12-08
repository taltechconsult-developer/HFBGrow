import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, X, Search, RotateCcw, ChevronDown } from 'lucide-react';
import { Product, Category, Vendor } from '../../types';
import { api } from '../../services/api';
import { ProductCard } from '../../components/common/ProductCard';
import { formatNaira } from '../../utils/format';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Filter states
  const searchQuery = searchParams.get('q') || '';
  const selectedCategory = searchParams.get('category') || 'all';
  const selectedVendor = searchParams.get('vendorId') || 'all';
  const selectedMaterial = searchParams.get('material') || 'all';
  const selectedColour = searchParams.get('colour') || 'all';
  const inStockOnly = searchParams.get('inStock') === 'true';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const sortBy = searchParams.get('sort') || 'newest';

  useEffect(() => {
    async function loadMeta() {
      const [cats, vends] = await Promise.all([
        api.getCategories(),
        api.getVendors(),
      ]);
      if (cats.success) setCategories(cats.categories);
      if (vends.success) setVendors(vends.vendors);
    }
    loadMeta();
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const params: Record<string, any> = {};
        if (searchQuery) params.q = searchQuery;
        if (selectedCategory !== 'all') params.category = selectedCategory;
        if (selectedVendor !== 'all') params.vendorId = selectedVendor;
        if (selectedMaterial !== 'all') params.material = selectedMaterial;
        if (selectedColour !== 'all') params.colour = selectedColour;
        if (inStockOnly) params.inStock = 'true';
        if (minPrice) params.minPrice = minPrice;
        if (maxPrice) params.maxPrice = maxPrice;
        if (sortBy) params.sort = sortBy;

        const res = await api.getProducts(params);
        if (res.success) {
          setProducts(res.products);
        }
      } catch (err) {
        console.error('Fetch products error', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [searchParams]);

  const updateParam = (key: string, val: string) => {
    const updated = new URLSearchParams(searchParams);
    if (!val || val === 'all' || val === 'false') {
      updated.delete(key);
    } else {
      updated.set(key, val);
    }
    setSearchParams(updated);
  };

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const materialsList = ['Bouclé', 'Oak', 'Walnut', 'Leather', 'Marble', 'Teak', 'Rattan', 'Brass'];
  const coloursList = ['Ivory', 'Cognac', 'Emerald', 'Walnut', 'Beige', 'Sand', 'Graphite'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="border-b border-stone-200 pb-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Atelier Catalog</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
              Curated Furniture Marketplace
            </h1>
            <p className="text-stone-500 text-xs sm:text-sm mt-1">
              Showing {products.length} handcrafted pieces from verified African ateliers.
            </p>
          </div>

          {/* Sort selector & Mobile filter toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden px-3.5 py-2 rounded-lg border border-stone-300 text-stone-700 bg-white text-xs font-medium flex items-center gap-1.5 shadow-2xs"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-stone-500 hidden sm:inline">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800 text-xs font-medium focus:outline-none focus:border-amber-800"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filters Pill Bar (Interactive filter button dismissals) */}
        {(searchQuery || selectedCategory !== 'all' || selectedVendor !== 'all' || inStockOnly || minPrice || maxPrice) && (
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-stone-100 text-xs">
            <span className="text-stone-400 font-medium">Active filters:</span>
            {searchQuery && (
              <button
                onClick={() => updateParam('q', '')}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-200/80 hover:bg-stone-300 rounded text-stone-800"
              >
                <span>Query: "{searchQuery}"</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {selectedCategory !== 'all' && (
              <button
                onClick={() => updateParam('category', 'all')}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-200/80 hover:bg-stone-300 rounded text-stone-800"
              >
                <span>Category: {selectedCategory}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {selectedVendor !== 'all' && (
              <button
                onClick={() => updateParam('vendorId', 'all')}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-200/80 hover:bg-stone-300 rounded text-stone-800"
              >
                <span>Vendor Filter</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {inStockOnly && (
              <button
                onClick={() => updateParam('inStock', 'false')}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-200/80 hover:bg-stone-300 rounded text-stone-800"
              >
                <span>In Stock Only</span>
                <X className="w-3 h-3" />
              </button>
            )}
            <button
              onClick={handleResetFilters}
              className="text-amber-800 hover:underline font-semibold ml-2 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset all</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Grid Layout: Sidebar Filters + Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block space-y-6">
          <div className="bg-white rounded-xl p-5 border border-stone-200 shadow-2xs space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <h3 className="font-serif font-bold text-stone-900 text-sm flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-amber-800" />
                <span>Filter Catalog</span>
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-[11px] text-stone-500 hover:text-amber-800"
              >
                Reset
              </button>
            </div>

            {/* Keyword Search */}
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-2">
                Keyword Search
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => updateParam('q', e.target.value)}
                  placeholder="e.g. Bouclé sofa, marble..."
                  className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-stone-200 focus:outline-none focus:border-amber-800"
                />
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Categories Filter */}
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-2">
                Categories
              </label>
              <div className="space-y-1 text-xs">
                <button
                  onClick={() => updateParam('category', 'all')}
                  className={`w-full text-left px-2 py-1.5 rounded transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-amber-50 text-amber-900 font-bold'
                      : 'text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  All Categories
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => updateParam('category', c.name)}
                    className={`w-full text-left px-2 py-1.5 rounded flex items-center justify-between transition-colors ${
                      selectedCategory.toLowerCase() === c.name.toLowerCase()
                        ? 'bg-amber-50 text-amber-900 font-bold'
                        : 'text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <span className="truncate">{c.name}</span>
                    <span className="text-[10px] text-stone-400">{c.productCount}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Vendor Filter */}
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-2">
                Atelier Workshop
              </label>
              <select
                value={selectedVendor}
                onChange={(e) => updateParam('vendorId', e.target.value)}
                className="w-full text-xs p-2 rounded-lg border border-stone-200 bg-stone-50 focus:outline-none focus:border-amber-800"
              >
                <option value="all">All Master Ateliers</option>
                {vendors.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.businessName}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-2">
                Price Range (₦)
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <input
                  type="number"
                  placeholder="Min ₦"
                  value={minPrice}
                  onChange={(e) => updateParam('minPrice', e.target.value)}
                  className="w-full px-2 py-1.5 border border-stone-200 rounded text-xs"
                />
                <input
                  type="number"
                  placeholder="Max ₦"
                  value={maxPrice}
                  onChange={(e) => updateParam('maxPrice', e.target.value)}
                  className="w-full px-2 py-1.5 border border-stone-200 rounded text-xs"
                />
              </div>
            </div>

            {/* Material */}
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-2">
                Primary Material
              </label>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => updateParam('material', 'all')}
                  className={`px-2 py-1 text-[11px] rounded border transition-colors ${
                    selectedMaterial === 'all'
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                  }`}
                >
                  Any
                </button>
                {materialsList.map((m) => (
                  <button
                    key={m}
                    onClick={() => updateParam('material', m)}
                    className={`px-2 py-1 text-[11px] rounded border transition-colors ${
                      selectedMaterial.toLowerCase() === m.toLowerCase()
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* In stock checkbox */}
            <div className="pt-2 border-t border-stone-100">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-700 font-medium">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => updateParam('inStock', e.target.checked ? 'true' : 'false')}
                  className="rounded text-amber-800 focus:ring-amber-800"
                />
                <span>Ready to Ship (In Stock)</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-stone-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-xl border border-stone-200 space-y-3">
              <h3 className="font-serif font-bold text-lg text-stone-800">No furniture matched your criteria</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Try widening your price range, clearing specific materials, or browsing all categories.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-3 px-4 py-2 bg-stone-900 text-white rounded-lg text-xs font-semibold hover:bg-amber-900 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Slide Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <div className="absolute inset-0 bg-stone-900/60" onClick={() => setIsMobileFiltersOpen(false)} />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-xs bg-white p-6 overflow-y-auto space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <h3 className="font-serif font-bold text-base text-stone-900">Filters</h3>
                <button onClick={() => setIsMobileFiltersOpen(false)} className="p-1 text-stone-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile categories */}
              <div className="space-y-1 text-xs">
                <div className="font-bold text-stone-700 mb-1">Category</div>
                <button
                  onClick={() => { updateParam('category', 'all'); setIsMobileFiltersOpen(false); }}
                  className="w-full text-left py-1.5 text-stone-600 hover:text-amber-800"
                >
                  All Categories
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => { updateParam('category', c.name); setIsMobileFiltersOpen(false); }}
                    className="w-full text-left py-1.5 text-stone-600 hover:text-amber-800 block truncate"
                  >
                    {c.name}
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-stone-100 flex gap-2">
                <button
                  onClick={() => { handleResetFilters(); setIsMobileFiltersOpen(false); }}
                  className="flex-1 py-2 text-xs font-semibold border border-stone-300 rounded text-stone-700"
                >
                  Reset
                </button>
                <button
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="flex-1 py-2 text-xs font-semibold bg-stone-900 text-white rounded"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
