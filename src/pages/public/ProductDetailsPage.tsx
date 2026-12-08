import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  ShieldCheck,
  Truck,
  Heart,
  ShoppingBag,
  MessageCircle,
  Plus,
  Minus,
  Check,
  Store,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { Product, Vendor, Review } from '../../types';
import { api } from '../../services/api';
import { formatNaira, generateWhatsAppLink } from '../../utils/format';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { ProductCard } from '../../components/common/ProductCard';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, setIsCartDrawerOpen } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState('');

  // Review form
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      if (!id) return;
      setLoading(true);
      try {
        const res = await api.getProduct(id);
        if (res.success && res.product) {
          setProduct(res.product);
          setSelectedImage(res.product.images[0] || '');
          if (res.vendor) setVendor(res.vendor);
          if (res.reviews) setReviews(res.reviews);

          // Fetch related products
          const relatedRes = await api.getProducts({ category: res.product.category });
          if (relatedRes.success) {
            setRelatedProducts(relatedRes.products.filter(p => p.id !== res.product.id).slice(0, 4));
          }
        }
      } catch (err) {
        console.error('Product load error', err);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 animate-pulse space-y-8">
        <div className="h-6 w-48 bg-stone-200 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-4/3 bg-stone-200 rounded-xl" />
          <div className="space-y-4">
            <div className="h-8 bg-stone-200 rounded w-3/4" />
            <div className="h-6 bg-stone-200 rounded w-1/4" />
            <div className="h-24 bg-stone-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-stone-900">Product Not Found</h2>
        <p className="text-xs text-stone-500">The furniture piece you requested may have been archived or removed.</p>
        <Link to="/shop" className="inline-block px-5 py-2.5 bg-stone-900 text-white rounded-lg text-xs font-semibold">
          Return to Shop
        </Link>
      </div>
    );
  }

  const currentPrice = product.discountPrice || product.price;
  const hasDiscount = Boolean(product.discountPrice && product.discountPrice < product.price);
  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    const res = addToCart(product, quantity);
    setToastMessage(res.message);
    if (res.success) {
      setIsCartDrawerOpen(true);
    }
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;

    try {
      const res = await api.addReview({
        productId: product.id,
        userName: reviewName,
        rating: reviewRating,
        comment: reviewComment,
      });
      if (res.success && res.review) {
        setReviews([res.review, ...reviews]);
        setReviewSubmitted(true);
        setReviewName('');
        setReviewComment('');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const whatsappDirectOrderHref = generateWhatsAppLink({
    phoneNumber: vendor?.whatsappNumber || '+2348003876448',
    vendorName: vendor?.businessName || product.vendorName,
    productName: product.name,
    productPrice: currentPrice,
    quantity,
    customMessage: `Hello ${vendor?.businessName || 'FurniHub'}, I would like to order *${quantity}x ${product.name}* (${formatNaira(currentPrice * quantity)}). SKU: ${product.sku}. Could you confirm availability and delivery timeframe?`,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-stone-500">
        <Link to="/" className="hover:text-amber-800">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-stone-300" />
        <Link to="/shop" className="hover:text-amber-800">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5 text-stone-300" />
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-amber-800">
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-stone-300" />
        <span className="text-stone-900 font-medium truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Images Gallery */}
        <div className="space-y-4">
          <div className="aspect-4/3 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200/80 shadow-xs relative">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
            {hasDiscount && (
              <span className="absolute top-4 left-4 bg-amber-900 text-white text-xs font-bold px-2.5 py-1 rounded">
                Sale Discount
              </span>
            )}
            <button
              onClick={() => toggleWishlist(product)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-stone-700 flex items-center justify-center shadow-md transition-colors"
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-red-600 text-red-600' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === img ? 'border-amber-800 shadow-sm' : 'border-stone-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details Column */}
        <div className="space-y-6">
          {/* Atelier Badge */}
          <div className="flex items-center justify-between">
            <Link
              to={`/shop?vendorId=${product.vendorId}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 bg-amber-50 hover:bg-amber-100 px-3 py-1 rounded-md transition-colors"
            >
              <Store className="w-3.5 h-3.5 text-amber-700" />
              <span>Atelier: {product.vendorName}</span>
            </Link>

            <div className="flex items-center gap-1.5 text-xs text-stone-600">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-bold text-stone-900">{product.rating}</span>
              <span className="text-stone-400">({reviews.length} customer reviews)</span>
            </div>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex items-baseline gap-3 pt-1">
            <span className="text-3xl font-bold text-stone-900">
              {formatNaira(currentPrice)}
            </span>
            {hasDiscount && (
              <span className="text-base text-stone-400 line-through">
                {formatNaira(product.price)}
              </span>
            )}
            <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
              5% Marketplace Escrow Protected
            </span>
          </div>

          {/* Description */}
          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
            {product.description}
          </p>

          {/* Key Specifications Grid */}
          <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-stone-50 border border-stone-200/70 text-xs">
            <div>
              <span className="text-stone-400 block text-[11px]">Primary Material</span>
              <span className="font-semibold text-stone-800">{product.material}</span>
            </div>
            <div>
              <span className="text-stone-400 block text-[11px]">Finish / Colour</span>
              <span className="font-semibold text-stone-800">{product.colour}</span>
            </div>
            <div>
              <span className="text-stone-400 block text-[11px]">Dimensions</span>
              <span className="font-semibold text-stone-800">{product.dimensions}</span>
            </div>
            <div>
              <span className="text-stone-400 block text-[11px]">Item Weight / SKU</span>
              <span className="font-semibold text-stone-800">{product.weight} · {product.sku}</span>
            </div>
          </div>

          {/* Quantity Stepper & Stock Warning */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-stone-700">Quantity</span>
              <div className="flex items-center border border-stone-300 rounded-lg bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-stone-600 hover:bg-stone-100 rounded-l-lg"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-12 text-center text-xs font-bold text-stone-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                  disabled={quantity >= product.stockQuantity}
                  className="p-2 text-stone-600 hover:bg-stone-100 rounded-r-lg disabled:opacity-40"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="text-xs">
                {product.stockQuantity <= 0 ? (
                  <span className="text-red-600 font-bold">Out of Stock</span>
                ) : product.stockQuantity <= 3 ? (
                  <span className="text-amber-800 font-medium">Only {product.stockQuantity} remaining</span>
                ) : (
                  <span className="text-emerald-700 font-medium">{product.stockQuantity} available in atelier</span>
                )}
              </div>
            </div>

            {toastMessage && (
              <div className="text-xs text-amber-900 bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                {toastMessage}
              </div>
            )}
          </div>

          {/* Action Buttons: Add to Cart, Buy Now, WhatsApp Order */}
          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                disabled={product.stockQuantity <= 0}
                className="w-full py-3.5 px-4 bg-stone-900 hover:bg-amber-950 disabled:bg-stone-200 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Shopping Bag</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stockQuantity <= 0}
                className="w-full py-3.5 px-4 bg-amber-800 hover:bg-amber-700 disabled:bg-stone-200 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <span>Instant Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Direct WhatsApp Ordering Button */}
            <a
              href={whatsappDirectOrderHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Order via WhatsApp Direct</span>
            </a>
          </div>

          {/* Guarantees */}
          <div className="pt-4 border-t border-stone-200/80 space-y-2 text-xs text-stone-500">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-800" />
              <span>Free white-glove assembly in Lagos & Abuja on orders over ₦500,000.</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Paystack verified escrow settlement · 10-year timber joint warranty.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Atelier Workshop Profile Card */}
      {vendor && (
        <section className="p-6 sm:p-8 rounded-2xl bg-white border border-stone-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={vendor.logo}
              alt={vendor.businessName}
              className="w-16 h-16 rounded-xl object-cover border border-stone-200 shrink-0"
            />
            <div>
              <span className="text-[10px] text-amber-800 font-bold uppercase tracking-wider">Crafted By</span>
              <h3 className="font-serif text-xl font-bold text-stone-900">{vendor.businessName}</h3>
              <p className="text-xs text-stone-500 mt-0.5">{vendor.address}, {vendor.city} · Rating: {vendor.rating} ★</p>
              <p className="text-xs text-stone-600 mt-2 max-w-xl">{vendor.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={`/shop?vendorId=${vendor.id}`}
              className="px-4 py-2.5 rounded-lg border border-stone-300 text-xs font-semibold text-stone-800 hover:bg-stone-50"
            >
              View Atelier Storefront
            </Link>
            <a
              href={generateWhatsAppLink({
                phoneNumber: vendor.whatsappNumber,
                vendorName: vendor.businessName,
                productName: product.name,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat with Artisan</span>
            </a>
          </div>
        </section>
      )}

      {/* Customer Reviews & Submission */}
      <section className="border-t border-stone-200 pt-12 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">Collector Reviews</h2>
            <p className="text-xs text-stone-500 mt-0.5">Verified purchasers who received this piece.</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-stone-900">{product.rating} / 5.0</div>
            <div className="text-xs text-stone-400">Based on {reviews.length} reviews</div>
          </div>
        </div>

        {/* Existing reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.length === 0 ? (
            <p className="text-xs text-stone-400 italic">No reviews yet. Be the first to review this creation!</p>
          ) : (
            reviews.map((rev) => (
              <div key={rev.id} className="p-5 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-stone-900">{rev.userName}</span>
                  <span className="text-[11px] text-stone-400">{rev.date}</span>
                </div>
                <div className="flex text-amber-400 text-xs">
                  {'★'.repeat(rev.rating)}
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">{rev.comment}</p>
              </div>
            ))
          )}
        </div>

        {/* Submit review */}
        <div className="p-6 rounded-xl bg-stone-50 border border-stone-200 max-w-xl">
          <h3 className="font-serif font-bold text-sm text-stone-900 mb-3">Leave an Artisan Review</h3>
          {reviewSubmitted ? (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded text-xs">
              ✓ Thank you! Your review has been recorded.
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  required
                  className="px-3 py-2 bg-white border border-stone-200 rounded text-xs"
                />
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  className="px-3 py-2 bg-white border border-stone-200 rounded text-xs"
                >
                  <option value={5}>5 Stars - Exceptional</option>
                  <option value={4}>4 Stars - High Quality</option>
                  <option value={3}>3 Stars - Satisfactory</option>
                </select>
              </div>
              <textarea
                placeholder="Share your thoughts on the craftsmanship, joinery, and comfort..."
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white border border-stone-200 rounded text-xs"
              />
              <button
                type="submit"
                className="px-5 py-2 bg-stone-900 text-white rounded text-xs font-semibold hover:bg-amber-900 transition-colors"
              >
                Submit Review
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-stone-200 pt-12 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              More in {product.category}
            </h2>
            <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="text-xs font-semibold text-amber-800 hover:underline">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
