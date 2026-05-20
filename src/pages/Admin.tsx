import React, { useState, useEffect, useMemo } from "react";
import { 
  Plus, 
  Trash2, 
  Edit, 
  Save, 
  Settings, 
  LayoutDashboard, 
  FileText, 
  Image as ImageIcon, 
  Star, 
  LogOut, 
  Package, 
  Menu, 
  X,
  MessageSquare,
  ArrowRight,
  Database
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { TRANSLATIONS } from "../constants";
import { API } from "../services/api";
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

const QUILL_MODULES = {
  toolbar: [
    [{ 'header': [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    [{ 'list': 'ordered' }, { 'list': 'bullet' }],
    [{ 'direction': 'rtl' }],
    ['link', 'image'],
    ['clean']
  ],
};

const QUILL_FORMATS = [
  'header',
  'bold', 'italic', 'underline', 'strike', 'blockquote',
  'list',
  'direction',
  'link', 'image'
];
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

// Shared Input Component
const ImageUploadField = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => {
  const { toast } = useApp();
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const res = await API.uploadImage(file);
        if (res.url) {
          onChange(res.url);
          toast("تم رفع الصورة بنجاح");
        }
      } catch (err) {
        toast("فشل في رفع الصورة");
      }
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">{label}</label>
      <div className="flex gap-4">
        <input 
          value={value} 
          onChange={e => onChange(e.target.value)}
          className="flex-grow bg-zinc-50 p-4 rounded-2xl outline-none border-0 focus:ring-2 focus:ring-orange-600" 
          placeholder="https://..." 
        />
        <label className="bg-zinc-100 hover:bg-zinc-200 p-4 rounded-2xl cursor-pointer transition-all">
          <ImageIcon className="w-6 h-6 text-zinc-500" />
          <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
        </label>
      </div>
      {value && (
        <div className="mt-2 w-24 h-24 rounded-xl overflow-hidden border border-zinc-100">
          <img src={value || undefined} className="w-full h-full object-cover" alt="Preview" />
        </div>
      )}
    </div>
  );
};

export const Admin = () => {
  const { 
    lang, products, setProducts, articles, setArticles, gallery, setGallery, 
    reviews, setReviews, inquiries, setInquiries, siteConfig, setSiteConfig, 
    isLoggedIn, setIsLoggedIn, logout, toast 
  } = useApp();
  
  const navigate = useNavigate();
  const [tab, setTab] = useState("stats");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Forms
  const [prodForm, setProdForm] = useState<any>({ name: { ar: "", en: "" }, description: { ar: "", en: "" }, category: "Citrus", images: [""] });
  const [artForm, setArtForm] = useState<any>({ title: { ar: "", en: "" }, content: { ar: "", en: "" }, image: "" });
  const [artEditMode, setArtEditMode] = useState<{ar: 'rich' | 'html', en: 'rich' | 'html'}>({ar: 'rich', en: 'rich'});
  const [revForm, setRevForm] = useState<any>({ author: "", comment: { ar: "", en: "" }, rating: 5, avatar: "" });
  const [galForm, setGalForm] = useState<any>({ url: "", category: "factory", title: { ar: "", en: "" } });

  useEffect(() => {
    if (!isLoggedIn) navigate("/login");
  }, [isLoggedIn, navigate]);

  const [dbStatus, setDbStatus] = useState({ connected: false, type: "Loading...", config: null as any });
  const [dbForm, setDbForm] = useState({ host: '', user: '', password: '', database: '' });
  const [showDbConfig, setShowDbConfig] = useState(false);

  const handleDbConfigSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await API.updateDbConfig(dbForm);
      if (res && res.success) {
        toast(lang === 'ar' ? 'تم تحديث الإعدادات والاتصال' : 'Settings updated and connected');
        setShowDbConfig(false);
        window.location.reload();
      } else {
        toast(lang === 'ar' ? 'فشل الاتصال' : 'Connection failed');
      }
    } catch (err) {
      toast('Error');
    }
  };

  const handleDbInit = async () => {
    if (!confirm(lang === 'ar' ? 'هل أنت متأكد من إعادة تهيئة قاعدة البيانات؟ سيتم إنشاء الجداول إذا كانت مفقودة.' : 'Are you sure you want to re-initialize the database? Tables will be created if missing.')) return;
    try {
      const res = await API.initDatabase();
      if (res && res.success) {
        toast(lang === 'ar' ? 'تمت العملية بنجاح' : 'Success');
        window.location.reload();
      } else {
        toast(lang === 'ar' ? 'فشلت العملية' : 'Failed');
      }
    } catch (err) {
      toast('Error');
    }
  };

  useEffect(() => {
    const checkDb = async () => {
      const data = await API.getDbStatus();
      if (data) {
        setDbStatus(data);
        if (data.config) {
          setDbForm(prev => ({
            ...prev,
            host: data.config.host || '',
            user: data.config.user || '',
            database: data.config.database || ''
          }));
        }
      }
      else setDbStatus({ connected: false, type: "Offline", config: null });
    };
    checkDb();
  }, []);

  if (!isLoggedIn) return null;

  const t = TRANSLATIONS[lang];

  const [editingId, setEditingId] = useState<string | null>(null);

  // Actions
  const saveProduct = async () => {
    let next;
    if (editingId && tab === "products") {
      next = products.map(p => p.id === editingId ? { ...prodForm, id: editingId } : p);
    } else {
      next = [{ ...prodForm, id: Date.now().toString() }, ...products];
    }
    setProducts(next);
    await API.saveProducts(next);
    toast(lang === "ar" ? "تم الحفظ بنجاح" : "Saved successfully");
    setProdForm({ name: { ar: "", en: "" }, description: { ar: "", en: "" }, category: "Citrus", images: [""] });
    setEditingId(null);
  };

  const saveArticle = async () => {
    let next;
    if (editingId && tab === "articles") {
      next = articles.map(a => a.id === editingId ? { ...artForm, id: editingId } : a);
    } else {
      next = [{ ...artForm, id: Date.now().toString(), date: new Date().toISOString() }, ...articles];
    }
    setArticles(next);
    await API.saveArticles(next);
    toast(lang === "ar" ? "تم الحفظ بنجاح" : "Saved successfully");
    setArtForm({ title: { ar: "", en: "" }, content: { ar: "", en: "" }, image: "" });
    setEditingId(null);
  };

  const stats = [
    { label: t.products, value: products.length, icon: <Package />, color: "bg-blue-500" },
    { label: t.articles, value: articles.length, icon: <FileText />, color: "bg-purple-500" },
    { label: "Gallery", value: gallery.length, icon: <ImageIcon />, color: "bg-orange-500" },
    { label: "Messages", value: inquiries.length, icon: <MessageSquare />, color: "bg-green-500" }
  ];

  const chartData = useMemo(() => {
    const months = lang === 'ar' 
      ? ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
      : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    const counts = new Array(12).fill(0);
    inquiries.forEach(inq => {
      const date = new Date(inq.date);
      if(!isNaN(date.getTime())) {
        counts[date.getMonth()]++;
      }
    });

    return months.map((m, i) => ({ name: m, val: counts[i] }));
  }, [inquiries, lang]);

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col lg:flex-row font-sans">
      {/* Mobile Sidebar Trigger */}
      <div className="lg:hidden bg-zinc-950 text-white p-4 flex items-center justify-between sticky top-0 z-[100] border-b border-white/5">
        <div className="flex items-center gap-3">
          {siteConfig.logo ? (
             <img src={siteConfig.logo} className="h-8 w-auto object-contain" alt="" />
          ) : (
             <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center font-black rotate-12">C</div>
          )}
          <span className="font-black tracking-tighter uppercase italic">CMS Control</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-3 bg-white/10 rounded-xl active:scale-95 transition-all">
          {sidebarOpen ? <X size={24} className="text-orange-600" /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 ${lang === 'ar' ? 'right-0' : 'left-0'} lg:static z-[110] w-72 bg-zinc-950 text-white flex flex-col lg:sticky lg:top-0 lg:h-screen transition-transform duration-500 shadow-2xl lg:translate-x-0 ${
        sidebarOpen 
          ? 'translate-x-0' 
          : (lang === 'ar' ? 'translate-x-full' : '-translate-x-full')
      }`}>
        <div className="p-8 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center font-black rotate-12 shadow-lg">C</div>
            <div className="text-right">
              <h2 className="text-lg font-black tracking-tighter uppercase italic leading-none">Capital</h2>
              <p className="text-[7px] font-bold text-zinc-500 uppercase tracking-widest mt-1">Admin Panel</p>
            </div>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)} 
            className="lg:hidden w-10 h-10 flex items-center justify-center bg-white/5 rounded-xl hover:bg-orange-600 transition-colors border border-white/5"
          >
             <X size={20} />
          </button>
        </div>
        <nav className="p-4 flex-grow space-y-2 overflow-y-auto custom-scrollbar">
          {[
            { id: "stats", l: t.admin.stats, i: <LayoutDashboard size={18} /> },
            { id: "products", l: t.admin.productsMan, i: <Package size={18} /> },
            { id: "articles", l: t.admin.articlesMan, i: <FileText size={18} /> },
            { id: "gallery", l: "Media Gallery", i: <ImageIcon size={18} /> },
            { id: "messages", l: "Customer Messages", i: <MessageSquare size={18} /> },
            { id: "settings", l: t.admin.settings, i: <Settings size={18} /> },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => { setTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-black text-xs uppercase tracking-widest ${
                tab === item.id 
                  ? 'bg-orange-600 text-white shadow-xl shadow-orange-600/20' 
                  : 'text-zinc-500 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className={lang === 'ar' ? 'order-2' : ''}>{item.i}</span> 
              <span className={`flex-grow ${lang === 'ar' ? 'order-1 text-right' : 'text-left'}`}>{item.l}</span>
            </button>
          ))}
        </nav>
        <div className="p-6">
           <button 
             onClick={logout}
             className="w-full bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white p-5 rounded-2xl flex items-center justify-center gap-3 transition-all font-black uppercase text-xs tracking-widest border border-red-500/20"
           >
             <LogOut size={20} /> {t.logout}
           </button>
        </div>
      </aside>

      {/* Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[105] lg:hidden"
          />
        )}
      </AnimatePresence>

      <main className="flex-grow p-6 md:p-16 overflow-y-auto bg-zinc-50/50">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
          <div className="text-right">
             <h1 className="text-5xl font-black text-zinc-950 italic tracking-tighter uppercase mb-2">{t.admin.dashboard}</h1>
             <div className="flex items-center justify-end gap-3">
                <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-[0.4em]">Control Your Export Empire</p>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${dbStatus.connected ? 'border-green-500/20 bg-green-50 text-green-600' : 'border-orange-500/20 bg-orange-50 text-orange-600'}`}>
                  <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${dbStatus.connected ? 'bg-green-500' : 'bg-orange-500'}`} />
                  <span className="text-[8px] font-black uppercase tracking-widest">{dbStatus.type}</span>
                </div>
                {!dbStatus.connected && (
                  <button 
                    onClick={() => setShowDbConfig(!showDbConfig)}
                    className="p-1 px-3 text-[8px] font-black uppercase tracking-widest bg-orange-600 text-white rounded hover:bg-orange-700 transition-colors"
                  >
                    {lang === 'ar' ? 'إعدادات قاعدة البيانات' : 'DB SETTINGS'}
                  </button>
                )}
                {dbStatus.connected && (
                  <button 
                    onClick={() => setShowDbConfig(!showDbConfig)}
                    className="p-1 px-3 text-[8px] font-black uppercase tracking-widest bg-zinc-600 text-white rounded hover:bg-zinc-700 transition-colors"
                  >
                    {lang === 'ar' ? 'تعديل الاتصال' : 'EDIT DB'}
                  </button>
                )}
             </div>
          </div>

          {showDbConfig && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 bg-orange-50 border border-orange-200 p-6 rounded-2xl"
            >
              <h3 className="text-sm font-black mb-4 flex items-center gap-2">
                <Database className="w-4 h-4" />
                {lang === 'ar' ? 'إعدادات الاتصال بـ MySQL' : 'MySQL Connection Settings'}
              </h3>
              <form onSubmit={handleDbConfigSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-orange-800 mb-1">{lang === 'ar' ? 'Host (سيرفر)' : 'Database Host'}</label>
                  <input 
                    type="text" 
                    value={dbForm.host}
                    onChange={e => setDbForm({...dbForm, host: e.target.value})}
                    placeholder="localhost or IP"
                    className="w-full bg-white border border-orange-200 p-3 rounded-xl text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-orange-800 mb-1">{lang === 'ar' ? 'اسم قاعدة البيانات' : 'Database Name'}</label>
                  <input 
                    type="text" 
                    value={dbForm.database}
                    onChange={e => setDbForm({...dbForm, database: e.target.value})}
                    className="w-full bg-white border border-orange-200 p-3 rounded-xl text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-orange-800 mb-1">{lang === 'ar' ? 'اسم المستخدم' : 'Database User'}</label>
                  <input 
                    type="text" 
                    value={dbForm.user}
                    onChange={e => setDbForm({...dbForm, user: e.target.value})}
                    className="w-full bg-white border border-orange-200 p-3 rounded-xl text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-orange-800 mb-1">{lang === 'ar' ? 'كلمة المرور' : 'Database Password'}</label>
                  <input 
                    type="password" 
                    value={dbForm.password}
                    onChange={e => setDbForm({...dbForm, password: e.target.value})}
                    className="w-full bg-white border border-orange-200 p-3 rounded-xl text-xs"
                  />
                </div>
                <div className="md:col-span-2 flex gap-3 mt-2">
                  <button type="submit" className="flex-1 bg-zinc-950 text-white p-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-zinc-800">
                    {lang === 'ar' ? 'حفظ واختبار الاتصال' : 'SAVE & TEST CONNECTION'}
                  </button>
                  <button type="button" onClick={handleDbInit} className="bg-white border border-zinc-200 p-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-zinc-50">
                    {lang === 'ar' ? 'تهيئة الجداول' : 'INIT TABLES'}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          <Link to="/" className="bg-white border border-zinc-200 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-zinc-950 hover:text-white transition-all shadow-sm">
            View Live Site
          </Link>
        </header>

        {tab === "stats" && (
           <div className="space-y-12 animate-fade-up">
              <div className="grid md:grid-cols-4 gap-8">
                {stats.map((s, i) => (
                  <div key={i} className="bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-sm hover:shadow-xl transition-all">
                    <div className={`w-14 h-14 ${s.color} text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg`}>
                      {s.icon}
                    </div>
                    <p className="text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-2">{s.label}</p>
                    <h3 className="text-4xl font-black text-zinc-950 tracking-tighter italic">{s.value}</h3>
                  </div>
                ))}
              </div>
              <div className="bg-white p-12 rounded-[4rem] border border-zinc-100 shadow-sm h-[500px]">
                 <h3 className="text-2xl font-black mb-10 text-right uppercase italic tracking-tighter">Inquiry Trends</h3>
                 <ResponsiveContainer width="100%" height="85%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ea580c" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#ea580c" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#a1a1aa', fontSize: 12, fontWeight: 900}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#a1a1aa', fontSize: 12, fontWeight: 900}} />
                      <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)'}} />
                      <Area type="monotone" dataKey="val" stroke="#ea580c" strokeWidth={4} fillOpacity={1} fill="url(#colorVal)" />
                    </AreaChart>
                 </ResponsiveContainer>
              </div>
           </div>
        )}

        {tab === "products" && (
           <div className="space-y-12 animate-fade-up">
              <div className="bg-white p-12 rounded-[4rem] border border-zinc-100 shadow-sm text-right">
                 <h3 className="text-3xl font-black mb-10 uppercase italic tracking-tighter">إضافة منتج جديد</h3>
                 <div className="grid md:grid-cols-2 gap-10 mb-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-zinc-400">الاسم (عربي)</label>
                      <input 
                        value={prodForm.name.ar} 
                        onChange={e => setProdForm({...prodForm, name: {...prodForm.name, ar: e.target.value}})}
                        className="w-full bg-zinc-50 p-5 rounded-3xl outline-none" 
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-zinc-400">Name (English)</label>
                      <input 
                        value={prodForm.name.en} 
                        onChange={e => setProdForm({...prodForm, name: {...prodForm.name, en: e.target.value}})}
                        className="w-full bg-zinc-50 p-5 rounded-3xl outline-none" 
                      />
                    </div>
                 </div>
                 <ImageUploadField 
                   label="رابط صورة المنتج" 
                   value={prodForm.images?.[0] || ""} 
                   onChange={v => setProdForm({...prodForm, images: [v]})} 
                 />
                 <div className="grid md:grid-cols-2 gap-10 mt-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-zinc-400 uppercase italic">الوصف (عربي)</label>
                      <textarea 
                        value={prodForm.description.ar} 
                        onChange={e => setProdForm({...prodForm, description: {...prodForm.description, ar: e.target.value}})}
                        className="w-full bg-zinc-50 p-5 rounded-3xl outline-none h-40" 
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-zinc-400">Description (English)</label>
                      <textarea 
                        value={prodForm.description.en} 
                        onChange={e => setProdForm({...prodForm, description: {...prodForm.description, en: e.target.value}})}
                        className="w-full bg-zinc-50 p-5 rounded-3xl outline-none h-40" 
                      />
                    </div>
                 </div>
                  <div className="flex gap-6 mt-10">
                    <button onClick={saveProduct} className="flex-grow bg-orange-600 text-white px-16 py-6 rounded-3xl font-black uppercase italic tracking-tighter hover:bg-orange-500 transition-all">
                       {editingId && tab === 'products' ? 'تحديث المنتج' : 'نشر المنتج الآن'}
                    </button>
                    {editingId && tab === 'products' && (
                      <button 
                        onClick={() => {
                          setEditingId(null);
                          setProdForm({ name: { ar: "", en: "" }, description: { ar: "", en: "" }, category: "Citrus", images: [""] });
                        }}
                        className="bg-zinc-100 text-zinc-500 px-10 py-6 rounded-3xl font-black uppercase tracking-widest hover:bg-zinc-200 transition-all"
                      >
                         إلغاء التعديل
                      </button>
                    )}
                  </div>
              </div>
              
              <div className="space-y-6">
                 {products.map((p, idx) => (
                    <div key={p.id} className="bg-white p-8 rounded-[3rem] border border-zinc-100 flex items-center justify-between group hover:shadow-xl transition-all">
                       <div className="flex items-center gap-8">
                          <img src={p.images[0] || undefined} className="w-24 h-24 rounded-2xl object-cover" alt="" />
                          <div className="text-right">
                             <h4 className="text-xl font-black italic">{p.name[lang]}</h4>
                             <span className="text-[10px] font-black uppercase text-zinc-400">{p.category}</span>
                          </div>
                       </div>
                       <div className="flex gap-4">
                        <button 
                          onClick={() => {
                            setProdForm(p);
                            setEditingId(p.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="p-5 bg-orange-50 text-orange-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-all hover:bg-orange-600 hover:text-white"
                        >
                           <Edit size={20} />
                        </button>
                        <button 
                          onClick={async () => {
                            if(confirm("حذف المنتج؟")) {
                              const next = products.filter((_, index) => index !== idx);
                              setProducts(next);
                              await API.saveProducts(next);
                              toast(lang === "ar" ? "تم الحذف" : "Deleted");
                            }
                          }}
                          className="p-5 bg-red-50 text-red-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                        >
                           <Trash2 />
                        </button>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        )}

        {tab === "messages" && (
           <div className="space-y-10 animate-fade-up">
              <div className="flex justify-between items-center mb-8">
                 <button 
                  onClick={async () => {
                    if(confirm(lang === 'ar' ? 'هل أنت متأكد من حذف جميع الرسائل؟' : 'Are you sure you want to clear all messages?')) {
                      await API.clearInquiries();
                      setInquiries([]);
                      toast(lang === 'ar' ? 'تم مسح جميع الرسائل' : 'All messages cleared');
                    }
                  }}
                  className="bg-red-500/10 text-red-500 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
                 >
                   {lang === 'ar' ? 'مسح جميع الرسائل' : 'Clear All Messages'}
                 </button>
                 <h3 className="text-3xl font-black italic tracking-tighter uppercase">Customer Inquiries</h3>
              </div>
              {inquiries.length === 0 ? (
                <div className="bg-white p-20 rounded-[4rem] text-center border border-zinc-100">
                    <MessageSquare size={80} className="mx-auto text-zinc-100 mb-8" />
                    <p className="text-zinc-400 font-bold uppercase tracking-widest">لا توجد رسائل جديدة حالياً</p>
                </div>
              ) : (
                inquiries.map((i, idx) => (
                  <div key={i.id || idx} className="bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-sm hover:shadow-xl transition-all text-right font-sans group">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b border-zinc-50 pb-8">
                       <div className="space-y-1">
                          <h3 className="text-2xl font-black text-zinc-950 tracking-tighter">{i.name}</h3>
                          <div className="flex gap-4 items-center justify-end text-zinc-400 font-bold text-sm">
                             <span>{i.email}</span>
                          </div>
                       </div>
                       <div className="flex items-center gap-4">
                         <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 bg-zinc-50 px-4 py-2 rounded-xl">
                            {new Date(i.date).toLocaleDateString("ar-EG")}
                         </span>
                         <button 
                           onClick={async () => {
                             if(confirm("حذف الرسالة؟")) {
                               const next = inquiries.filter((_:any, index:number) => index !== idx);
                               setInquiries(next);
                               await API.saveInquiries(next);
                               toast(lang === "ar" ? "تم الحذف" : "Deleted");
                             }
                           }}
                           className="p-3 bg-red-50 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all"
                         ><Trash2 size={16} /></button>
                       </div>
                    </div>
                    <div className="bg-zinc-50 p-8 rounded-3xl text-lg text-zinc-600 font-medium leading-relaxed whitespace-pre-line">
                       {i.msg}
                    </div>
                  </div>
                ))
              )}
           </div>
        )}

        {tab === "articles" && (
           <div className="space-y-12 animate-fade-up">
              <div className="bg-white p-12 rounded-[4rem] border border-zinc-100 shadow-sm text-right">
                 <h3 className="text-3xl font-black mb-10 uppercase italic tracking-tighter">إضافة مقال جديد</h3>
                 <div className="grid md:grid-cols-2 gap-10 mb-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-zinc-400">العنوان (عربي)</label>
                      <input 
                        value={artForm.title.ar} 
                        onChange={e => setArtForm({...artForm, title: {...artForm.title, ar: e.target.value}})}
                        className="w-full bg-zinc-50 p-5 rounded-3xl outline-none" 
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-zinc-400">Title (English)</label>
                      <input 
                        value={artForm.title.en} 
                        onChange={e => setArtForm({...artForm, title: {...artForm.title, en: e.target.value}})}
                        className="w-full bg-zinc-50 p-5 rounded-3xl outline-none" 
                      />
                    </div>
                 </div>
                 <ImageUploadField 
                   label="رابط صورة المقال" 
                   value={artForm.image} 
                   onChange={v => setArtForm({...artForm, image: v})} 
                 />
                 <div className="grid md:grid-cols-2 gap-10 mt-10">
                    <div className="space-y-4">
                       <div className="flex justify-between items-center">
                          <label className="text-[10px] font-black uppercase text-zinc-400 uppercase italic">المحتوى العربي</label>
                          <div className="flex bg-zinc-100 p-1 rounded-lg">
                             <button 
                               onClick={() => setArtEditMode({...artEditMode, ar: 'rich'})}
                               className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${artEditMode.ar === 'rich' ? 'bg-white shadow-sm text-orange-600' : 'text-zinc-500 hover:text-zinc-700'}`}
                             >Visual</button>
                             <button 
                               onClick={() => setArtEditMode({...artEditMode, ar: 'html'})}
                               className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${artEditMode.ar === 'html' ? 'bg-zinc-800 shadow-sm text-white' : 'text-zinc-500 hover:text-zinc-700'}`}
                             >HTML</button>
                          </div>
                       </div>
                       <div className="bg-white rounded-3xl overflow-hidden border border-zinc-100 shadow-sm">
                         {artEditMode.ar === 'rich' ? (
                           <ReactQuill 
                             theme="snow"
                             value={artForm.content.ar}
                             onChange={v => setArtForm({...artForm, content: {...artForm.content, ar: v}})}
                             modules={QUILL_MODULES}
                             formats={QUILL_FORMATS}
                             placeholder="اكتب محتوى المقال هنا..."
                           />
                         ) : (
                           <textarea
                             value={artForm.content.ar}
                             onChange={e => setArtForm({...artForm, content: {...artForm.content, ar: e.target.value}})}
                             className="w-full h-[400px] p-6 font-mono text-sm outline-none bg-zinc-950 text-zinc-200"
                             placeholder="Write raw HTML here..."
                           />
                         )}
                       </div>
                    </div>
                    <div className="space-y-4">
                       <div className="flex justify-between items-center">
                          <label className="text-[10px] font-black uppercase text-zinc-400">English Content</label>
                          <div className="flex bg-zinc-100 p-1 rounded-lg">
                             <button 
                               onClick={() => setArtEditMode({...artEditMode, en: 'rich'})}
                               className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${artEditMode.en === 'rich' ? 'bg-white shadow-sm text-orange-600' : 'text-zinc-500 hover:text-zinc-700'}`}
                             >Visual</button>
                             <button 
                               onClick={() => setArtEditMode({...artEditMode, en: 'html'})}
                               className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${artEditMode.en === 'html' ? 'bg-zinc-800 shadow-sm text-white' : 'text-zinc-500 hover:text-zinc-700'}`}
                             >HTML</button>
                          </div>
                       </div>
                       <div className="bg-white rounded-3xl overflow-hidden border border-zinc-100 shadow-sm">
                         {artEditMode.en === 'rich' ? (
                           <ReactQuill 
                             theme="snow"
                             value={artForm.content.en}
                             onChange={v => setArtForm({...artForm, content: {...artForm.content, en: v}})}
                             modules={QUILL_MODULES}
                             formats={QUILL_FORMATS}
                             placeholder="Write article content here..."
                           />
                         ) : (
                           <textarea
                             value={artForm.content.en}
                             onChange={e => setArtForm({...artForm, content: {...artForm.content, en: e.target.value}})}
                             className="w-full h-[400px] p-6 font-mono text-sm outline-none bg-zinc-950 text-zinc-200"
                             placeholder="Write raw HTML here..."
                           />
                         )}
                       </div>
                    </div>
                 </div>

                  <div className="flex gap-6 mt-10">
                    <button onClick={saveArticle} className="flex-grow bg-orange-600 text-white px-16 py-6 rounded-3xl font-black uppercase italic tracking-tighter hover:bg-orange-500 transition-all">
                       {editingId && tab === 'articles' ? 'تحديث المقال' : 'نشر المقال الآن'}
                    </button>
                    {editingId && tab === 'articles' && (
                      <button 
                        onClick={() => {
                          setEditingId(null);
                          setArtForm({ title: { ar: "", en: "" }, content: { ar: "", en: "" }, image: "" });
                        }}
                        className="bg-zinc-100 text-zinc-500 px-10 py-6 rounded-3xl font-black uppercase tracking-widest hover:bg-zinc-200 transition-all"
                      >
                         إلغاء التعديل
                      </button>
                    )}
                  </div>
              </div>
              
              <div className="space-y-6">
                 {articles.map((a, idx) => (
                    <div key={a.id} className="bg-white p-8 rounded-[3rem] border border-zinc-100 flex items-center justify-between group hover:shadow-xl transition-all">
                       <div className="flex items-center gap-8">
                          <img src={a.image || undefined} className="w-24 h-24 rounded-2xl object-cover" alt="" />
                          <div className="text-right">
                             <h4 className="text-xl font-black italic">{a.title[lang]}</h4>
                             <span className="text-[10px] font-black uppercase text-zinc-400">{a.date}</span>
                          </div>
                       </div>
                       <div className="flex gap-4">
                        <button 
                          onClick={() => {
                            setArtForm(a);
                            setEditingId(a.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="p-5 bg-orange-50 text-orange-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-all hover:bg-orange-600 hover:text-white"
                        >
                           <Edit size={20} />
                        </button>
                        <button 
                          onClick={async () => {
                            if(confirm("حذف المقال؟")) {
                              const next = articles.filter((_, index) => index !== idx);
                              setArticles(next);
                              await API.saveArticles(next);
                              toast(lang === "ar" ? "تم الحذف" : "Deleted");
                            }
                          }}
                          className="p-5 bg-red-50 text-red-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                        >
                           <Trash2 />
                        </button>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        )}

        {tab === "gallery" && (
           <div className="space-y-12 animate-fade-up">
              <div className="bg-white p-12 rounded-[4rem] border border-zinc-100 shadow-sm text-right">
                 <h3 className="text-3xl font-black mb-10 uppercase italic tracking-tighter">إضافة صورة للمعرض</h3>
                 <div className="grid md:grid-cols-2 gap-10 mb-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-zinc-400">العنوان (عربي)</label>
                      <input 
                        value={galForm.title.ar} 
                        onChange={e => setGalForm({...galForm, title: {...galForm.title, ar: e.target.value}})}
                        className="w-full bg-zinc-50 p-5 rounded-3xl outline-none" 
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase text-zinc-400">Category</label>
                      <select 
                        value={galForm.category} 
                        onChange={e => setGalForm({...galForm, category: e.target.value})}
                        className="w-full bg-zinc-50 p-5 rounded-3xl outline-none"
                      >
                         <option value="factory">Factory</option>
                         <option value="process">Production</option>
                         <option value="products">Shipments</option>
                      </select>
                    </div>
                 </div>
                 <ImageUploadField 
                   label="رابط الصورة" 
                   value={galForm.url} 
                   onChange={v => setGalForm({...galForm, url: v})} 
                 />
                 <button 
                   onClick={async () => {
                     const next = [{ ...galForm, id: Date.now().toString() }, ...gallery];
                     setGallery(next);
                     await API.saveGallery(next);
                     toast("تمت الإضافة");
                     setGalForm({ url: "", category: "factory", title: { ar: "", en: "" } });
                   }} 
                   className="mt-10 bg-orange-600 text-white px-16 py-6 rounded-3xl font-black uppercase italic tracking-tighter hover:bg-orange-500 transition-all"
                 >
                    إضافة للصالة
                 </button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 {gallery.map((g, idx) => (
                    <div key={g.id} className="relative aspect-square rounded-[2rem] overflow-hidden group shadow-sm">
                       <img src={g.url || undefined} className="w-full h-full object-cover" alt="" />
                       <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-4">
                          <button 
                            onClick={async () => {
                              if(confirm("حذف الصورة؟")) {
                                const next = gallery.filter((_, index) => index !== idx);
                                setGallery(next);
                                await API.saveGallery(next);
                                toast("تم الحذف");
                              }
                            }}
                            className="bg-red-500 text-white p-4 rounded-xl"
                          >
                             <Trash2 size={20} />
                          </button>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        )}
        {tab === "settings" && (
           <div className="bg-white p-6 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-zinc-100 shadow-sm max-w-4xl space-y-10 animate-fade-up text-right">
              <div className="flex items-center justify-between gap-6 mb-8 border-b border-zinc-50 pb-8">
                 <Link to="/setup" className="bg-zinc-50 hover:bg-zinc-100 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest text-zinc-500 transition-all flex items-center gap-3">
                    Launch Setup Wizard <ArrowRight size={14} />
                 </Link>
                 <h3 className="text-xl font-black italic tracking-tighter uppercase border-r-4 border-orange-600 pr-4">Identity & Contact</h3>
              </div>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-10">
                  <ImageUploadField 
                    label="رابط اللوجو (URL)" 
                    value={siteConfig.logo} 
                    onChange={v => setSiteConfig({...siteConfig, logo: v})} 
                  />
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">واتساب (للرابط)</label>
                    <input 
                      value={siteConfig.whatsapp} 
                      onChange={e => setSiteConfig({...siteConfig, whatsapp: e.target.value})}
                      className="w-full bg-zinc-50 p-5 rounded-2xl border-0 focus:ring-2 focus:ring-orange-600 outline-none" 
                      placeholder="2010..."
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">البريد الإلكتروني</label>
                    <input 
                      value={siteConfig.email || ""} 
                      onChange={e => setSiteConfig({...siteConfig, email: e.target.value})}
                      className="w-full bg-zinc-50 p-5 rounded-2xl border-0 focus:ring-2 focus:ring-orange-600 outline-none" 
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">رقم الهاتف (للاتصال)</label>
                    <input 
                      value={siteConfig.phone} 
                      onChange={e => setSiteConfig({...siteConfig, phone: e.target.value})}
                      className="w-full bg-zinc-50 p-5 rounded-2xl border-0 focus:ring-2 focus:ring-orange-600 outline-none" 
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">رابط انستجرام</label>
                    <input 
                      value={siteConfig.instagram || ""} 
                      onChange={e => setSiteConfig({...siteConfig, instagram: e.target.value})}
                      className="w-full bg-zinc-50 p-5 rounded-2xl border-0 focus:ring-2 focus:ring-orange-600 outline-none" 
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-black italic tracking-tighter uppercase border-r-4 border-orange-600 pr-4">Hero Section</h3>
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">عنوان الهيرو (عربي)</label>
                    <input 
                      value={siteConfig.heroTitle.ar} 
                      onChange={e => setSiteConfig({...siteConfig, heroTitle: {...siteConfig.heroTitle, ar: e.target.value}})}
                      className="w-full bg-zinc-50 p-5 rounded-2xl border-0 focus:ring-2 focus:ring-orange-600 outline-none" 
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Hero Title (English)</label>
                    <input 
                      value={siteConfig.heroTitle.en} 
                      onChange={e => setSiteConfig({...siteConfig, heroTitle: {...siteConfig.heroTitle, en: e.target.value}})}
                      className="w-full bg-zinc-50 p-5 rounded-2xl border-0 focus:ring-2 focus:ring-orange-600 outline-none" 
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">وصف الهيرو (عربي)</label>
                    <textarea 
                      value={siteConfig.heroSub.ar} 
                      onChange={e => setSiteConfig({...siteConfig, heroSub: {...siteConfig.heroSub, ar: e.target.value}})}
                      className="w-full bg-zinc-50 p-5 rounded-2xl border-0 focus:ring-2 focus:ring-orange-600 outline-none h-24" 
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Hero Subtitle (English)</label>
                    <textarea 
                      value={siteConfig.heroSub.en} 
                      onChange={e => setSiteConfig({...siteConfig, heroSub: {...siteConfig.heroSub, en: e.target.value}})}
                      className="w-full bg-zinc-50 p-5 rounded-2xl border-0 focus:ring-2 focus:ring-orange-600 outline-none h-24" 
                    />
                  </div>
                </div>
                <ImageUploadField 
                  label="صورة الهيرو (Hero Image)" 
                  value={siteConfig.heroImage} 
                  onChange={v => setSiteConfig({...siteConfig, heroImage: v})} 
                />
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-black italic tracking-tighter uppercase border-r-4 border-orange-600 pr-4">Localization</h3>
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">العنوان (عربي)</label>
                    <input 
                      value={siteConfig.address.ar} 
                      onChange={e => setSiteConfig({...siteConfig, address: {...siteConfig.address, ar: e.target.value}})}
                      className="w-full bg-zinc-50 p-5 rounded-2xl border-0 focus:ring-2 focus:ring-orange-600 outline-none" 
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">العنوان (إنجليزي)</label>
                    <input 
                      value={siteConfig.address.en} 
                      onChange={e => setSiteConfig({...siteConfig, address: {...siteConfig.address, en: e.target.value}})}
                      className="w-full bg-zinc-50 p-5 rounded-2xl border-0 focus:ring-2 focus:ring-orange-600 outline-none" 
                    />
                  </div>
                </div>
              </div>

              <button 
                 onClick={async () => {
                   await API.saveSettings(siteConfig);
                   toast(lang === "ar" ? "تم حفظ الإعدادات بنجاح" : "Settings updated successfully");
                 }} 
                 className="w-full bg-orange-600 hover:bg-orange-500 text-white py-8 rounded-[2.5rem] font-black text-xl italic uppercase tracking-tighter transition-all active:scale-95 shadow-2xl"
              >
                تحديث بيانات المصنع الآن
              </button>
           </div>
        )}
      </main>
    </div>
  );
};
