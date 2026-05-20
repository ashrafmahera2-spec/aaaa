import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../context/AppContext";
import { TRANSLATIONS } from "../constants";

export const Products = () => {
  const { lang, products } = useApp();
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("all");

  const t = TRANSLATIONS[lang];
  const categories = useMemo(() => [
    { id: "all", l: t.all },
    ...Object.entries(t.categories).map(([k, v]) => ({ id: k, l: v }))
  ], [t]);

  const filtered = products.filter(p => {
    const matchSearch = p.name[lang].toLowerCase().includes(search.toLowerCase()) || 
                      p.description[lang].toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCat === "all" || p.category === activeCat;
    return matchSearch && matchCat;
  });

  return (
    <div className="bg-zinc-50 min-h-screen">
      {/* Header */}
      <section className="bg-zinc-950 pt-32 md:pt-48 pb-20 md:pb-32 text-center text-white px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto max-w-4xl"
        >
          <h1 className="text-4xl md:text-9xl font-black italic tracking-tighter uppercase mb-12 md:mb-24 leading-[1.1] md:leading-none">
            {t.products}
          </h1>
          
          <div className="relative group max-w-2xl mx-auto">
             <Search className="absolute left-6 md:left-8 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5 md:w-6 md:h-6 group-focus-within:text-orange-600 transition-colors" />
             <input 
               value={search}
               onChange={e => setSearch(e.target.value)}
               placeholder={t.searchPlaceholder}
               className="w-full bg-white/5 border border-white/10 p-5 md:p-8 pl-14 md:pl-16 rounded-2xl md:rounded-[3rem] text-sm md:text-xl font-medium outline-none focus:bg-white/10 focus:border-orange-600 transition-all text-right"
               dir={lang === "ar" ? "rtl" : "ltr"}
             />
          </div>
        </motion.div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-20 z-40 bg-zinc-50/80 backdrop-blur-md border-b border-zinc-200">
         <div className="container mx-auto px-6 py-4 md:py-6 flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map(cat => (
              <button 
                key={cat.id as string}
                onClick={() => setActiveCat(cat.id as string)}
                className={`px-6 md:px-8 py-2 md:py-3 rounded-full font-black text-[10px] md:text-xs uppercase tracking-widest transition-all ${activeCat === cat.id ? 'bg-orange-600 text-white shadow-lg' : 'bg-white text-zinc-400 hover:text-zinc-800 border border-zinc-100'}`}
              >
                {cat.l as string}
              </button>
            ))}
         </div>
      </div>

      {/* Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                {filtered.map(p => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={p.id} 
                    className="group bg-white rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-sm border border-zinc-100 hover:shadow-2xl transition-all duration-700"
                  >
                    <div className="aspect-video sm:aspect-square md:h-[450px] overflow-hidden relative">
                       <img src={p.images[0] || undefined} className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" alt="" />
                       <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 p-8 md:p-12 flex flex-col justify-end text-right">
                          <Link to="/contact" className="bg-orange-600 text-white py-4 md:py-6 rounded-2xl md:rounded-3xl font-black uppercase text-xs md:text-base text-center shadow-2xl hover:bg-orange-500 transition-all">
                             {t.price}
                          </Link>
                       </div>
                    </div>
                    <div className="p-8 md:p-12 text-right">
                       <span className="text-orange-600 font-black text-[10px] uppercase tracking-widest mb-3 md:mb-4 block">{p.category}</span>
                       <h3 className="text-2xl md:text-4xl font-black italic tracking-tighter text-zinc-950 mb-4 md:mb-6 leading-tight">{p.name[lang]}</h3>
                       <p className="text-zinc-500 text-sm md:text-lg font-medium leading-relaxed line-clamp-3">
                          {p.description[lang]}
                       </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-40">
                 <ShoppingBag className="w-16 h-16 md:w-24 md:h-24 text-zinc-100 mx-auto mb-6 md:mb-8" />
                 <p className="text-xl md:text-2xl font-black text-zinc-300 italic uppercase tracking-widest">{t.noResults}</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};
