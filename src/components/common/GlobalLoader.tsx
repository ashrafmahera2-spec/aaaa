import React from "react";
import { motion } from "motion/react";

export const GlobalLoader = () => (
  <div className="fixed inset-0 z-[9999] bg-zinc-950 flex flex-col items-center justify-center p-10">
    <motion.div 
      animate={{ 
        scale: [1, 1.2, 1],
        rotate: [0, 180, 360]
      }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="w-24 h-24 bg-orange-600 rounded-[2.5rem] flex items-center justify-center shadow-[0_0_50px_rgba(234,88,12,0.3)]"
    >
      <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
    </motion.div>
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-12 text-center"
    >
      <h2 className="text-white text-3xl font-black italic tracking-tighter uppercase mb-4">Capital Charcoal</h2>
      <div className="h-1 w-48 bg-white/5 rounded-full overflow-hidden mx-auto">
        <motion.div 
          animate={{ x: [-200, 200] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="h-full w-1/2 bg-gradient-to-r from-transparent via-orange-600 to-transparent"
        />
      </div>
    </motion.div>
  </div>
);
