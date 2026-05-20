import React from "react";
import { motion } from "motion/react";
import { MessageSquare, Phone } from "lucide-react";
import { useApp } from "../../context/AppContext";

export const FloatingContactButtons = () => {
  const { siteConfig, lang } = useApp();

  return (
    <div className={`fixed bottom-6 md:bottom-10 z-[100] flex flex-col gap-4 ${lang === 'ar' ? 'left-6 md:left-10' : 'right-6 md:right-10'}`}>
      <motion.a 
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(34,197,94,0.4)] hover:shadow-[0_15px_40px_rgba(34,197,94,0.6)] transition-all"
      >
        <MessageSquare className="w-8 h-8 fill-current" />
      </motion.a>
      <motion.a 
        initial={{ scale: 0, rotate: 45 }}
        animate={{ scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href={`tel:${siteConfig.phone}`}
        className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(234,88,12,0.4)] hover:shadow-[0_15px_40px_rgba(234,88,12,0.6)] transition-all"
      >
        <Phone className="w-8 h-8 fill-current" />
      </motion.a>
    </div>
  );
};
