import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { useApp } from "../context/AppContext";
import { TRANSLATIONS } from "../constants";
import { API } from "../services/api";

export const Contact = () => {
  const { lang, siteConfig, toast } = useApp();
  const t = TRANSLATIONS[lang];
  
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!form.name || !form.msg) {
       toast(lang === "ar" ? "برجاء ملء جميع الخانات المطلوبة" : "Please fill required fields");
       return;
    }
    
    if (form.email && !emailRegex.test(form.email)) {
       toast(lang === "ar" ? "برجاء إدخال بريد إلكتروني صحيح" : "Please enter a valid email");
       return;
    }
    
    setIsSending(true);
    try {
      await API.sendInquiry(form);
      toast(lang === "ar" ? "تم إرسال رسالتك بنجاح، سنقوم بالرد عليك قريباً" : "Message sent. We will contact you soon.");
      setForm({ name: "", email: "", msg: "" });
    } catch (err) {
      toast(lang === "ar" ? "حدث خطأ أثناء الإرسال" : "Error sending message");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-zinc-50 min-h-screen">
      {/* Hero */}
      <section className="bg-zinc-950 pt-32 md:pt-48 pb-20 md:pb-32 text-center text-white px-6">
        <h1 className="text-4xl md:text-9xl font-black italic tracking-tighter uppercase mb-4 md:mb-8 leading-[1.1] md:leading-none">
          {t.contactUs}
        </h1>
        <p className="text-base md:text-2xl text-zinc-400 font-medium max-w-2xl mx-auto px-4 md:px-0">
          {lang === "ar" ? "جاهزون للرد على كافة استفساراتكم بشأن الطلبات المحلية والدولية." : "Ready to answer all your inquiries regarding local and international orders."}
        </p>
      </section>

      <section className="py-16 md:py-24 -mt-12 md:-mt-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            {/* Info */}
            <div className="space-y-6 md:space-y-8">
              {[
                { i: <Phone size={20} />, t: TRANSLATIONS[lang].call, v: siteConfig.phone, c: "bg-orange-600", link: `tel:${siteConfig.phone}` },
                { i: <MessageSquare size={20} />, t: TRANSLATIONS[lang].whatsapp, v: siteConfig.whatsapp, c: "bg-green-600", link: `https://wa.me/${siteConfig.whatsapp}` },
                { i: <MapPin size={20} />, t: TRANSLATIONS[lang].address, v: siteConfig.address[lang], c: "bg-zinc-950" },
              ].map((item, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="bg-white p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-zinc-100 shadow-sm hover:shadow-xl transition-all text-right"
                >
                   <div className={`w-12 h-12 md:w-14 md:h-14 ${item.c} text-white rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 shadow-lg`}>
                      {item.i}
                   </div>
                   <h4 className="text-zinc-400 font-black text-[10px] uppercase tracking-widest mb-2">{item.t}</h4>
                   {item.link ? (
                     <a href={item.link} className="text-xl md:text-2xl font-black text-zinc-950 tracking-tighter italic break-all hover:text-orange-600 transition-all">{item.v}</a>
                   ) : (
                     <p className="text-lg md:text-2xl font-black text-zinc-950 tracking-tighter italic">{item.v}</p>
                   )}
                </motion.div>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
               <motion.div 
                 initial={{ opacity: 0, y: 50 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="bg-white p-8 md:p-20 rounded-[2.5rem] md:rounded-[4rem] border border-zinc-100 shadow-sm"
               >
                  <form onSubmit={handleSubmit} className="space-y-8 md:space-y-12 text-right">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                        <div className="space-y-3 md:space-y-4">
                           <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">{t.name}</label>
                           <input 
                             value={form.name}
                             onChange={e => setForm({...form, name: e.target.value})}
                             className="w-full bg-zinc-50 p-4 md:p-6 rounded-2xl md:rounded-3xl text-lg md:text-xl font-medium outline-none border-2 border-transparent focus:border-orange-600 focus:bg-white transition-all" 
                           />
                        </div>
                        <div className="space-y-3 md:space-y-4">
                           <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">{t.email}</label>
                           <input 
                             type="email"
                             value={form.email}
                             onChange={e => setForm({...form, email: e.target.value})}
                             className="w-full bg-zinc-50 p-4 md:p-6 rounded-2xl md:rounded-3xl text-lg md:text-xl font-medium outline-none border-2 border-transparent focus:border-orange-600 focus:bg-white transition-all" 
                           />
                        </div>
                     </div>
                     <div className="space-y-3 md:space-y-4">
                        <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">{t.message}</label>
                        <textarea 
                          value={form.msg}
                          onChange={e => setForm({...form, msg: e.target.value})}
                          className="w-full bg-zinc-50 p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] text-lg md:text-xl font-medium outline-none border-2 border-transparent focus:border-orange-600 focus:bg-white transition-all h-48 md:h-60" 
                        />
                     </div>
                     <button 
                       disabled={isSending}
                       className={`w-full ${isSending ? 'bg-zinc-100' : 'bg-zinc-950'} hover:bg-orange-600 text-white py-5 md:py-8 rounded-2xl md:rounded-[2.5rem] font-black text-lg md:text-2xl italic uppercase tracking-tighter flex items-center justify-center gap-4 md:gap-6 transition-all shadow-2xl active:scale-95`}
                     >
                       {isSending ? (lang === "ar" ? "جاري الإرسال..." : "Sending...") : (
                         <>
                           {t.send} <Send size={24} className={lang === "ar" ? "rotate-180" : ""} />
                         </>
                       )}
                     </button>
                  </form>
               </motion.div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Map Section */}
      <section className="h-[400px] md:h-[600px] bg-zinc-200 grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden relative border-t-4 md:border-t-8 border-orange-600">
         <iframe 
           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13651.1235678!2d31.6606!3d31.4287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI1JzQzLjMiTiAzMcKwMzknMzguMiJF!5e0!3m2!1sen!2seg!4v1621234567890!5m2!1sen!2seg" 
           className="w-full h-full border-0"
           allowFullScreen={true}
           loading="lazy"
         ></iframe>
      </section>
    </div>
  );
};
