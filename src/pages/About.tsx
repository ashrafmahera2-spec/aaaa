import React from "react";
import { motion } from "motion/react";
import { Globe, ShieldCheck, Zap, Heart } from "lucide-react";
import { useApp } from "../context/AppContext";
import { TRANSLATIONS } from "../constants";

export const About = () => {
  const { lang, siteConfig } = useApp();
  const t = TRANSLATIONS[lang];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={siteConfig.heroImage || undefined} className="w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm" />
        </div>
        <div className="relative z-10 container mx-auto px-6 pt-20">
           <motion.h1 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="text-4xl md:text-9xl font-black italic tracking-tighter uppercase mb-6 md:mb-8 leading-[1.1] md:leading-none"
           >
             {t.about}
           </motion.h1>
           <p className="text-sm md:text-4xl text-orange-600 font-black italic tracking-tighter uppercase mb-10 md:mb-24 max-w-4xl mx-auto px-4">
             {lang === "ar" ? "خبرة تتجاوز الخمسة عشر عاماً في صناعة الفحم المصري" : "Over 15 years of experience in the Egyptian charcoal industry"}
           </p>
        </div>
      </section>

      {/* Heritage */}
      <section className="py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
             <div className="relative px-4 md:px-0">
                <div className="aspect-square md:aspect-[4/5] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl relative z-10">
                   <img src="https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=1000" className="w-full h-full object-cover" alt="Factory" />
                </div>
                <div className="absolute -bottom-6 md:-bottom-10 -right-6 md:-right-10 w-32 h-32 md:w-64 md:h-64 bg-orange-600 rounded-3xl md:rounded-[3rem] -z-10 animate-pulse opacity-50 md:opacity-100" />
                <div className="absolute -top-6 md:-top-10 -left-6 md:-left-10 w-24 h-24 md:w-48 md:h-48 border-4 md:border-8 border-zinc-100 rounded-3xl md:rounded-[3rem] -z-10" />
             </div>
             <div className="text-right space-y-8 md:space-y-12 mt-12 lg:mt-0">
               <h2 className="text-4xl md:text-8xl font-black italic tracking-tighter text-zinc-950 uppercase leading-[1.1] md:leading-none">{lang === "ar" ? "تراثنا" : "Our Heritage"}</h2>
               <div className="space-y-6 md:space-y-8 text-base md:text-xl text-zinc-600 leading-relaxed font-medium">
                  <p>
                    {lang === "ar" 
                      ? "تأسس مصنع فحم العاصمة برؤية تهدف إلى إعادة تعريف معايير الجودة في صناعة الفحم المصري. من خلال الجمع بين الخبرة اليدوية التقليدية وأحدث تقنيات الإنتاج الآلية في أفران التفحيم المعزولة." 
                      : "Capital Charcoal Factory was established with a vision to redefine quality standards in the Egyptian charcoal industry. By combining traditional manual experience with the latest automated production technologies in insulated carbonization kilns."}
                  </p>
                  <p>
                    {lang === "ar"
                      ? "نحن لا ننتج الفحم فحسب، بل نبني علاقات ثقة طويلة الأمد مع شركائنا حول العالم، ملتزمين بالاستدامة البيئية من خلال استخدام مخلفات الأشجار الناتجة عن التقليم."
                      : "We don't just produce charcoal; we build long-term relationships of trust with our partners worldwide, committed to environmental sustainability by using tree waste resulting from pruning."}
                  </p>
               </div>
               <div className="grid grid-cols-2 gap-8 md:gap-12 pt-8 md:pt-12 border-t border-zinc-50">
                  <div>
                     <h4 className="text-4xl md:text-6xl font-black text-orange-600 mb-1 md:mb-2 italic">+15</h4>
                     <p className="text-[8px] md:text-xs font-black uppercase text-zinc-400 tracking-widest">{lang === "ar" ? "سنة من الخبرة" : "Years of Experience"}</p>
                  </div>
                  <div>
                     <h4 className="text-4xl md:text-6xl font-black text-orange-600 mb-1 md:mb-2 italic">50k+</h4>
                     <p className="text-[8px] md:text-xs font-black uppercase text-zinc-400 tracking-widest">{lang === "ar" ? "طن شحن سنوي" : "Annual Tons Shipped"}</p>
                  </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-32 bg-zinc-50">
         <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
               {[
                 { t: lang === "ar" ? "رؤيتنا" : "Our Vision", d: lang === "ar" ? "أن نكون الخيار الأول عالمياً للفحم النباتي المستدام عالي النقاء." : "To be the premier global choice for sustainable, high-purity natural charcoal.", i: <Globe className="w-8 h-8 md:w-10 md:h-10" /> },
                 { t: lang === "ar" ? "مهمتنا" : "Our Mission", d: lang === "ar" ? "تقديم منتجات طاقة صديقة للبيئة تلبي تطلعات عملائنا من حيث الجودة والسعر." : "Providing eco-friendly energy products that meet our customers' expectations in terms of quality and price.", i: <Zap className="w-8 h-8 md:w-10 md:h-10" /> },
                 { t: lang === "ar" ? "قيمنا" : "Our Values", d: lang === "ar" ? "الشفافية، الاستدامة، والتميز الصناعي في كل شروة نخرجها للعالم." : "Transparency, sustainability, and industrial excellence in every batch we release to the world.", i: <Heart className="w-8 h-8 md:w-10 md:h-10" /> },
               ].map((v, i) => (
                 <motion.div 
                   whileHover={{ y: -10 }}
                   key={i} 
                   className="bg-white p-10 md:p-16 rounded-[2.5rem] md:rounded-[4rem] text-right border border-zinc-100 shadow-sm hover:shadow-2xl transition-all duration-500"
                 >
                    <div className="text-orange-600 mb-8 md:mb-10">{v.i}</div>
                    <h3 className="text-2xl md:text-4xl font-black italic tracking-tighter mb-6 md:mb-8 uppercase">{v.t}</h3>
                    <p className="text-zinc-500 text-sm md:text-lg font-medium leading-relaxed">{v.d}</p>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>
      
      {/* Commitment */}
      <section className="py-20 md:py-32 bg-zinc-950 text-white">
        <div className="container mx-auto px-6 text-center">
           <ShieldCheck className="w-20 h-20 md:w-32 md:h-32 text-orange-600 mx-auto mb-8 md:mb-12" />
           <h2 className="text-4xl md:text-8xl font-black italic tracking-tighter uppercase mb-8 md:mb-12 leading-[1.1] md:leading-none">Total Quality Commitment</h2>
           <p className="text-lg md:text-3xl text-zinc-400 font-medium max-w-4xl mx-auto leading-relaxed italic px-4">
             {lang === "ar" 
               ? '"في فحم العاصمة، الجودة ليست خياراً، بل هي المعيار الذي لا ننزل عنه أبداً. كل طلبية هي وعد نفي به لعملائنا في كافة القارات."'
               : '"At Capital Charcoal, quality is not an option; it is the standard we never fall below. Every order is a promise we keep to our customers across all continents."'}
           </p>
        </div>
      </section>
    </div>
  );
};
