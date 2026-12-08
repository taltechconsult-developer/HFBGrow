import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Check, AlertCircle, Search, ExternalLink } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Product } from '../../types';
import { api } from '../../services/api';
import { formatNaira } from '../../utils/format';

export const MyProductsPage: React.FC = () => {
  const { user, vendor } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterQuery, setFilterQuery] = useState('');
  const [stockEditState, setStockEditState] = useState<Record<string, number>>({});
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  const vendorId = vendor?.id || user?.vendorId || 'ven-1';

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await api.getProducts({ vendorId });
      if (res.success) {
        setProducts(res.products);
        const map: Record<string, number> = {};
        res.products.forEach(p => {
          map[p.id] = p.stockQuantity;
        });
        setStockEditState(map);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [vendorId]);

  const handleUpdateStock = async (productId: string) => {
    const newStock = stockEditState[productId];
    if (newStock === undefined || newStock < 0) return;

    try {
      const res = await api.updateProductStock(productId, newStock);
      if (res.success) {
        setSaveSuccessMsg(`Stock updated for ${res.product.name} (${newStock} units)`);
        setTimeout(() => setSaveSuccessMsg(''), 2500);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to remove "${name}" from your atelier catalog?`)) return;

    try {
      const res = await api.deleteProduct(id);
      if (res.success) {
        setProducts(products.filter(p => p.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(filterQuery.toLowerCase()) ||
    p.sku.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Inventory Management</span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            My Furniture Collections
          </h1>
          <p className="text-stone-500 text-xs mt-0.5">
            {products.length} pieces registered under {vendor?.businessName || 'your atelier'}.
          </p>
        </div>

        <Link
          to="/vendor/products/new"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-stone-900 hover:bg-amber-950 text-white rounded-lg text-xs font-bold shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      {saveSuccessMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{saveSuccessMsg}</span>
        </div>
      )}

      {/* Filter bar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Search by title, SKU, category..."
            className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-stone-300 bg-white focus:outline-none focus:border-amber-800"
          />
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs text-stone-400">Loading your catalog...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <h3 className="font-serif font-bold text-lg text-stone-900">No Furniture Pieces Found</h3>
            <p className="text-xs text-stone-500">Add your first handmade sofa, dining table, or bed.</p>
            <Link
              to="/vendor/products/new"
              className="inline-block px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-lg hover:bg-amber-900"
            >
              Add Product Now
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50/70 text-[11px] font-bold text-stone-600 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Piece</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock In Workshop</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-12 h-12 rounded-lg object-cover bg-stone-100 shrink-0"
                        />
                        <div>
                          <div className="font-semibold text-stone-900 hover:text-amber-800">
                            <Link to={`/product/${p.slug || p.id}`}>{p.name}</Link>
                          </div>
                          <div className="text-[10px] text-stone-400 font-mono">
                            SKU: {p.sku} · {p.material}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-stone-600">
                      {p.category}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-stone-900">
                        {formatNaira(p.discountPrice || p.price)}
                      </div>
                      {p.discountPrice && (
                        <div className="text-[10px] text-stone-400 line-through">
                          {formatNaira(p.price)}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          value={stockEditState[p.id] ?? p.stockQuantity}
                          onChange={(e) =>
                            setStockEditState({
                              ...stockEditState,
                              [p.id]: parseInt(e.target.value) || 0,
                            })
                          }
                          className="w-16 px-2 py-1 text-xs border border-stone-300 rounded font-mono"
                        />
                        <button
                          onClick={() => handleUpdateStock(p.id)}
                          title="Save stock count"
                          className="p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded transition-colors"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/product/${p.slug || p.id}`}
                          title="View on store"
                          className="p-1.5 text-stone-400 hover:text-stone-700 rounded"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>

                        <Link
                          to={`/vendor/products/edit/${p.id}`}
                          title="Edit piece specifications"
                          className="p-1.5 text-stone-600 hover:text-amber-800 rounded hover:bg-stone-100"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Link>

                        <button
                          onClick={() => handleDeleteProduct(p.id, p.name)}
                          title="Delete piece"
                          className="p-1.5 text-stone-400 hover:text-red-600 rounded hover:bg-red-50"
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
        )}
      </div>
    </div>
  );
};
