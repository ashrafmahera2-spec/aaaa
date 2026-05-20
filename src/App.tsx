import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AnimatePresence } from "motion/react";

// Context & Provider
import { AppProvider, useApp } from "./context/AppContext";

// Components
import { Navbar } from "./components/common/Navbar";
import { Footer } from "./components/common/Footer";
import { GlobalLoader } from "./components/common/GlobalLoader";
import { FloatingContactButtons } from "./components/common/FloatingContactButtons";
import { ScrollToTop } from "./components/common/ScrollToTop";
import ErrorBoundary from "./components/common/ErrorBoundary";

// Lazy Loaded Pages
const Home = lazy(() => import("./pages/Home").then(m => ({ default: m.Home })));
const Products = lazy(() => import("./pages/Products").then(m => ({ default: m.Products })));
const Gallery = lazy(() => import("./pages/Gallery").then(m => ({ default: m.Gallery })));
const ArticlesPage = lazy(() => import("./pages/Articles").then(m => ({ default: m.Articles })));
const ArticleDetail = lazy(() => import("./pages/Articles").then(m => ({ default: m.ArticleDetail })));
const About = lazy(() => import("./pages/About").then(m => ({ default: m.About })));
const Contact = lazy(() => import("./pages/Contact").then(m => ({ default: m.Contact })));
const Login = lazy(() => import("./pages/Login").then(m => ({ default: m.Login })));
const Admin = lazy(() => import("./pages/Admin").then(m => ({ default: m.Admin })));
const Setup = lazy(() => import("./pages/Setup").then(m => ({ default: m.Setup })));

const AppContent = () => {
  const { loading } = useApp();
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <AnimatePresence>
        {loading && <GlobalLoader />}
      </AnimatePresence>
      
      {!["/admin", "/login", "/setup"].includes(location.pathname) && <FloatingContactButtons />}
      
      <Navbar />
      
      <main className="flex-grow">
        <ErrorBoundary>
          <Suspense fallback={<GlobalLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/articles" element={<ArticlesPage />} />
              <Route path="/articles/:id" element={<ArticleDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/setup" element={<Setup />} />
              <Route path="*" element={
                <div className="pt-48 pb-32 text-center">
                  <h1 className="text-9xl font-black italic tracking-tighter text-zinc-200">404</h1>
                  <p className="text-2xl font-black uppercase text-zinc-950 mt-8 tracking-widest italic">Page Not Found</p>
                </div>
              } />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
