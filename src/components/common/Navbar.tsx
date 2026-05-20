import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, Globe, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../../context/AppContext";
import { TRANSLATIONS } from "../../constants";

export const Navbar = () => {
  const { lang, setLang, siteConfig } = useApp();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (["/admin", "/login", "/setup"].includes(location.pathname)) return null;

  const t = TRANSLATIONS[lang];
  const links = [
    { p: "/", l: t.home },
    { p: "/products", l: t.products },
    { p: "/gallery", l: t.gallery },
    { p: "/articles", l: t.articles },
    { p: "/about", l: t.about },
    { p: "/contact", l: t.contactUs },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-zinc-950/95 backdrop-blur-xl shadow-2xl" : "bg-transparent"
      }`}
    >
      {/* Top Bar */}
      <div className={`hidden md:block transition-all duration-500 border-b border-white/5 ${
        scrolled ? "h-0 py-0 opacity-0 overflow-hidden" : "h-10 py-2"
      }`}>
        <div className="container mx-auto px-6 flex items-center justify-between text-[10px] uppercase font-black tracking-widest text-zinc-400">
          <div className="flex items-center gap-6">
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 hover:text-orange-600 transition-colors">
              <Phone size={12} className="text-orange-600" />
              <span>{siteConfig.phone}</span>
            </a>
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-orange-600 transition-colors">
              <Mail size={12} className="text-orange-600" />
              <span>{siteConfig.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
             <span>{siteConfig.address[lang]}</span>
          </div>
        </div>
      </div>

      <nav className={`transition-all duration-500 ${scrolled ? "h-20" : "h-24 md:h-28"}`}>
        <div className="container mx-auto px-6 h-full flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              {siteConfig.logo ? (
                <img src={siteConfig.logo || undefined} className="h-10 md:h-12 w-auto object-contain" alt="Logo" />
              ) : (
                <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-600 rounded-xl md:rounded-2xl flex items-center justify-center font-black text-xl md:text-2xl rotate-12 shadow-lg group-hover:rotate-0 transition-transform duration-500">
                  C
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-2xl md:text-3xl font-black tracking-tighter uppercase italic leading-none text-white">
                {lang === "ar" ? "العاصمة" : "Capital"}
              </span>
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-orange-600 mt-1">
                {lang === "ar" ? "للفحم النباتي" : "Charcoal Export"}
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-10">
            <div className="flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.p}
                  to={link.p}
                  className={`text-xs font-black uppercase tracking-widest relative group transition-colors ${
                    location.pathname === link.p ? "text-orange-500" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {link.l}
                  <span className={`absolute -bottom-2 left-0 h-0.5 bg-orange-600 transition-all duration-500 ${
                    location.pathname === link.p ? "w-full" : "w-0 group-hover:w-full"
                  }`} />
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4 pl-8 border-l border-white/10 ml-4">
              <button
                onClick={() => setLang(lang === "ar" ? "en" : "ar")}
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors uppercase text-[10px] font-black tracking-widest"
              >
                <Globe size={14} className="text-orange-600" />
                {lang === "ar" ? "English" : "العربية"}
              </button>
              
              <Link 
                to="/contact" 
                className="bg-orange-600 text-white px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-500 transition-all shadow-xl shadow-orange-600/20 flex items-center gap-2 group"
              >
                {lang === "ar" ? "اطلب عرض سعر" : "Get Quote"}
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 lg:hidden">
            <button
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              className="p-2 text-zinc-400 hover:text-white"
            >
              <Globe size={20} />
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="w-12 h-12 flex items-center justify-center bg-white/5 rounded-xl text-zinc-400 hover:text-white border border-white/10"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed inset-0 z-50 bg-zinc-950 p-8 flex flex-col pt-32 lg:hidden ${lang === 'ar' ? 'text-right' : 'text-left'}`}
          >
            <button 
              onClick={() => setIsMenuOpen(false)} 
              className="absolute top-8 right-8 w-14 h-14 flex items-center justify-center bg-white/5 rounded-2xl text-zinc-400 hover:text-white border border-white/10"
            >
              <X size={32} />
            </button>
            
            <div className="flex flex-col gap-6">
              {links.map((link, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={link.p}
                >
                  <Link
                    to={link.p}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-4xl md:text-5xl font-black uppercase tracking-tighter italic block ${
                      location.pathname === link.p ? "text-orange-600" : "text-white"
                    }`}
                  >
                    {link.l}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto space-y-6">
               <div className="grid grid-cols-2 gap-4">
                  <a href={`tel:${siteConfig.phone}`} className="bg-white/5 p-6 rounded-3xl border border-white/10 flex flex-col items-center gap-3">
                    <Phone className="text-orange-600" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{t.contactUs}</span>
                  </a>
                  <button
                    onClick={() => {
                      setLang(lang === "ar" ? "en" : "ar");
                      setIsMenuOpen(false);
                    }}
                    className="bg-orange-600/10 p-6 rounded-3xl border border-orange-600/20 flex flex-col items-center gap-3"
                  >
                    <Globe className="text-orange-600" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-orange-600">
                      {lang === "ar" ? "English" : "العربية"}
                    </span>
                  </button>
               </div>
               
               <Link 
                 to="/contact" 
                 onClick={() => setIsMenuOpen(false)}
                 className="w-full bg-orange-600 text-white p-8 rounded-3xl text-center font-black uppercase tracking-widest flex items-center justify-center gap-4 text-xl italic"
               >
                 {lang === "ar" ? "تواصل معنا الآن" : "Contact Now"}
                 <ArrowRight />
               </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

