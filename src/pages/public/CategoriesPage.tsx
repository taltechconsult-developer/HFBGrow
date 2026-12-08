import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../../types';
import { api } from '../../services/api';
import { ArrowRight } from 'lucide-react';

export const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.getCategories();
        if (res.success) setCategories(res.categories);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div>
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Architectural Living</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
          Explore by Furniture Category
        </h1>
        <p className="text-stone-500 text-xs sm:text-sm mt-1 max-w-xl">
          From sculptural living room centrepieces to kiln-dried bedroom suites and solid stone dining tables.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/shop?category=${encodeURIComponent(cat.name)}`}
            className="group rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-2xs hover:shadow-lg transition-all flex flex-col"
          >
            <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 bg-stone-900/80 text-white text-[11px] font-bold px-2.5 py-1 rounded backdrop-blur-xs">
                {cat.productCount} Pieces
              </div>
            </div>

            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-serif font-bold text-xl text-stone-900 group-hover:text-amber-800 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-stone-500 text-xs mt-2 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-stone-900 group-hover:text-amber-800">
                <span>Browse Category</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
