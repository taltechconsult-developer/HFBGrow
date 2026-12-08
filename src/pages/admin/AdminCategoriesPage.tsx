import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Check, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';
import { Category } from '../../types';

export const AdminCategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // New category form
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadCategories = async () => {
    try {
      const res = await api.getCategories();
      if (res.success) setCategories(res.categories);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !image) return;

    try {
      const res = await api.createCategory({ name, description, image });
      if (res.success && res.category) {
        setCategories([...categories, res.category]);
        setName('');
        setDescription('');
        setImage('');
        setFeedback('New category created successfully.');
        setTimeout(() => setFeedback(''), 2500);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteCategory = async (id: string, catName: string) => {
    if (!window.confirm(`Delete category "${catName}"?`)) return;

    try {
      const res = await api.deleteCategory(id);
      if (res.success) {
        setCategories(categories.filter(c => c.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-stone-200 pb-4">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Taxonomy & Architecture</span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Furniture Categories
        </h1>
        <p className="text-stone-500 text-xs mt-0.5">
          Organize architectural living spaces: Living Room, Dining, Bedroom, Home Office, and Outdoor.
        </p>
      </div>

      {feedback && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Add category form */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-4 h-fit">
          <h2 className="font-serif font-bold text-base text-stone-900 border-b border-stone-100 pb-2">
            Create Category
          </h2>

          <form onSubmit={handleAddCategory} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Category Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Architectural Lighting"
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Handcrafted bronze pendants and turned alabaster fixtures..."
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Cover Photo URL *
              </label>
              <input
                type="url"
                required
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Category</span>
            </button>
          </form>
        </div>

        {/* Right: List of existing categories */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-2xs flex flex-col justify-between"
              >
                <div className="relative aspect-16/9 bg-stone-100">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                  <button
                    onClick={() => handleDeleteCategory(cat.id, cat.name)}
                    className="absolute top-2 right-2 p-1.5 bg-white/90 text-stone-600 hover:text-red-600 rounded-full shadow-xs"
                    title="Delete category"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif font-bold text-stone-900 text-sm">{cat.name}</h3>
                    <span className="text-[10px] font-bold text-stone-400 font-mono">
                      {cat.productCount} pieces
                    </span>
                  </div>
                  <p className="text-stone-500 text-xs line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
