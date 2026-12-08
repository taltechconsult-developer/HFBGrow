import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Trash2, Star, ExternalLink, Search, Check } from 'lucide-react';
import { api } from '../../services/api';
import { Product } from '../../types';
import { formatNaira } from '../../utils/format';

export const AdminProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadProducts = async () => {
    try {
      const res = await api.getProducts();
      if (res.success) setProducts(res.products);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to remove "${name}" from the marketplace?`)) return;

    try {
      const res = await api.deleteProduct(id);
      if (res.success) {
        setProducts(products.filter(p => p.id !== id));
        setFeedback(`Removed "${name}" from catalog.`);
        setTimeout(() => setFeedback(''), 2500);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleToggleFeatured = async (product: Product) => {
    const currentFeatured = Boolean(product.featured ?? product.isFeatured);
    const updatedFeatured = !currentFeatured;
    try {
      const res = await api.updateProduct(product.id, { featured: updatedFeatured, isFeatured: updatedFeatured });
      if (res.success) {
        setProducts(products.map(p => (p.id === product.id ? { ...p, featured: updatedFeatured, isFeatured: updatedFeatured } : p)));
        setFeedback(`"${product.name}" ${updatedFeatured ? 'marked as Featured' : 'removed from Featured'}`);
        setTimeout(() => setFeedback(''), 2000);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.vendorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="border-b border-stone-200 pb-4">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Marketplace Moderation</span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Catalog & Furniture Curation
        </h1>
        <p className="text-stone-500 text-xs mt-0.5">
          Audit listings from all artisan vendors, toggle featured homepage selections, and enforce quality standards.
        </p>
      </div>

      {feedback && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="relative max-w-sm">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter by piece, artisan, or category..."
          className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-stone-300 bg-white focus:outline-none focus:border-amber-800"
        />
        <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50/70 text-[11px] font-bold text-stone-600 uppercase">
                <th className="py-3.5 px-4">Piece</th>
                <th className="py-3.5 px-4">Atelier Vendor</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4">Featured</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50/50">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-10 h-10 rounded-lg object-cover bg-stone-100 shrink-0"
                      />
                      <div>
                        <div className="font-bold text-stone-900">{p.name}</div>
                        <div className="text-[10px] text-stone-400">{p.material}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-semibold text-amber-900">
                    {p.vendorName}
                  </td>

                  <td className="py-3.5 px-4 text-stone-600">
                    {p.category}
                  </td>

                  <td className="py-3.5 px-4 font-bold text-stone-900">
                    {formatNaira(p.discountPrice || p.price)}
                  </td>

                  <td className="py-3.5 px-4 font-mono">
                    {p.stockQuantity} units
                  </td>

                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleToggleFeatured(p)}
                      className={`p-1.5 rounded-lg flex items-center gap-1 text-[11px] font-semibold ${
                        (p.featured ?? p.isFeatured)
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-stone-100 text-stone-400 hover:text-stone-700'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${(p.featured ?? p.isFeatured) ? 'fill-amber-500 text-amber-500' : ''}`} />
                      <span>{(p.featured ?? p.isFeatured) ? 'Featured' : 'Regular'}</span>
                    </button>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/product/${p.slug || p.id}`}
                        target="_blank"
                        className="p-1.5 text-stone-400 hover:text-stone-700 rounded"
                        title="View Public Storefront"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        onClick={() => handleDeleteProduct(p.id, p.name)}
                        className="p-1.5 text-stone-400 hover:text-red-600 rounded"
                        title="Remove Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
