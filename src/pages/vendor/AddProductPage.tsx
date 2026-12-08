import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Upload, Plus, Trash2, ArrowLeft, ShieldCheck, DollarSign, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Category } from '../../types';
import { formatNaira } from '../../utils/format';

export const AddProductPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, vendor } = useAuth();

  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Sofas & Sectionals');
  const [price, setPrice] = useState<number>(450000);
  const [discountPrice, setDiscountPrice] = useState<number | undefined>(undefined);
  const [stockQuantity, setStockQuantity] = useState<number>(5);
  const [material, setMaterial] = useState('Solid White Oak & Italian Bouclé');
  const [colour, setColour] = useState('Ivory White');
  const [dimensions, setDimensions] = useState('220cm W x 95cm D x 80cm H');
  const [weight, setWeight] = useState('65 kg');
  const [description, setDescription] = useState('Meticulously handcrafted frame constructed from kiln-dried white oak with mortise-and-tenon structural joinery.');
  const [isFeatured, setIsFeatured] = useState(false);

  // Images state
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
  ]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    async function loadCats() {
      const res = await api.getCategories();
      if (res.success) {
        setCategories(res.categories);
        if (res.categories.length > 0) {
          setCategory(res.categories[0].name);
        }
      }
    }
    loadCats();
  }, []);

  const handleAddImageUrl = () => {
    if (imageUrlInput.trim()) {
      setImages([...images, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      try {
        const uploadRes = await api.uploadImage(base64);
        if (uploadRes.success && uploadRes.url) {
          setImages([...images, uploadRes.url]);
        }
      } catch (err) {
        console.error('Image upload failed', err);
      }
    };
    reader.readAsDataURL(file);
  };

  // Commission dynamic calculation (5%)
  const effectivePrice = discountPrice || price;
  const platformCommissionRate = 5;
  const platformCommissionAmount = Math.round(effectivePrice * (platformCommissionRate / 100));
  const vendorNetPayout = effectivePrice - platformCommissionAmount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || images.length === 0) {
      setErrorMsg('Please supply a product title, price, and at least one image.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const vendorId = vendor?.id || user?.vendorId || 'ven-1';
      const vendorName = vendor?.businessName || 'Nordic Timber & Stone';

      const res = await api.createProduct({
        name,
        category,
        price: Number(price),
        discountPrice: discountPrice ? Number(discountPrice) : undefined,
        stockQuantity: Number(stockQuantity),
        material,
        colour,
        dimensions,
        weight,
        description,
        images,
        vendorId,
        vendorName,
        featured: isFeatured,
        isFeatured,
      });

      if (res.success) {
        navigate('/vendor/products');
      } else {
        setErrorMsg(res.message || 'Error publishing product.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error communicating with catalog server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-stone-200 pb-4">
        <div>
          <Link to="/vendor/products" className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-900 mb-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Inventory</span>
          </Link>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
            Publish New Furniture Piece
          </h1>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs">
          {errorMsg}
        </div>
      )}

      {/* 5% Marketplace Payout Live Preview Card */}
      <div className="p-4 rounded-xl bg-stone-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div>
          <div className="font-bold text-amber-400">Live Payout Transparency (5% Commission Model)</div>
          <div className="text-stone-300 text-[11px] mt-0.5">
            Based on current price of {formatNaira(effectivePrice)}:
          </div>
        </div>
        <div className="flex items-center gap-6 text-right">
          <div>
            <div className="text-[10px] text-stone-400">5% Platform Commission</div>
            <div className="font-bold text-stone-200">-{formatNaira(platformCommissionAmount)}</div>
          </div>
          <div>
            <div className="text-[10px] text-emerald-400">Your Net Workshop Payout (95%)</div>
            <div className="text-base font-bold text-emerald-300">{formatNaira(vendorNetPayout)}</div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2">
            1. Title & Classification
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Furniture Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sculptural Bouclé 3-Seater Sofa"
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 bg-white focus:outline-none focus:border-amber-800"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
              Description & Artisan Joinery Story *
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
            />
          </div>
        </div>

        {/* Pricing & Stock */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2">
            2. Pricing & Workshop Stock
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Retail Price (₦) *
              </label>
              <input
                type="number"
                required
                min={1000}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800 font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Discount Price (₦) (Optional)
              </label>
              <input
                type="number"
                min={1000}
                value={discountPrice || ''}
                onChange={(e) => setDiscountPrice(e.target.value ? Number(e.target.value) : undefined)}
                placeholder="Leave blank if regular"
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800 font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Stock Quantity *
              </label>
              <input
                type="number"
                required
                min={0}
                value={stockQuantity}
                onChange={(e) => setStockQuantity(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Materials & Dimensions */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2">
            3. Material Specifications
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Primary Material *
              </label>
              <input
                type="text"
                required
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                placeholder="e.g. Kiln-Dried White Oak, Italian Bouclé"
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Colour / Finish *
              </label>
              <input
                type="text"
                required
                value={colour}
                onChange={(e) => setColour(e.target.value)}
                placeholder="e.g. Cognac, Walnut, Natural Linen"
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Dimensions (W x D x H) *
              </label>
              <input
                type="text"
                required
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                placeholder="e.g. 240cm W x 100cm D x 75cm H"
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Weight *
              </label>
              <input
                type="text"
                required
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g. 45 kg"
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
              />
            </div>
          </div>
        </div>

        {/* Product Images (Cloudinary Simulation) */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2">
            4. Product Photos & Media (Cloudinary Hosted)
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {images.map((img, idx) => (
              <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-stone-200 bg-stone-100 group">
                <img src={img} alt="Product view" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(idx)}
                  className="absolute top-1.5 right-1.5 p-1 bg-red-600 text-white rounded-full opacity-80 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="url"
              value={imageUrlInput}
              onChange={(e) => setImageUrlInput(e.target.value)}
              placeholder="Paste image URL (e.g. Unsplash or Cloudinary)..."
              className="flex-1 px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
            />
            <button
              type="button"
              onClick={handleAddImageUrl}
              className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg text-xs font-semibold"
            >
              Add URL
            </button>
          </div>

          <div>
            <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-xs font-semibold text-stone-700 cursor-pointer hover:bg-stone-100">
              <Upload className="w-4 h-4 text-stone-500" />
              <span>Upload Local Photo File</span>
              <input type="file" accept="image/*" onChange={handleImageFileUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* Featured Toggle */}
        <div className="pt-2">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-700 font-semibold">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="rounded text-amber-800 focus:ring-amber-800"
            />
            <span>Highlight as Featured Showcase on Homepage</span>
          </label>
        </div>

        {/* Submit Button */}
        <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
          <Link to="/vendor/products" className="text-xs text-stone-500 hover:text-stone-900">
            Cancel
          </Link>

          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-stone-900 hover:bg-amber-950 text-white rounded-lg text-xs font-bold transition-colors shadow-sm"
          >
            {loading ? 'Publishing...' : 'Publish to FurniHub Catalog'}
          </button>
        </div>
      </form>
    </div>
  );
};
