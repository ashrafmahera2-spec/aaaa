import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Globe, Star, Zap, ImageIcon, ShieldCheck } from "lucide-react";
import { useApp } from "../context/AppContext";
import { TRANSLATIONS } from "../constants";
import { SEO } from "../components/common/SEO";
import { PremiumSlider } from "../components/common/PremiumSlider";

export const Home = () => {
  const { lang, products, articles, reviews, siteConfig, gallery } = useApp();
  const t = TRANSLATIONS[lang];

  return (
    <div className="overflow-hidden">
      <SEO />
      {/* Hero Section */}
      <section className="relative min-h-screen md:min-h-[95vh] flex items-center justify-center text-center text-white bg-zinc-950 pt-32 pb-20 px-4">
        <div className="absolute inset-0 z-0">
          <img src={siteConfig.heroImage || undefined} className="w-full h-full object-cover opacity-30" alt="Factory" />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/20 via-transparent to-zinc-950" />
        </div>
        <div className="relative z-10 w-full max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-orange-600 px-4 py-1.5 md:px-6 md:py-2 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] mb-8 md:mb-10 shadow-lg"
          >
            {lang === "ar" ? "مصنع فحم العاصمة" : "Capital Charcoal Factory"}
          </motion.div>
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-black mb-6 md:mb-10 leading-[1.1] md:leading-none tracking-tighter italic uppercase px-2">
            {siteConfig.heroTitle[lang]}
          </h1>
          <p className="text-sm md:text-3xl text-zinc-300 mb-10 md:mb-14 max-w-3xl mx-auto font-medium leading-relaxed px-4 md:px-0">
            {siteConfig.heroSub[lang]}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 w-full max-w-sm mx-auto sm:max-w-none px-6">
            <Link 
              to="/products"
              className="w-full sm:w-auto bg-orange-600 hover:bg-orange-500 text-white px-8 md:px-12 py-4 md:py-6 rounded-xl md:rounded-2xl font-black text-sm md:text-lg uppercase tracking-widest transition-all shadow-2xl"
            >
              {t.products}
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 text-white px-8 md:px-12 py-4 md:py-6 rounded-xl md:rounded-2xl font-black text-sm md:text-lg uppercase tracking-widest transition-all"
            >
              {t.contactUs}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-20 gap-8">
            <div className="max-w-2xl text-right">
              <h2 className="text-4xl md:text-7xl font-black text-zinc-950 italic tracking-tighter mb-4 md:mb-6 uppercase">
                {t.products}
              </h2>
              <p className={`text-zinc-500 text-base md:text-xl font-medium leading-relaxed ${lang === "ar" ? "border-r-4 pr-6" : "border-l-4 pl-6"} border-orange-600`}>
                {lang === "ar" 
                   ? "تشكيلة واسعة من أجود أنواع الفحم النباتي الطبيعي، مختارة بعناية لتلبية كافة احتياجاتك." 
                   : "A wide selection of the finest natural charcoal, carefully selected to meet all your needs."}
              </p>
            </div>
            <Link to="/products" className="group text-zinc-400 font-black text-[10px] md:text-sm uppercase tracking-widest hover:text-orange-600 transition flex items-center gap-3">
              {t.catalogLink} <span className={`group-hover:${lang === "ar" ? "-translate-x-2" : "translate-x-2"} transition-transform`}>→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {products.slice(0, 3).map((item) => (
              <Link key={item.id} to="/products" className="group flex flex-col">
                <div className="aspect-[4/5] md:h-[500px] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-sm border border-zinc-100 mb-6 md:mb-8 relative">
                  <img src={item.images[0] || undefined} className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" alt={item.name[lang]} />
                  <div className="absolute inset-0 bg-zinc-950/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="text-orange-600 text-[10px] font-black uppercase tracking-widest mb-2 md:mb-3 text-right block">{item.category}</span>
                <h3 className="text-2xl md:text-3xl font-black italic tracking-tighter group-hover:text-orange-600 transition text-right leading-tight">{item.name[lang]}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Journey - Slider Section */}
      <section className="py-20 md:py-32 bg-zinc-950 text-white overflow-hidden">
        <div className="container mx-auto px-6">
           <div className="flex flex-col md:flex-row justify-between items-center mb-16 md:mb-24 gap-8">
              <Link to="/gallery" className="order-2 md:order-1 group text-zinc-400 font-black text-[10px] md:text-sm uppercase tracking-widest hover:text-orange-600 transition flex items-center gap-3">
                {lang === "ar" ? "مشاهدة المعرض الكامل" : "View Full Gallery"} <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="order-1 md:order-2 max-w-2xl text-right">
                <h2 className="text-4xl md:text-7xl font-black italic tracking-tighter mb-4 md:mb-6 uppercase">
                   {lang === 'ar' ? 'رحلة الإنتاج' : 'Visual Journey'}
                </h2>
                <div className="flex justify-end">
                   <p className={`text-zinc-500 text-base md:text-xl font-medium leading-relaxed ${lang === "ar" ? "border-r-4 pr-6" : "border-l-4 pl-6"} border-orange-600`}>
                      {lang === "ar" 
                        ? "استكشف كواليس إنتاج الفحم وتجهيز الشحنات الدولية بأعلى المعايير." 
                        : "Explore the behind-the-scenes of charcoal production and international shipment preparations."}
                   </p>
                </div>
              </div>
           </div>
           
           <div className="h-[400px] md:h-[800px] w-full">
              <PremiumSlider 
                items={gallery.length > 0 ? gallery : [
                  { url: "https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=1200", title: { ar: "شحنة مميزة", en: "Premium Shipment" }, category: "products" },
                  { url: "https://images.unsplash.com/photo-1599619351208-3e6c839d6828?q=80&w=1200", title: { ar: "خط الإنتاج", en: "Production Line" }, category: "process" }
                ]}
                renderItem={(item) => (
                  <div className="relative h-full w-full">
                    <img src={item.url || undefined} className="w-full h-full object-cover" alt="" />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-12 md:bottom-24 right-12 md:right-24 text-right">
                       <h3 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase mb-2">{item.title[lang]}</h3>
                       <div className="h-1 w-24 md:w-48 bg-orange-600 ml-auto" />
                    </div>
                  </div>
                )}
              />
           </div>
        </div>
      </section>

      {/* Quality Journey */}
      <section className="py-20 md:py-32 bg-zinc-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-7xl font-black text-zinc-950 italic tracking-tighter uppercase mb-4 md:mb-6">{t.qualityJourney}</h2>
          <p className="text-zinc-400 text-base md:text-xl font-medium max-w-2xl mx-auto mb-16 md:mb-24 px-4 md:px-0">{t.qualitySub}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 text-right">
            {t.steps.map((step: any, idx: number) => (
              <div key={idx} className="bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-zinc-100 hover:shadow-xl transition duration-500 relative">
                <div className="text-3xl md:text-5xl mb-6 md:mb-8 w-12 h-12 md:w-16 md:h-16 bg-zinc-50 rounded-xl md:rounded-2xl flex items-center justify-center">{step.i}</div>
                <h4 className="text-xl md:text-2xl font-black italic tracking-tighter mb-2 md:mb-4 text-zinc-950">{step.t}</h4>
                <p className="text-sm md:text-base text-zinc-500 font-medium leading-relaxed">{step.d}</p>
                <div className="absolute -top-3 -right-3 w-10 h-10 md:w-12 md:h-12 bg-zinc-950 text-white rounded-full flex items-center justify-center font-black md:text-xl italic">{idx + 1}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Heritage Summary */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
           <div className="grid md:grid-cols-2 gap-24 items-center">
              <div className="h-[600px] rounded-[4rem] overflow-hidden relative">
                 <img src="https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=1000" className="w-full h-full object-cover" alt="Factory" />
              </div>
              <div className="text-right space-y-10">
                <h2 className="text-5xl font-black italic tracking-tighter text-zinc-950 uppercase">{lang === "ar" ? "تراثنا" : "Our Heritage"}</h2>
                <p className="text-xl text-zinc-600 leading-relaxed font-medium">
                  {lang === "ar" ? "تأسس مصنع فحم العاصمة برؤية تهدف إلى إعادة تعريف معايير الجودة في صناعة الفحم المصري. من خلال الجمع بين الخبرة اليدوية التقليدية وأحدث تقنيات الإنتاج الآلية في أفران التفحيم المعزولة." : "Capital Charcoal Factory was established with a vision to redefine quality standards in the Egyptian charcoal industry. By combining traditional manual experience with the latest automated production technologies in insulated carbonization kilns."}
                </p>
                
                <div className="grid grid-cols-2 gap-8 pt-10">
                  <div>
                    <h4 className="text-4xl font-black text-orange-600 mb-2">+15</h4>
                    <p className="text-xs font-black uppercase text-zinc-400 tracking-widest">{lang === "ar" ? "سنوات الخبرة" : "Years Experience"}</p>
                  </div>
                  <div>
                    <h4 className="text-4xl font-black text-orange-600 mb-2">50k+</h4>
                    <p className="text-xs font-black uppercase text-zinc-400 tracking-widest">{lang === "ar" ? "الأطنان السنوية" : "Annual Tonnage"}</p>
                  </div>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Values Icons */}
      <section className="py-32 bg-zinc-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-right">
            {[
              { 
                t: lang === "ar" ? "رؤيتنا" : "Our Vision", 
                d: lang === "ar" ? "أن نكون الخيار الأول عالمياً للفحم النباتي المستدام عالي النقاء." : "To be the premier global choice for sustainable, high-purity natural charcoal.", 
                i: <Globe className="w-10 h-10" /> 
              },
              { 
                t: lang === "ar" ? "جودتنا" : "Our Quality", 
                d: lang === "ar" ? "كل قطعة فحم تخضع لفحص دقيق لضمان الاحتراق المثالي." : "Every piece of charcoal undergoes rigorous testing to ensure perfect combustion.", 
                i: <Star className="w-10 h-10" /> 
              },
              { 
                t: lang === "ar" ? "بيئتنا" : "Our Environment", 
                d: lang === "ar" ? "نستخدم مخلفات الأشجار ولا نقطع الغابات، ونستخدم أفران صديقة للبيئة." : "We use tree waste without deforestation, utilizing eco-friendly carbonization kilns.", 
                i: <Zap className="w-10 h-10" /> 
              }
            ].map((box, i) => (
              <div key={i} className="p-16 bg-white rounded-[4rem] border border-zinc-100 group hover:bg-zinc-950 hover:text-white transition-all duration-700">
                <div className="text-orange-600 mb-8">{box.i}</div>
                <h3 className="text-3xl font-black italic tracking-tighter mb-6 uppercase">{box.t}</h3>
                <p className="text-zinc-500 font-medium leading-relaxed group-hover:text-zinc-400">{box.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-7xl font-black text-zinc-950 italic tracking-tighter uppercase mb-12 md:mb-24">{t.blogTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {articles.slice(0, 2).map((item) => (
              <Link key={item.id} to={`/articles/${item.id}`} className="group bg-zinc-50 rounded-[2.5rem] md:rounded-[4rem] overflow-hidden flex flex-col md:flex-row border border-zinc-100 hover:shadow-xl transition duration-700">
                <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                  <img src={item.image || undefined} className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" alt={item.title[lang]} />
                </div>
                <div className="w-full md:w-1/2 p-8 md:p-12 text-right flex flex-col justify-center">
                  <span className="text-orange-600 font-black text-[10px] uppercase tracking-widest mb-3 md:mb-4">{item.date}</span>
                  <h3 className="text-2xl md:text-3xl font-black italic tracking-tighter mb-4 md:mb-6 leading-tight group-hover:text-orange-600 transition">{item.title[lang]}</h3>
                  <p className="text-zinc-500 font-medium line-clamp-2 leading-relaxed text-sm mb-4 md:mb-6">
                    {item.content[lang].replace(/<[^>]*>?/gm, '')}
                  </p>
                  <span className="text-orange-600 font-black text-[10px] md:text-xs uppercase tracking-widest flex items-center justify-end gap-2">
                    {t.viewDetails} <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32 bg-zinc-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl md:text-8xl font-black text-zinc-950 italic tracking-tighter uppercase leading-none">{t.reviewsTitle}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 px-4 md:px-0">
            {reviews.map((rev, idx) => (
              <motion.div 
                key={rev.id} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] shadow-sm border border-zinc-100 flex flex-col h-full text-right hover:shadow-2xl transition-all duration-500"
              >
                <div className="flex gap-1 mb-8 md:mb-10 text-orange-500 justify-end">
                  {[...Array(rev.rating)].map((_, i) => <Star key={i} size={16} className="fill-current" />)}
                </div>
                <p className="text-zinc-700 text-lg md:text-2xl italic leading-relaxed mb-10 md:mb-12 flex-grow">"{rev.comment[lang]}"</p>
                <div className="flex items-center gap-4 md:gap-6 pt-8 md:pt-10 border-t border-zinc-100 flex-row-reverse">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-zinc-100 overflow-hidden shadow-lg border-2 border-white">
                    <img src={rev.avatar || undefined} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="text-right">
                    <h4 className="font-black text-xl md:text-2xl text-zinc-950 tracking-tighter italic leading-none">{rev.author}</h4>
                    <span className="text-[8px] md:text-[10px] text-zinc-400 font-black uppercase tracking-widest mt-1 block">Premium Partner</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Certs Banner */}
      <section className="py-24 bg-zinc-950 text-white">
        <div className="container mx-auto px-6">
           <div className="flex flex-wrap justify-between items-center gap-10">
              <div className="max-w-md text-right">
                 <ShieldCheck className="w-16 h-16 text-orange-600 mb-6" />
                 <h4 className="text-3xl font-black italic tracking-tighter uppercase mb-4">Export Certified</h4>
                 <p className="text-zinc-500 font-medium">We adhere to ISO and European standards for all export shipments.</p>
              </div>
              <div className="flex flex-wrap gap-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
                  {['ISO 9001', 'REACH', 'EN 1860', 'FSC'].map(c => (
                    <span key={c} className="text-3xl md:text-5xl font-black italic tracking-tighter border-b-4 border-orange-600">{c}</span>
                  ))}
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};
