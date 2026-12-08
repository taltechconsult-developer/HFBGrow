import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { Product } from '../../types';
import { api } from '../../services/api';
import { formatNaira } from '../../utils/format';

export const WishlistPage: React.FC = () => {
  const { wishlistIds, toggleWishlist } = useWishlist();
  const { addToCart, setIsCartDrawerOpen } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWishlistProducts() {
      try {
        const res = await api.getProducts();
        if (res.success) {
          const matched = res.products.filter(p => wishlistIds.includes(p.id));
          setProducts(matched);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadWishlistProducts();
  }, [wishlistIds]);

  const handleMoveToCart = (product: Product) => {
    addToCart(product, 1);
    setIsCartDrawerOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-stone-200 pb-4">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">Saved Wishlist</h1>
        <p className="text-xs text-stone-500 mt-0.5">Your curated furniture pieces for future interior projects.</p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-xs text-stone-400">Loading saved pieces...</div>
      ) : products.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-2xl border border-stone-200 space-y-4">
          <div className="w-16 h-16 rounded-full bg-red-50 text-red-400 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-xl font-bold text-stone-900">Your Wishlist is Empty</h2>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            Click the heart icon on any furniture piece in the shop to save it here for later.
          </p>
          <Link to="/shop" className="inline-block px-5 py-2.5 bg-stone-900 text-white rounded-lg text-xs font-semibold hover:bg-amber-900">
            Browse Furniture Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => {
            const price = product.discountPrice || product.price;
            return (
              <div key={product.id} className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-2xs flex flex-col justify-between">
                <div className="relative aspect-4/3 bg-stone-100">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white text-red-600 shadow-sm flex items-center justify-center hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="text-[10px] text-amber-900 font-bold uppercase">{product.vendorName}</div>
                    <h3 className="font-serif font-bold text-stone-900 text-base mt-1">
                      <Link to={`/product/${product.slug || product.id}`} className="hover:text-amber-800">
                        {product.name}
                      </Link>
                    </h3>
                    <div className="text-xs text-stone-500 mt-1">
                      {product.material} · {product.dimensions}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between">
                    <span className="font-bold text-base text-stone-900">{formatNaira(price)}</span>

                    <button
                      onClick={() => handleMoveToCart(product)}
                      disabled={product.stockQuantity <= 0}
                      className="px-3.5 py-1.5 bg-stone-900 hover:bg-amber-900 disabled:bg-stone-200 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
