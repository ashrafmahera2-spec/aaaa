import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { useApp } from "../context/AppContext";
import { TRANSLATIONS } from "../constants";
import { API } from "../services/api";
import { ArrowRight, Calendar, Facebook, MessageSquare, Twitter } from "lucide-react";

export const Articles = () => {
  const { lang, articles } = useApp();
  const t = TRANSLATIONS[lang];

  return (
    <div className="bg-zinc-50 min-h-screen pt-48 pb-32">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24 text-right">
          <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter uppercase mb-8 leading-none">
            {t.blogTitle}
          </h1>
          <p className="text-2xl text-zinc-400 font-medium border-r-4 border-orange-600 pr-8">
            {lang === "ar" ? "مقالات وتقارير حصرية عن عالم الفحم والتصدير." : "Exclusive articles and reports on the world of charcoal and exports."}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {articles.map((item) => (
            <Link key={item.id} to={`/articles/${item.id}`} className="group bg-white rounded-[2.5rem] md:rounded-[4rem] overflow-hidden flex flex-col md:flex-row border border-zinc-100 hover:shadow-2xl transition duration-700 shadow-sm relative">
              <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img src={item.image || undefined} className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" alt="" />
              </div>
              <div className="w-full md:w-1/2 p-8 md:p-12 text-right flex flex-col justify-center">
                <div className="flex items-center justify-end gap-3 text-orange-600 font-black text-[10px] uppercase tracking-widest mb-4 md:mb-6">
                   <span>{item.date}</span> <Calendar size={12} />
                </div>
                <h3 className="text-2xl md:text-3xl font-black italic tracking-tighter mb-6 md:mb-8 leading-tight group-hover:text-orange-600 transition md:min-h-[5rem]">{item.title[lang]}</h3>
                 <p className="text-zinc-500 font-medium line-clamp-3 leading-relaxed text-sm md:text-base mb-6 md:mb-8">
                   {item.content[lang].replace(/<[^>]*>?/gm, '').slice(0, 150)}...
                 </p>
                <div className="mt-auto pt-6 md:pt-8 border-t border-zinc-50 flex items-center justify-end gap-3 text-orange-600 font-black text-xs uppercase tracking-widest group-hover:translate-x--2 transition-transform">
                   {t.viewDetails} <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ArticleDetail = () => {
  const { id } = useParams();
  const { lang, articles } = useApp();
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const t = TRANSLATIONS[lang];
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      // Try context first
      const found = articles.find(a => a.id === id);
      if (found) {
        setItem(found);
      } else {
        try {
          const data = await API.getArticle(id!);
          setItem(data);
        } catch (e) {
          console.error("Failed to fetch article", e);
        }
      }
      setLoading(false);
    };
    fetchArticle();
  }, [id, articles]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950">
       <motion.div 
         animate={{ rotate: 360, scale: [1, 1.2, 1] }} 
         transition={{ repeat: Infinity, duration: 1 }}
         className="w-16 h-16 border-4 border-orange-600 border-t-transparent rounded-full shadow-[0_0_20px_rgba(234,88,12,0.3)]"
       />
    </div>
  );

  if (!item) return (
    <div className="pt-48 text-center min-h-screen bg-zinc-50">
       <h1 className="text-9xl font-black italic text-zinc-200 mb-8 tracking-tighter">404</h1>
       <p className="text-4xl font-black italic tracking-tighter text-zinc-950 uppercase">{t.productNotFound}</p>
       <Link to="/articles" className="mt-12 inline-block bg-orange-600 text-white px-12 py-6 rounded-2xl font-black uppercase italic tracking-tighter hover:bg-zinc-950 transition-all">
          {lang === 'ar' ? 'العودة للمقالات' : 'Back to Articles'}
       </Link>
    </div>
  );

  const readingTime = Math.ceil((item.content[lang] || "").split(' ').length / 200);
  const relatedArticles = articles.filter(a => a.id !== id).slice(0, 2);

  return (
    <div className="bg-white min-h-screen">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[60] bg-zinc-100">
        <motion.div 
          className="h-full bg-orange-600"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="relative h-[70vh] md:h-[85vh] w-full bg-zinc-950">
         <motion.img 
           initial={{ scale: 1.1, opacity: 0 }}
           animate={{ scale: 1, opacity: 0.6 }}
           transition={{ duration: 1.5 }}
           src={item.image || undefined} 
           className="w-full h-full object-cover" 
           alt="" 
         />
         <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
         <div className="absolute bottom-0 left-0 right-0 p-6 md:p-20 text-right container mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="max-w-4xl ml-auto"
            >
               <div className="flex items-center justify-end gap-6 mb-8">
                  <span className="flex items-center gap-2 text-zinc-400 font-black text-[10px] uppercase tracking-widest">
                    <Calendar size={12} className="text-orange-600" /> {item.date}
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-black text-[10px] uppercase tracking-widest">
                    <div className="w-1 h-1 bg-orange-600 rounded-full" />
                    {readingTime} {lang === 'ar' ? 'دقائق قراءة' : 'min read'}
                  </span>
               </div>
               <h1 className="text-4xl md:text-8xl font-black text-zinc-950 italic tracking-tighter uppercase leading-none md:-mr-12 bg-white inline-block p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] shadow-2xl">
                 {item.title[lang]}
               </h1>
            </motion.div>
         </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16 md:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="shadow-2xl border border-zinc-100 p-8 md:p-24 rounded-[3rem] md:rounded-[5rem] bg-white -mt-24 md:-mt-48 relative z-10">
             <div 
               className="rich-text-content prose prose-zinc md:prose-xl max-w-none text-zinc-800"
               dir={lang === "ar" ? "rtl" : "ltr"}
               dangerouslySetInnerHTML={{ __html: item.content[lang] || "" }} 
             />
             
             {/* Share Section */}
             <div className="mt-20 pt-12 border-t border-zinc-100 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-4 order-2 md:order-1">
                   <Link to="/articles" className="text-orange-600 font-black text-xs uppercase tracking-widest flex items-center gap-3 bg-zinc-50 px-8 py-4 rounded-2xl hover:bg-orange-600 hover:text-white transition-all whitespace-nowrap">
                    {t.blogTitle} <ArrowRight className="w-4 h-4" />
                   </Link>
                </div>
                
                <div className="flex items-center gap-6 order-1 md:order-2">
                   <span className="text-zinc-400 font-black text-[10px] uppercase tracking-widest">
                      {lang === 'ar' ? 'مشاركة المقال:' : 'Share Article:'}
                   </span>
                   <div className="flex gap-4">
                      <a 
                        href={`https://wa.me/?text=${encodeURIComponent(item.title[lang] + ' ' + window.location.href)}`} 
                        target="_blank" 
                        rel="noopener"
                        className="w-12 h-12 bg-green-500 text-white rounded-xl flex items-center justify-center hover:bg-green-600 transition-all shadow-lg shadow-green-500/20"
                      >
                         <MessageSquare className="w-5 h-5 fill-current" />
                      </a>
                      <a 
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} 
                        target="_blank" 
                        rel="noopener"
                        className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
                      >
                         <Facebook className="w-5 h-5 fill-current" />
                      </a>
                   </div>
                </div>
             </div>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-32">
               <h3 className="text-4xl font-black italic tracking-tighter uppercase mb-12 text-right">
                 {t.otherArticles}
               </h3>
               <div className="grid md:grid-cols-2 gap-10">
                  {relatedArticles.map(a => (
                    <Link key={a.id} to={`/articles/${a.id}`} className="group bg-zinc-50 rounded-[3rem] overflow-hidden flex flex-col border border-zinc-100 hover:shadow-xl transition-all">
                       <div className="h-64 overflow-hidden">
                          <img src={a.image || undefined} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                       </div>
                       <div className="p-10 text-right">
                          <h4 className="text-2xl font-black italic tracking-tighter group-hover:text-orange-600 transition-colors">{a.title[lang]}</h4>
                       </div>
                    </Link>
                  ))}
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
