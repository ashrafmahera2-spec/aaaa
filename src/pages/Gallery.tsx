import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { TRANSLATIONS } from "../constants";

export const Gallery = () => {
  const { lang, gallery } = useApp();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<string | null>(null);
  const t = TRANSLATIONS[lang];

  const categories = [
    { id: "all", l: t.all },
    { id: "factory", l: lang === "ar" ? "المصنع" : "Factory" },
    { id: "process", l: lang === "ar" ? "الإنتاج" : "Production" },
    { id: "products", l: lang === "ar" ? "الشحنات" : "Shipments" },
  ];

  const filtered = gallery.filter(i => filter === "all" || i.category === filter);

  return (
    <div className="bg-white min-h-screen pt-32 md:pt-48 pb-20 md:pb-32">
      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-zinc-950/95 backdrop-blur-3xl flex items-center justify-center p-4 md:p-20"
            onClick={() => setSelected(null)}
          >
             <motion.button 
               className="absolute top-10 right-10 text-white hover:text-orange-600 transition-colors"
               onClick={() => setSelected(null)}
             >
                <X size={40} />
             </motion.button>
             <motion.img 
               initial={{ scale: 0.9, y: 20 }}
               animate={{ scale: 1, y: 0 }}
               src={selected} 
               className="max-w-full max-h-full rounded-2xl md:rounded-[3rem] shadow-2xl object-contain" 
               alt="" 
             />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <h1 className="text-4xl md:text-9xl font-black italic tracking-tighter uppercase mb-6 md:mb-10 leading-[1.1] md:leading-none">
            {t.gallery}
          </h1>
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mt-10 md:mt-16">
            {categories.map(cat => (
              <button 
                key={cat.id} 
                onClick={() => setFilter(cat.id)}
                className={`px-6 md:px-10 py-2 md:py-4 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest transition-all ${filter === cat.id ? 'bg-zinc-950 text-white shadow-2xl' : 'bg-zinc-50 text-zinc-400 border border-zinc-100 hover:text-zinc-950'}`}
              >
                 {cat.l}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                key={item.id} 
                className="group relative h-72 sm:h-96 md:h-[600px] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 border border-zinc-100"
                onClick={() => setSelected(item.url)}
              >
                <img src={item.url || undefined} className="w-full h-full object-cover transition duration-1000 group-hover:scale-110" alt={item.title[lang]} />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-zinc-950/20 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 md:p-12 text-right">
                  <span className="text-orange-500 font-black text-[10px] md:text-[10px] uppercase tracking-widest mb-3 md:mb-4">
                    {categories.find(c => c.id === item.category)?.l || item.category}
                  </span>
                  <h4 className="text-white text-xl md:text-3xl font-black leading-tight tracking-tighter italic uppercase">{item.title[lang]}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
