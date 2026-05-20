import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Facebook, Instagram } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { TRANSLATIONS } from "../../constants";

export const Footer = () => {
  const { lang, siteConfig } = useApp();
  const location = useLocation();

  if (["/admin", "/login", "/setup"].includes(location.pathname)) return null;

  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-zinc-950 text-white pt-20 md:pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 border-b border-white/5 pb-16 md:pb-20">
          <div className="md:col-span-2 space-y-6 md:space-y-8 text-right">
            <Link to="/" className="flex items-center gap-3 justify-end">
               {siteConfig.logo && <img src={siteConfig.logo || undefined} className="h-10 w-auto opacity-80" alt="Logo" />}
               <h3 className="text-3xl md:text-4xl font-black italic tracking-tighter">Capital Charcoal</h3>
            </Link>
            <p className="text-zinc-500 max-w-md leading-relaxed text-base md:text-lg font-medium ml-auto">
              {t.footerText}
            </p>
            <div className="flex gap-4 justify-end">
               {siteConfig.facebook && (
                 <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-orange-600 transition-all text-zinc-400 hover:text-white">
                   <Facebook className="w-5 h-5" />
                 </a>
               )}
               {siteConfig.instagram && (
                 <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-orange-600 transition-all text-zinc-400 hover:text-white">
                   <Instagram className="w-5 h-5" />
                 </a>
               )}
            </div>
          </div>
          <div className="space-y-6 md:space-y-8 text-right">
            <h4 className="text-orange-600 font-black text-xs uppercase tracking-[0.4em]">{lang === "ar" ? "استكشف" : "Explore"}</h4>
            <ul className="space-y-4 text-sm text-zinc-400 font-bold uppercase tracking-widest">
              <li><Link to="/products" className="hover:text-white transition-colors">{t.products}</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">{t.gallery}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">{t.price}</Link></li>
            </ul>
          </div>
          <div className="space-y-6 md:space-y-8 text-right">
            <h4 className="text-orange-600 font-black text-xs uppercase tracking-[0.4em]">{lang === "ar" ? "المقر الرئيسي" : "Headquarters"}</h4>
            <div className="space-y-4 text-zinc-400">
               <p className="text-sm font-bold leading-relaxed">{siteConfig.address[lang]}</p>
               <p className="text-xl md:text-2xl font-black text-white tracking-tighter">{siteConfig.phone}</p>
            </div>
          </div>
        </div>
        <div className="mt-12 text-center text-zinc-600 text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] px-4">
          {t.rights}
        </div>
      </div>
    </footer>
  );
};
