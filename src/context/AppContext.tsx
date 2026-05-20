import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, Article, SiteConfig, GalleryItem, Review, Inquiry, Language } from "../types";
import { SITE_CONFIG_INITIAL, INITIAL_PRODUCTS, INITIAL_ARTICLES, INITIAL_GALLERY, INITIAL_REVIEWS } from "../constants";
import { API } from "../services/api";

interface AppContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  articles: Article[];
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
  gallery: GalleryItem[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryItem[]>>;
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
  inquiries: Inquiry[];
  setInquiries: React.Dispatch<React.SetStateAction<Inquiry[]>>;
  siteConfig: SiteConfig;
  setSiteConfig: (config: SiteConfig) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (status: boolean) => void;
  logout: () => void;
  loading: boolean;
  toast: (msg: string) => void;
}

export const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem("lang") as Language) || "ar");
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [gallery, setGallery] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(SITE_CONFIG_INITIAL);
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  // Sync language with localStorage
  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  // Handle Logout Utility
  const logout = () => {
    API.logout();
    setIsLoggedIn(false);
  };

  // Initial Data Fetching from Database
  useEffect(() => {
    const init = async () => {
      try {
        const [p, a, g, r, s, i] = await Promise.all([
          API.getProducts(),
          API.getArticles(),
          API.getGallery(),
          API.getReviews(),
          API.getSettings(),
          API.getInquiries()
        ]);
        
        if (p && Array.isArray(p)) setProducts(p);
        if (a && Array.isArray(a)) setArticles(a);
        if (g && Array.isArray(g)) setGallery(g);
        if (r && Array.isArray(r)) setReviews(r);
        if (s && s.phone) setSiteConfig(s);
        if (i && Array.isArray(i)) setInquiries(i);
      } catch (err) {
        console.error("Failed to load data", err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const toast = (msg: string) => {
    const el = document.createElement("div");
    el.className = "fixed bottom-10 left-1/2 -translate-x-1/2 bg-zinc-950 text-white px-8 py-4 rounded-2xl z-[9999] shadow-2xl animate-fade-in-up font-bold text-center min-w-[200px]";
    el.innerText = msg;
    document.body.appendChild(el);
    setTimeout(() => {
      el.classList.add("animate-fade-out-down");
      setTimeout(() => document.body.removeChild(el), 500);
    }, 3000);
  };

  const value = {
    lang, setLang,
    products, setProducts,
    articles, setArticles,
    gallery, setGallery,
    reviews, setReviews,
    inquiries, setInquiries,
    siteConfig, setSiteConfig,
    isLoggedIn, setIsLoggedIn,
    logout,
    loading,
    toast
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
