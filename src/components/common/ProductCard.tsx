import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, MessageCircle, Check } from 'lucide-react';
import { Product } from '../../types';
import { formatNaira, generateWhatsAppLink } from '../../utils/format';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const isFavorited = isInWishlist(product.id);
  const currentPrice = product.discountPrice || product.price;
  const hasDiscount = Boolean(product.discountPrice && product.discountPrice < product.price);
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice!) / product.price) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const res = addToCart(product, 1);
    if (res.success) {
      setAddedAnimation(true);
      setTimeout(() => setAddedAnimation(false), 1600);
    } else {
      setFeedbackMsg(res.message);
      setTimeout(() => setFeedbackMsg(''), 2500);
    }
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const whatsappHref = generateWhatsAppLink({
    vendorName: product.vendorName,
    productName: product.name,
    productPrice: currentPrice,
    quantity: 1,
  });

  return (
    <div className="group relative flex flex-col bg-white rounded-xl border border-stone-200/80 overflow-hidden hover:shadow-lg transition-all duration-300">
      {/* Image Container with Aspect Ratio */}
      <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
        <Link to={`/product/${product.slug || product.id}`} className="block w-full h-full">
          <img
            src={product.images[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
        </Link>

        {/* Top Floating Actions: Discount & Wishlist */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {hasDiscount ? (
            <span className="bg-amber-900/90 text-white text-[11px] font-bold px-2 py-0.5 rounded tracking-wide pointer-events-auto">
              -{discountPercent}% OFF
            </span>
          ) : (
            <span />
          )}

          <button
            onClick={handleToggleWishlist}
            aria-label="Save to Wishlist"
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors pointer-events-auto shadow-sm ${
              isFavorited
                ? 'bg-red-50 text-red-600 border border-red-200'
                : 'bg-white/90 hover:bg-white text-stone-600 hover:text-red-600 border border-stone-200/80'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-600' : ''}`} />
          </button>
        </div>

        {/* WhatsApp Quick Order button floating on image bottom-right */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          title="Inquire via WhatsApp"
          className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-md transition-transform hover:scale-110"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col flex-1">
        {/* Unboxed Metadata Kicker (Anti-Slop rule: No pill badge sandwich) */}
        <div className="flex items-center gap-1.5 text-[11px] text-stone-500 font-medium mb-1.5">
          <Link
            to={`/shop?vendorId=${product.vendorId}`}
            className="text-stone-600 hover:text-amber-800 truncate hover:underline"
          >
            {product.vendorName}
          </Link>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span className="truncate">{product.category}</span>
        </div>

        {/* Product Title */}
        <h3 className="font-serif font-medium text-stone-900 text-sm leading-snug line-clamp-2 mb-2 group-hover:text-amber-800 transition-colors">
          <Link to={`/product/${product.slug || product.id}`}>
            {product.name}
          </Link>
        </h3>

        {/* Material & Dimensions Specs Snippet */}
        <p className="text-[11px] text-stone-400 line-clamp-1 mb-3">
          {product.material}
        </p>

        {/* Rating and Stock Indicator */}
        <div className="flex items-center justify-between text-xs text-stone-500 mb-3 mt-auto">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-stone-800 text-[11px]">{product.rating}</span>
            <span className="text-stone-400 text-[10px]">({product.reviewsCount})</span>
          </div>

          <div className="text-[11px]">
            {product.stockQuantity <= 0 ? (
              <span className="text-red-600 font-medium">Out of Stock</span>
            ) : product.stockQuantity <= 3 ? (
              <span className="text-amber-700 font-medium">Only {product.stockQuantity} left</span>
            ) : (
              <span className="text-emerald-700">In Stock</span>
            )}
          </div>
        </div>

        {/* Price & Add to Cart Row */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-base font-bold text-stone-900 leading-tight">
              {formatNaira(currentPrice)}
            </div>
            {hasDiscount && (
              <div className="text-[11px] text-stone-400 line-through">
                {formatNaira(product.price)}
              </div>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stockQuantity <= 0}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              product.stockQuantity <= 0
                ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                : addedAnimation
                ? 'bg-emerald-700 text-white'
                : 'bg-stone-900 hover:bg-amber-900 text-white shadow-2xs'
            }`}
          >
            {addedAnimation ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>

        {feedbackMsg && (
          <div className="mt-2 text-[10px] text-red-600 text-center font-medium animate-fadeIn">
            {feedbackMsg}
          </div>
        )}
      </div>
    </div>
  );
};
