import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Settings, 
  Smartphone, 
  Globe, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Camera,
  MessageSquare,
  MapPin,
  Database
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { API } from "../services/api";

export const Setup = () => {
  const { siteConfig, setSiteConfig, lang, toast } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const [dbForm, setDbForm] = useState({ host: "localhost", user: "", password: "", database: "" });
  const [dbStatus, setDbStatus] = useState({ checked: false, connected: false, message: "" });
  const [testingDb, setTestingDb] = useState(false);

  const next = () => setStep(s => Math.min(s + 1, totalSteps));
  const prev = () => setStep(s => Math.max(s - 1, 1));

  const handleDbTestAndInit = async () => {
    setTestingDb(true);
    setDbStatus({ checked: true, connected: false, message: "" });
    try {
      const configRes = await API.updateDbConfig(dbForm);
      if (configRes && configRes.success) {
        const initRes = await API.initDatabase();
        if (initRes && initRes.success) {
          setDbStatus({
            checked: true,
            connected: true,
            message: lang === 'ar' ? 'تم الاتصال وتهيئة الجداول بنجاح!' : 'Connected and tables initialized successfully!'
          });
          toast(lang === 'ar' ? 'تم الاتصال بنجاح بقاعدة البيانات' : 'Successfully connected to database');
        } else {
          setDbStatus({
            checked: true,
            connected: false,
            message: lang === 'ar' ? 'فشل تهيئة الجداول في قاعدة البيانات.' : 'Failed to initialize database tables.'
          });
        }
      } else {
        setDbStatus({
          checked: true,
          connected: false,
          message: lang === 'ar' ? 'فشل الاتصال: يرجى التحقق من بيانات الاعتماد.' : 'Connection failed: please verify credentials.'
        });
      }
    } catch (err: any) {
      setDbStatus({
        checked: true,
        connected: false,
        message: lang === 'ar' ? 'خطأ في الاتصال بقاعدة البيانات.' : 'Error connecting to database.'
      });
    } finally {
      setTestingDb(false);
    }
  };

  const handleComplete = async () => {
    try {
      await API.saveSettings(siteConfig);
      toast(lang === "ar" ? "تم ضبط المصنع بنجاح" : "Factory setup completed successfully");
      navigate("/admin");
    } catch (e) {
      toast("Error saving settings");
    }
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-orange-600 rounded-3xl mx-auto flex items-center justify-center rotate-12 mb-6 shadow-2xl">
                <Globe className="text-white w-10 h-10" />
              </div>
              <h2 className="text-4xl font-black italic tracking-tighter uppercase">{lang === 'ar' ? 'هوية المصنع' : 'Factory Identity'}</h2>
              <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-widest mt-2">Step 01 - Branding</p>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">{lang === 'ar' ? 'اسم المصنع (عربي)' : 'Factory Name (AR)'}</label>
                <input 
                  value={siteConfig.heroTitle.ar}
                  onChange={e => setSiteConfig({...siteConfig, heroTitle: {...siteConfig.heroTitle, ar: e.target.value}})}
                  className="w-full bg-zinc-50 p-6 rounded-2xl outline-none focus:ring-2 focus:ring-orange-600 transition-all font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">{lang === 'ar' ? 'وصف مختصر' : 'Short Description'}</label>
                <textarea 
                  value={siteConfig.heroSub.ar}
                  onChange={e => setSiteConfig({...siteConfig, heroSub: {...siteConfig.heroSub, ar: e.target.value}})}
                  className="w-full bg-zinc-50 p-6 rounded-2xl outline-none focus:ring-2 focus:ring-orange-600 transition-all font-medium h-32"
                />
              </div>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-green-600 rounded-3xl mx-auto flex items-center justify-center rotate-12 mb-6 shadow-2xl">
                <Smartphone className="text-white w-10 h-10" />
              </div>
              <h2 className="text-4xl font-black italic tracking-tighter uppercase">{lang === 'ar' ? 'قنوات التواصل' : 'Communication'}</h2>
              <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-widest mt-2">Step 02 - Reach Out</p>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">WhatsApp</label>
                  <input 
                    value={siteConfig.whatsapp}
                    onChange={e => setSiteConfig({...siteConfig, whatsapp: e.target.value})}
                    className="w-full bg-zinc-50 p-6 rounded-2xl outline-none font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Phone</label>
                  <input 
                    value={siteConfig.phone}
                    onChange={e => setSiteConfig({...siteConfig, phone: e.target.value})}
                    className="w-full bg-zinc-50 p-6 rounded-2xl outline-none font-bold"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">{lang === 'ar' ? 'العنوان الفعلي' : 'Physical Address'}</label>
                <div className="relative">
                  <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-300" />
                  <input 
                    value={siteConfig.address.ar}
                    onChange={e => setSiteConfig({...siteConfig, address: {...siteConfig.address, ar: e.target.value}})}
                    className="w-full bg-zinc-50 p-6 pl-16 rounded-2xl outline-none font-medium"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-blue-600 rounded-3xl mx-auto flex items-center justify-center rotate-12 mb-6 shadow-2xl">
                <Camera className="text-white w-10 h-10" />
              </div>
              <h2 className="text-4xl font-black italic tracking-tighter uppercase">{lang === 'ar' ? 'الصور الأساسية' : 'Visual Assets'}</h2>
              <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-widest mt-2">Step 03 - Appearance</p>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase text-zinc-400">{lang === 'ar' ? 'الشعار' : 'Logo URL'}</label>
                  <div className="aspect-square bg-zinc-100 rounded-3xl overflow-hidden border border-zinc-200 flex items-center justify-center overflow-hidden">
                     {siteConfig.logo ? <img src={siteConfig.logo} className="w-full h-full object-contain p-4" /> : <Settings className="text-zinc-300" />}
                  </div>
                  <input 
                    value={siteConfig.logo}
                    onChange={e => setSiteConfig({...siteConfig, logo: e.target.value})}
                    className="w-full bg-zinc-50 p-4 rounded-xl text-xs outline-none"
                    placeholder="Logo URL"
                  />
               </div>
               <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase text-zinc-400">{lang === 'ar' ? 'صورة الهيرو' : 'Hero Image URL'}</label>
                  <div className="aspect-square bg-zinc-100 rounded-3xl overflow-hidden border border-zinc-200">
                     {siteConfig.heroImage ? <img src={siteConfig.heroImage} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-zinc-300">Image</div>}
                  </div>
                  <input 
                    value={siteConfig.heroImage}
                    onChange={e => setSiteConfig({...siteConfig, heroImage: e.target.value})}
                    className="w-full bg-zinc-50 p-4 rounded-xl text-xs outline-none"
                    placeholder="Hero Image URL"
                  />
               </div>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-amber-600 rounded-2xl mx-auto flex items-center justify-center rotate-12 mb-4 shadow-xl">
                <Database className="text-white w-8 h-8" />
              </div>
              <h2 className="text-3xl font-black italic tracking-tighter uppercase">{lang === 'ar' ? 'ربط قاعدة البيانات' : 'Database Connection'}</h2>
              <p className="text-zinc-400 font-bold uppercase text-[9px] tracking-widest mt-1">
                {lang === 'ar' ? 'الخطوة 04 - إعدادات MySQL (اختياري)' : 'Step 04 - MySQL Settings (Optional)'}
              </p>
            </div>

            <p className="text-xs text-zinc-500 text-center max-w-md mx-auto mb-4 leading-relaxed">
              {lang === 'ar' 
                ? 'يمكنك ربط الموقع مباشرةً بقاعدة بيانات MySQL الخاصة باستضافتك (مثل cPanel أو GoDaddy)، أو تخطي الخطوة للاستمرار في وضع الحفظ المحلي.'
                : 'You can hook the site directly to your hosting MySQL database (e.g., cPanel or GoDaddy), or skip to continue using the local fallback cache system.'}
            </p>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-zinc-400 tracking-widest">{lang === 'ar' ? 'مضيف قاعدة البيانات' : 'Database Host'}</label>
                  <input 
                    placeholder="localhost"
                    value={dbForm.host}
                    onChange={e => setDbForm({ ...dbForm, host: e.target.value })}
                    className="w-full bg-zinc-50 p-4 rounded-xl outline-none font-bold text-zinc-800 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-zinc-400 tracking-widest">{lang === 'ar' ? 'اسم قاعدة البيانات' : 'Database Name'}</label>
                  <input 
                    placeholder="capital_db"
                    value={dbForm.database}
                    onChange={e => setDbForm({ ...dbForm, database: e.target.value })}
                    className="w-full bg-zinc-50 p-4 rounded-xl outline-none font-bold text-zinc-800 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-zinc-400 tracking-widest">{lang === 'ar' ? 'اسم المستخدم' : 'Database User'}</label>
                  <input 
                    placeholder="root"
                    value={dbForm.user}
                    onChange={e => setDbForm({ ...dbForm, user: e.target.value })}
                    className="w-full bg-zinc-50 p-4 rounded-xl outline-none font-bold text-zinc-800 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-zinc-400 tracking-widest">{lang === 'ar' ? 'كلمة المرور' : 'Database Password'}</label>
                  <input 
                    type="password"
                    placeholder="••••••••"
                    value={dbForm.password}
                    onChange={e => setDbForm({ ...dbForm, password: e.target.value })}
                    className="w-full bg-zinc-50 p-4 rounded-xl outline-none font-bold text-zinc-800 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-3">
                <button
                  type="button"
                  onClick={handleDbTestAndInit}
                  disabled={testingDb}
                  className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-wider transition-all duration-300 ${
                    testingDb 
                      ? 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
                      : dbStatus.connected
                        ? 'bg-green-600 text-white hover:bg-green-500'
                        : 'bg-amber-600 text-white hover:bg-amber-500 shadow-md'
                  }`}
                >
                  {testingDb 
                    ? (lang === 'ar' ? 'جاري الاتصال والتحقق من الجداول...' : 'Testing & initializing tables...')
                    : dbStatus.connected
                      ? (lang === 'ar' ? '✓ متصل بقاعدة البيانات بنجاح' : '✓ Database Connected Successfully')
                      : (lang === 'ar' ? 'اختبار الاتصال وتهيئة الجداول' : 'Test Connection & Initialize Tables')}
                </button>
                {dbStatus.checked && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-center text-xs font-bold leading-relaxed ${dbStatus.connected ? 'text-green-600' : 'text-red-500'}`}
                  >
                    {dbStatus.message}
                  </motion.p>
                )}
              </div>
            </div>
          </motion.div>
        );
      case 5:
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="w-32 h-32 bg-green-500 rounded-full mx-auto flex items-center justify-center mb-10 shadow-2xl relative">
              <CheckCircle2 className="text-white w-16 h-16" />
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 bg-green-500 rounded-full -z-10 opacity-20"
              />
            </div>
            <h2 className="text-5xl font-black italic tracking-tighter uppercase mb-6 leading-none">
              {lang === 'ar' ? 'جاهز للانطلاق!' : 'Ready to Launch!'}
            </h2>
            <p className="text-zinc-500 text-xl font-medium max-w-sm mx-auto leading-relaxed">
              {lang === 'ar' 
                ? 'لقد قمت بضبط جميع الإعدادات الأساسية لمصنعك بنجاح.' 
                : 'You have successfully configured all the essential settings for your factory.'}
            </p>
          </motion.div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
      <div className="absolute top-10 left-1/2 -translate-x-1/2 flex gap-3">
        {[...Array(totalSteps)].map((_, i) => (
          <div 
            key={i} 
            className={`h-1.5 rounded-full transition-all duration-500 ${step > i ? 'w-12 bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.5)]' : 'w-4 bg-zinc-800'}`} 
          />
        ))}
      </div>

      <motion.div 
        layout
        className="w-full max-w-2xl bg-white rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.5)] overflow-hidden"
      >
        <div className="p-8 md:p-16">
          <AnimatePresence mode="wait">
             {renderStep()}
          </AnimatePresence>

          <div className="mt-16 flex items-center justify-between gap-6">
            {step > 1 && step < totalSteps && (
              <button 
                onClick={prev}
                className="flex items-center gap-3 text-zinc-400 font-black uppercase text-xs tracking-widest hover:text-zinc-950 transition-colors"
              >
                <ArrowLeft size={16} /> {lang === 'ar' ? 'السابق' : 'Previous'}
              </button>
            )}
            
            <div className="flex-grow" />

            {step < totalSteps ? (
              <button 
                onClick={next}
                className="bg-zinc-950 hover:bg-orange-600 text-white px-10 py-6 rounded-3xl font-black uppercase italic tracking-tighter transition-all flex items-center gap-4 shadow-xl active:scale-95"
              >
                {lang === 'ar' ? 'المتابعة' : 'Continue'} <ArrowRight size={20} />
              </button>
            ) : (
              <button 
                onClick={handleComplete}
                className="w-full bg-orange-600 hover:bg-orange-500 text-white py-8 rounded-[2.5rem] font-black text-2xl italic uppercase tracking-tighter transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-4"
              >
                {lang === 'ar' ? 'حفظ وإنهاء' : 'Save & Finish'} <CheckCircle2 />
              </button>
            )}
          </div>
        </div>
      </motion.div>

      <div className="fixed bottom-10 text-white/20 font-black uppercase tracking-[1em] text-[8px] pointer-events-none">
        Capital Industrial Installation Wizard v1.0
      </div>
    </div>
  );
};
