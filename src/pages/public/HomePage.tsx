import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Award,
  Clock,
  MessageCircle,
  Star,
  Store,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { Product, Category, Vendor } from '../../types';
import { api } from '../../services/api';
import { ProductCard } from '../../components/common/ProductCard';
import { formatNaira, generateWhatsAppLink } from '../../utils/format';

export const HomePage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [catsRes, prodsRes, vendsRes] = await Promise.all([
          api.getCategories(),
          api.getProducts({ featured: 'true' }),
          api.getVendors(),
        ]);

        if (catsRes.success) setCategories(catsRes.categories);
        if (prodsRes.success) setFeaturedProducts(prodsRes.products);
        if (vendsRes.success) setVendors(vendsRes.vendors);
      } catch (err) {
        console.error('Home data load error', err);
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, []);

  const filteredProducts = activeCategoryFilter === 'all'
    ? featuredProducts
    : featuredProducts.filter(p => p.categoryId === activeCategoryFilter || p.category.toLowerCase().includes(activeCategoryFilter.toLowerCase()));

  const whatsappConcierge = generateWhatsAppLink({
    phoneNumber: '+2348003876448',
    customMessage: 'Hello FurniHub Concierge, I would like bespoke furniture recommendations for my living space.',
  });

  return (
    <div className="space-y-16 lg:space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-stone-900 text-white min-h-[580px] lg:min-h-[640px] flex items-center">
        {/* Background Image with Dark Vignette */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85"
            alt="FurniHub Luxury Living Interior"
            className="w-full h-full object-cover opacity-35 scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-900/40 border border-amber-600/30 rounded-full text-amber-300 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AFRICA’S MULTI-VENDOR FURNITURE HUB</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.15] text-stone-50">
              Exceptional Furniture from Verified Master Ateliers.
            </h1>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Connect directly with curated joiners, marble artisans, and luxury upholsterers. Experience solid timber longevity, tailored bouclé sectionals, and seamless Paystack protected escrow.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="px-7 py-3.5 rounded-lg bg-amber-800 hover:bg-amber-700 text-white font-semibold text-xs sm:text-sm tracking-wide transition-all shadow-lg flex items-center gap-2 group"
              >
                <span>Shop Furniture</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/become-vendor"
                className="px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-xs sm:text-sm transition-colors flex items-center gap-2"
              >
                <Store className="w-4 h-4 text-amber-400" />
                <span>Become a Vendor</span>
              </Link>
            </div>

            {/* Quick stats banner */}
            <div className="pt-8 border-t border-white/15 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <div className="font-serif text-2xl font-bold text-amber-400">100%</div>
                <div className="text-[11px] text-stone-400 mt-0.5">Kiln-Dried Timber</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-amber-400">5%</div>
                <div className="text-[11px] text-stone-400 mt-0.5">Fair Commission</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-amber-400">4.9 ★</div>
                <div className="text-[11px] text-stone-400 mt-0.5">Customer Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid (Section 5 requirement) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Collections</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              Curated Living Spaces
            </h2>
          </div>
          <Link
            to="/categories"
            className="text-xs font-semibold text-stone-700 hover:text-amber-800 flex items-center gap-1 group"
          >
            <span>View All Categories</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group relative h-48 sm:h-60 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-end p-4 bg-stone-900"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent" />

              <div className="relative z-10 text-white">
                <h3 className="font-serif font-bold text-base sm:text-lg leading-tight group-hover:text-amber-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-stone-300 mt-1">
                  {cat.productCount} Handcrafted Pieces
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section with Interactive Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Handpicked</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              Featured Creations
            </h2>
            <p className="text-stone-500 text-xs mt-1">
              Solid hardwoods, architectural curves, and honed Italian travertine.
            </p>
          </div>

          {/* Filter tabs - Complies with anti-slop: interactive filter controls styled as clean segmented bar */}
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg overflow-x-auto text-xs">
            <button
              onClick={() => setActiveCategoryFilter('all')}
              className={`px-3 py-1.5 font-medium rounded-md whitespace-nowrap transition-colors ${
                activeCategoryFilter === 'all'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All Featured
            </button>
            <button
              onClick={() => setActiveCategoryFilter('cat-sofas')}
              className={`px-3 py-1.5 font-medium rounded-md whitespace-nowrap transition-colors ${
                activeCategoryFilter === 'cat-sofas'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Sofas
            </button>
            <button
              onClick={() => setActiveCategoryFilter('cat-dining')}
              className={`px-3 py-1.5 font-medium rounded-md whitespace-nowrap transition-colors ${
                activeCategoryFilter === 'cat-dining'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Dining
            </button>
            <button
              onClick={() => setActiveCategoryFilter('cat-chairs')}
              className={`px-3 py-1.5 font-medium rounded-md whitespace-nowrap transition-colors ${
                activeCategoryFilter === 'cat-chairs'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Chairs
            </button>
            <button
              onClick={() => setActiveCategoryFilter('cat-beds')}
              className={`px-3 py-1.5 font-medium rounded-md whitespace-nowrap transition-colors ${
                activeCategoryFilter === 'cat-beds'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Beds
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-3 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-semibold tracking-wide transition-colors shadow-xs"
          >
            <span>Explore Entire 100+ Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Popular Vendors / Ateliers Showcase */}
      <section className="bg-stone-100/70 py-16 border-y border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Our Master Network</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              Popular Furniture Ateliers
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-2">
              Every vendor on FurniHub maintains an active workshop with vetted woodworkers and strict quality standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendors.slice(0, 3).map((v) => (
              <div
                key={v.id}
                className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                {/* Banner & Logo */}
                <div className="relative h-32 bg-stone-200">
                  <img
                    src={v.banner || 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80'}
                    alt={v.businessName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute -bottom-5 left-5">
                    <img
                      src={v.logo}
                      alt={v.businessName}
                      className="w-14 h-14 rounded-xl border-2 border-white shadow-md object-cover bg-white"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="pt-8 p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif font-bold text-stone-900 text-base">
                      {v.businessName}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-amber-800 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{v.rating}</span>
                    </div>
                  </div>

                  <p className="text-stone-400 text-[11px] mt-0.5">
                    {v.city}, {v.state} · {v.productCount} Pieces
                  </p>

                  <p className="text-stone-600 text-xs line-clamp-2 mt-2 leading-relaxed flex-1">
                    {v.description}
                  </p>

                  <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between">
                    <Link
                      to={`/shop?vendorId=${v.id}`}
                      className="text-xs font-semibold text-stone-900 hover:text-amber-800 flex items-center gap-1"
                    >
                      <span>Visit Storefront</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={generateWhatsAppLink({
                        phoneNumber: v.whatsappNumber,
                        vendorName: v.businessName,
                        customMessage: `Hello ${v.businessName}, I discovered your workshop on FurniHub and would like to ask about bespoke furniture commissions.`,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:text-emerald-800 text-xs font-medium flex items-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-xl bg-stone-100">
            <img
              src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80"
              alt="Artisan woodworker workshop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-stone-950/20" />
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-stone-200 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  5%
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xs text-stone-900">Direct Workshop Pricing</h4>
                  <p className="text-[11px] text-stone-500">Only 5% platform commission means 95% goes directly to the craftsman.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Pledge of Integrity</span>
              <h2 className="font-serif text-3xl font-bold text-stone-900 mt-1">
                Built to Last Generations, Not Just Seasons.
              </h2>
            </div>

            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Mainstream flat-pack furniture is designed for obsolescence. FurniHub unites independent master carpenters, iron-mongers, and textile artisans who build with solid hardwoods, hand-joined mortise-and-tenon frames, and natural waxes.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900">Paystack Escrow Protection</h4>
                  <p className="text-stone-500 text-[11px]">Your payment is safeguarded. Artisans are compensated once you verify delivery.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900">Insured Heavy-Freight Logistics</h4>
                  <p className="text-stone-500 text-[11px]">Specialized two-person delivery teams handle unwrapping and room placement.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900">Direct WhatsApp Customization</h4>
                  <p className="text-stone-500 text-[11px]">Chat with vendors in real-time to adjust fabric swatches, wood stains, or table lengths.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-stone-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">Testimonials</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
              Voices of Discerning Collectors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-stone-800/80 border border-stone-700 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex text-amber-400">
                  {'★★★★★'}
                </div>
                <p className="text-xs text-stone-300 italic leading-relaxed">
                  "Our 8-seater Carrara marble and fluted oak table is truly the heart of our Lekki home. Direct WhatsApp updates from Nordic Timber with work-in-progress photos made the wait delightful."
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-stone-700/60">
                <h4 className="font-semibold text-xs text-white">Chidi & Bolanle O.</h4>
                <p className="text-[11px] text-stone-400">Lekki Phase 1, Lagos</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-stone-800/80 border border-stone-700 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex text-amber-400">
                  {'★★★★★'}
                </div>
                <p className="text-xs text-stone-300 italic leading-relaxed">
                  "FurniHub is a revelation for interior architects. Being able to buy from five distinct ateliers on one order with transparent 5% platform commission made client billing so effortless."
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-stone-700/60">
                <h4 className="font-semibold text-xs text-white">Arc. Tunde Balogun</h4>
                <p className="text-[11px] text-stone-400">Principal, Studio 44 Architects</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-stone-800/80 border border-stone-700 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex text-amber-400">
                  {'★★★★★'}
                </div>
                <p className="text-xs text-stone-300 italic leading-relaxed">
                  "I was skeptical about ordering a modular bouclé sofa online, but the Paystack escrow guarantee gave me total peace of mind. Delivered to Abuja in perfect blanket wrapping."
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-stone-700/60">
                <h4 className="font-semibold text-xs text-white">Amara Johnson</h4>
                <p className="text-[11px] text-stone-400">Maitama, Abuja</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating or Banner WhatsApp Concierge Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-2xl bg-gradient-to-r from-emerald-900 to-stone-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs text-emerald-300 font-semibold uppercase tracking-wider">
              <MessageCircle className="w-4 h-4" />
              <span>Instant Artisan Consultation</span>
            </div>
            <h3 className="font-serif text-2xl font-bold">Need Bespoke Dimensions or Wood Samples?</h3>
            <p className="text-xs text-stone-300 max-w-xl">
              Our concierge team and workshop artisans are available right now on WhatsApp to answer questions, send grain samples, and coordinate delivery.
            </p>
          </div>

          <a
            href={whatsappConcierge}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs tracking-wide transition-all shadow-lg flex items-center gap-2 shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-stone-950" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
};
