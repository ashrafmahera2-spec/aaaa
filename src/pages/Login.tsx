import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useApp } from "../context/AppContext";
import { API } from "../services/api";

export const Login = () => {
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { lang, isLoggedIn, setIsLoggedIn } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn) navigate("/admin");
  }, [isLoggedIn, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await API.login(pass);
      if (res.token) {
        setIsLoggedIn(true);
        navigate("/admin");
      } else {
        setError(lang === "ar" ? "إذن الدخول مرفوض. كلمة مرور غير صالحة." : "Access Denied. Invalid password.");
      }
    } catch (err) {
      setError(lang === "ar" ? "حدث خطأ في الاتصال بالسيرفر" : "Connection error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white p-12 rounded-[4rem] text-center shadow-[0_50px_100px_rgba(0,0,0,0.5)]"
      >
        <div className="w-20 h-20 bg-orange-600 rounded-3xl mx-auto flex items-center justify-center rotate-12 mb-10 shadow-2xl relative overflow-hidden group">
          <motion.div 
            animate={{ y: [0, 80, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute inset-x-0 h-1 bg-white/40 blur-sm z-10"
          />
          <span className="text-white text-4xl font-black relative z-20">C</span>
        </div>
        <h1 className="text-4xl font-black text-zinc-950 mb-4 italic uppercase tracking-tighter">Admin Portal</h1>
        <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-widest mb-12">Authorized Access Only</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <input 
            type="password" 
            placeholder={lang === "ar" ? "كلمة المرور" : "Master Password"} 
            className="w-full bg-zinc-50 p-6 rounded-3xl text-center outline-none border-2 border-transparent focus:border-orange-600 transition-all font-black text-xl"
            value={pass}
            onChange={e => setPass(e.target.value)}
          />
          {error && <p className="text-red-500 font-bold text-sm bg-red-50 p-4 rounded-2xl">{error}</p>}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-zinc-950 hover:bg-orange-600 text-white py-6 rounded-3xl font-black uppercase italic tracking-tighter transition-all active:scale-95 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
             {loading ? (lang === 'ar' ? 'جاري التحميل...' : 'Launching...') : 'Launch Dashboard'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};
