import express from "express";
import path from "path";
import fs from "fs/promises";
import { createServer as createViteServer } from "vite";
import multer from "multer";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const FALLBACK_FILE_PATH = path.join(process.cwd(), "public", "uploads", "fallback_db.json");

const defaultFallbackState = {
  products: [
    {
      id: "1",
      name: { ar: "فحم حمضيات فاخر", en: "Premium Citrus Charcoal" },
      description: { 
        ar: "فحم طبيعي مستخرج من أشجار البرتقال والليمون، يتميز بحرارة عالية ورماد قليل جداً. مثالي للمشاوي والاستخدامات الراقية.",
        en: "Natural charcoal extracted from orange and lemon trees, characterized by high heat and very low ash. Ideal for grilling and high-end uses."
      },
      images: ["https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=1200&auto=format&fit=crop"],
      category: "Citrus",
      price: "1500"
    },
    {
      id: "2",
      name: { ar: "فحم الجزوارين المعد للتصدير", en: "Export Grade Casuarina Charcoal" },
      description: { 
        ar: "فحم جزوارين طبيعي 100%، خالي من الشوائب والأتربة، يتم إنتاجه في أفران حديثة لضمان الجودة العالية والاستدامة.",
        en: "100% natural Casuarina charcoal, free from impurities and dust, produced in modern kilns to ensure high quality and sustainability."
      },
      images: ["https://images.unsplash.com/photo-1599619351208-3e6c839d6828?q=80&w=1200&auto=format&fit=crop"],
      category: "Premium",
      price: "1200"
    }
  ],
  articles: [
    {
      id: "1",
      title: { ar: "كيف تختار أفضل نوع فحم لمطعمك؟", en: "How to choose the best charcoal for your restaurant?" },
      content: { 
        ar: `<p>اختيار الفحم المناسب يؤثر بشكل كبير على جودة الطعام وتكلفة التشغيل. في هذا المقال نناقش الفرق بين الفحم النباتي والفحم المضغوط وأيهما أفضل لكل استخدام.</p>\n<h3 class="font-black mt-8 mb-4">أولاً: الفحم النباتي الطبيعي</h3>\n<p>يتميز برائحة نفاذة وطبيعية تضفي نكهة مميزة للمشاوي، كما أنه يشتعل بسرعة.</p>\n<h3 class="font-black mt-8 mb-4">ثانياً: الفحم المضغوط</h3>\n<p>يستمر لفترات أطول ويوفر حرارة منتظمة، وهو مثالي للمطاعم التي تحتاج لتشغيل مستمر لساعات طويلة.</p>`,
        en: `<p>Choosing the right charcoal significantly impacts food quality and operating costs. In this article, we discuss the difference between natural and compressed charcoal and which is better for each use.</p>\n<h3 class="font-black mt-8 mb-4">First: Natural Charcoal</h3>\n<p>Characterized by a pungent and natural scent that adds a distinct flavor to grills, and it ignites quickly.</p>\n<h3 class="font-black mt-8 mb-4">Second: Compressed Charcoal</h3>\n<p>Lasts longer and provides consistent heat, ideal for restaurants that need continuous operation for long hours.</p>`
      },
      image: "https://images.unsplash.com/photo-1533604195573-a3a3bd3f5b4a?q=80&w=1200&auto=format&fit=crop",
      date: "2024-05-15"
    }
  ],
  gallery: [
    { id: "g1", url: "https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=800", title: { ar: "شحنة فحم حمضيات", en: "Citrus Charcoal Shipment" }, category: "products" },
    { id: "g2", url: "https://images.unsplash.com/photo-1599619351208-3e6c839d6828?q=80&w=800", title: { ar: "خط الإنتاج", en: "Production Line" }, category: "process" },
  ],
  reviews: [
    { id: "r1", author: "مطعم ريحانة", rating: 5, comment: { ar: "نتعامل مع فحم العاصمة منذ سنتين، جودة ثابتة وتوريد منتظم.", en: "We have been dealing with Capital Charcoal for two years, consistent quality and regular supply." }, avatar: "https://i.pravatar.cc/150?u=r1" },
    { id: "r2", author: "شركة الرافدين للتجارة", rating: 5, comment: { ar: "أفضل نوعية فحم حمضيات للتصدير وجدناها في مصر.", en: "Best quality citrus charcoal for export we found in Egypt." }, avatar: "https://i.pravatar.cc/150?u=r2" },
  ],
  inquiries: [] as any[],
  settings: {
    phone: "01000187892",
    whatsapp: "201000187892",
    email: "info@capitalcharcoal.com",
    logo: "",
    address: {
      ar: "دمياط الجديدة، المنطقة الصناعية - مصنع فحم العاصمة",
      en: "New Damietta, Industrial Area - Capital Charcoal Factory",
    },
    heroTitle: {
      ar: "فحم العاصمة - التميز في كل شروة",
      en: "Capital Charcoal - Excellence in Every Batch",
    },
    heroSub: {
      ar: "المصدر الأول في مصر لأجود أنواع الفحم النباتي والمضغوط. نضمن لك حرارة تدوم طويلاً ونقاءً لا يضاهى.",
      en: "The primary source in Egypt for the finest natural and compressed charcoal. We guarantee long-lasting heat and unmatched purity.",
    },
    heroImage: "https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=2070&auto=format&fit=crop",
  }
};

const readFallbackDB = async () => {
  try {
    const data = await fs.readFile(FALLBACK_FILE_PATH, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    await writeFallbackDB(defaultFallbackState);
    return defaultFallbackState;
  }
};

const writeFallbackDB = async (state: any) => {
  try {
    const dir = path.dirname(FALLBACK_FILE_PATH);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(FALLBACK_FILE_PATH, JSON.stringify(state, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing fallback DB:", err);
  }
};

const app = express();
const PORT = 3000;

// Database Connection Setup
let pool: mysql.Pool | null = null;
let currentConfig: any = null;

const initDB = async (customConfig?: any) => {
  if (pool) {
    try {
      await pool.end();
    } catch (e) {}
    pool = null;
  }

  const config = customConfig || {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  };

  if (config.host && config.user) {
    try {
      pool = mysql.createPool({
        ...config,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        connectTimeout: 5000
      });
      // Test connection
      await pool.getConnection();
      console.log("Connected to MySQL successfully");
      await ensureTables();
      currentConfig = config;
      return true;
    } catch (err) {
      console.error("Failed to connect to MySQL:", err);
      pool = null;
      return false;
    }
  } else {
    console.warn("MySQL configuration missing");
    return false;
  }
};

const ensureTables = async () => {
  if (!pool) return;
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id VARCHAR(255) PRIMARY KEY,
        name_ar TEXT,
        name_en TEXT,
        description_ar TEXT,
        description_en TEXT,
        images LONGTEXT,
        category VARCHAR(100),
        price VARCHAR(100)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS articles (
        id VARCHAR(255) PRIMARY KEY,
        title_ar TEXT,
        title_en TEXT,
        content_ar TEXT,
        content_en TEXT,
        image TEXT,
        date VARCHAR(100)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS gallery (
        id VARCHAR(255) PRIMARY KEY,
        url TEXT,
        title_ar TEXT,
        title_en TEXT,
        category VARCHAR(100)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS reviews (
        id VARCHAR(255) PRIMARY KEY,
        author VARCHAR(255),
        rating INT,
        comment_ar TEXT,
        comment_en TEXT,
        avatar TEXT
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS inquiries (
        id VARCHAR(255) PRIMARY KEY,
        name VARCHAR(255),
        email VARCHAR(255),
        msg TEXT,
        date VARCHAR(100)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS settings (
        id INT PRIMARY KEY AUTO_INCREMENT,
        phone VARCHAR(50),
        whatsapp VARCHAR(50),
        email VARCHAR(255),
        logo TEXT,
        address_ar TEXT,
        address_en TEXT,
        heroTitle_ar TEXT,
        heroTitle_en TEXT,
        heroSub_ar TEXT,
        heroSub_en TEXT,
        heroImage TEXT
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    // Default settings
    const [rows]: any = await pool.query("SELECT COUNT(*) as count FROM settings");
    if (rows[0].count === 0) {
      await pool.query(`
        INSERT INTO settings (id, phone, whatsapp, email, logo, address_ar, address_en, heroTitle_ar, heroTitle_en, heroSub_ar, heroSub_en, heroImage) 
        VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, ['01000187892', '201000187892', 'info@capitalcharcoal.com', '', 'دمياط الجديدة', 'New Damietta', 'فحم العاصمة', 'Capital Charcoal', 'جودة لا تضاهى', 'Unmatched Quality', '']);
    }

    // Default products
    const [pRows]: any = await pool.query("SELECT COUNT(*) as count FROM products");
    if (pRows[0].count === 0) {
      for (const p of defaultFallbackState.products) {
        await pool.query(
          "INSERT INTO products (id, name_ar, name_en, description_ar, description_en, images, category, price) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
          [p.id, p.name.ar, p.name.en, p.description.ar, p.description.en, JSON.stringify(p.images), p.category, p.price]
        );
      }
    }

    // Default articles
    const [aRows]: any = await pool.query("SELECT COUNT(*) as count FROM articles");
    if (aRows[0].count === 0) {
      for (const a of defaultFallbackState.articles) {
        await pool.query(
          "INSERT INTO articles (id, title_ar, title_en, content_ar, content_en, image, date) VALUES (?, ?, ?, ?, ?, ?, ?)",
          [a.id, a.title.ar, a.title.en, a.content.ar, a.content.en, a.image, a.date]
        );
      }
    }

    // Default gallery
    const [gRows]: any = await pool.query("SELECT COUNT(*) as count FROM gallery");
    if (gRows[0].count === 0) {
      for (const g of defaultFallbackState.gallery) {
        await pool.query(
          "INSERT INTO gallery (id, url, title_ar, title_en, category) VALUES (?, ?, ?, ?, ?)",
          [g.id, g.url, g.title.ar, g.title.en, g.category]
        );
      }
    }

    // Default reviews
    const [rRows]: any = await pool.query("SELECT COUNT(*) as count FROM reviews");
    if (rRows[0].count === 0) {
      for (const r of defaultFallbackState.reviews) {
        await pool.query(
          "INSERT INTO reviews (id, author, rating, comment_ar, comment_en, avatar) VALUES (?, ?, ?, ?, ?, ?)",
          [r.id, r.author, r.rating, r.comment.ar, r.comment.en, r.avatar]
        );
      }
    }

    console.log("Database tables verified/created");
  } catch (err) {
    console.error("Error ensuring tables:", err);
  }
};

// Trust the first proxy (e.g. Nginx or Cloud Run load balancer)
app.set("trust proxy", 1);

// Security & Performance Middleware
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
}));
app.use(compression());

// Rate Limiting for API (Disabled for better dev experience)
// const apiLimiter = rateLimit({ ... });
// app.use("/api", apiLimiter);

app.use(express.json({ limit: '50mb' }));

// Auth Middleware (Simple token-based)
const SECRET_TOKEN = "capital-factory-admin-2024";

const authMiddleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const token = req.headers.authorization;
  if (!token || token !== `Bearer ${SECRET_TOKEN}`) {
    return res.status(401).json({ error: "Unauthorized access" });
  }
  next();
};

const dbError = (res: express.Response) => res.status(503).json({ error: "Database not connected" });

// Multer Setup for Image Uploads
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    try { await fs.mkdir(uploadDir, { recursive: true }); } catch (e) {}
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// API Routes
const apiRouter = express.Router();

// API Request Logging
apiRouter.use((req, res, next) => {
  console.log(`[API] ${req.method} ${req.url}`);
  next();
});

apiRouter.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

apiRouter.get("/db-status", (req, res) => {
  res.json({ 
    connected: !!pool,
    type: pool ? "MySQL Database" : "Not Connected",
    config: currentConfig ? {
      host: currentConfig.host,
      user: currentConfig.user,
      database: currentConfig.database
    } : null
  });
});

const setupOrAuthMiddleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const token = req.headers.authorization;
  if (!pool || (token && token === `Bearer ${SECRET_TOKEN}`)) {
    return next();
  }
  return res.status(401).json({ error: "Unauthorized access" });
};

apiRouter.post("/db-config", setupOrAuthMiddleware, async (req, res) => {
  const { host, user, password, database } = req.body;
  const success = await initDB({ host, user, password, database });
  if (success) {
    res.json({ success: true, message: "Database configuration updated and connected" });
  } else {
    res.status(400).json({ error: "Failed to connect with provided credentials" });
  }
});

apiRouter.post("/db-init", setupOrAuthMiddleware, async (req, res) => {
  const success = await initDB();
  if (success) {
    res.json({ success: true, message: "Database initialized successfully" });
  } else {
    res.status(500).json({ error: "Failed to initialize database. Check server logs." });
  }
});

apiRouter.post("/login", (req, res) => {
  const { password } = req.body;
  if (password === "admin123") {
    res.json({ token: SECRET_TOKEN });
  } else {
    res.status(401).json({ error: "Invalid password" });
  }
});

apiRouter.get("/products", async (req, res) => {
  if (!pool) {
    const fb = await readFallbackDB();
    return res.json(fb.products);
  }
  try {
    const [rows]: any = await pool.query("SELECT * FROM products");
    const result = rows.map((r: any) => ({
      id: r.id,
      name: { ar: r.name_ar, en: r.name_en },
      description: { ar: r.description_ar, en: r.description_en },
      images: JSON.parse(r.images || "[]"),
      category: r.category,
      price: r.price
    }));
    return res.json(result);
  } catch (err) {
    console.error("Products query error:", err);
    const fb = await readFallbackDB();
    return res.json(fb.products);
  }
});

apiRouter.get("/products/:id", async (req, res) => {
  if (!pool) {
    const fb = await readFallbackDB();
    const p = fb.products.find((item: any) => item.id === req.params.id);
    if (p) return res.json(p);
    return res.status(404).json({ error: "Product not found" });
  }
  try {
    const [rows]: any = await pool.query("SELECT * FROM products WHERE id = ?", [req.params.id]);
    if (rows.length > 0) {
      const r = rows[0];
      return res.json({
        id: r.id,
        name: { ar: r.name_ar, en: r.name_en },
        description: { ar: r.description_ar, en: r.description_en },
        images: JSON.parse(r.images || "[]"),
        category: r.category,
        price: r.price
      });
    }
    const fb = await readFallbackDB();
    const p = fb.products.find((item: any) => item.id === req.params.id);
    if (p) return res.json(p);
    return res.status(404).json({ error: "Product not found" });
  } catch (err) {
    console.error("Product fetch error:", err);
    const fb = await readFallbackDB();
    const p = fb.products.find((item: any) => item.id === req.params.id);
    if (p) return res.json(p);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

apiRouter.post("/products", authMiddleware, async (req, res) => {
  try {
    const fb = await readFallbackDB();
    fb.products = req.body;
    await writeFallbackDB(fb);
  } catch (err) {
    console.error("Fallback DB products write error:", err);
  }

  if (!pool) {
    return res.json({ success: true, message: "Saved to local cache" });
  }
  try {
    await pool.query("DELETE FROM products");
    for (const p of req.body) {
      await pool.query(
        "INSERT INTO products (id, name_ar, name_en, description_ar, description_en, images, category, price) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [p.id, p.name.ar, p.name.en, p.description.ar, p.description.en, JSON.stringify(p.images), p.category, p.price]
      );
    }
    return res.json({ success: true });
  } catch (err) {
    console.error("Products database save error:", err);
    res.status(500).json({ error: "Failed to save products" });
  }
});

apiRouter.get("/articles", async (req, res) => {
  if (!pool) {
    const fb = await readFallbackDB();
    return res.json(fb.articles);
  }
  try {
    const [rows]: any = await pool.query("SELECT * FROM articles");
    const result = rows.map((r: any) => ({
      id: r.id,
      title: { ar: r.title_ar, en: r.title_en },
      content: { ar: r.content_ar, en: r.content_en },
      image: r.image,
      date: r.date
    }));
    return res.json(result);
  } catch (err) {
    console.error("Articles query error:", err);
    const fb = await readFallbackDB();
    return res.json(fb.articles);
  }
});

apiRouter.post("/articles", authMiddleware, async (req, res) => {
  try {
    const fb = await readFallbackDB();
    fb.articles = req.body;
    await writeFallbackDB(fb);
  } catch (err) {
    console.error("Fallback DB articles write error:", err);
  }

  if (!pool) {
    return res.json({ success: true, message: "Saved to local cache" });
  }
  try {
    await pool.query("DELETE FROM articles");
    for (const a of req.body) {
      await pool.query(
        "INSERT INTO articles (id, title_ar, title_en, content_ar, content_en, image, date) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [a.id, a.title.ar, a.title.en, a.content.ar, a.content.en, a.image, a.date]
      );
    }
    return res.json({ success: true });
  } catch (err) {
    console.error("Articles database save error:", err);
    res.status(500).json({ error: "Failed to save articles" });
  }
});

apiRouter.get("/settings", async (req, res) => {
  if (!pool) {
    const fb = await readFallbackDB();
    return res.json(fb.settings);
  }
  try {
    const [rows]: any = await pool.query("SELECT * FROM settings LIMIT 1");
    if (rows.length > 0) {
      const r = rows[0];
      return res.json({
        phone: r.phone,
        whatsapp: r.whatsapp,
        email: r.email,
        logo: r.logo,
        address: { ar: r.address_ar, en: r.address_en },
        heroTitle: { ar: r.heroTitle_ar, en: r.heroTitle_en },
        heroSub: { ar: r.heroSub_ar, en: r.heroSub_en },
        heroImage: r.heroImage
      });
    }
    const fb = await readFallbackDB();
    return res.json(fb.settings);
  } catch (err) {
    console.error("Settings query error:", err);
    const fb = await readFallbackDB();
    return res.json(fb.settings);
  }
});

apiRouter.post("/settings", authMiddleware, async (req, res) => {
  try {
    const fb = await readFallbackDB();
    fb.settings = req.body;
    await writeFallbackDB(fb);
  } catch (err) {
    console.error("Fallback DB settings write error:", err);
  }

  if (!pool) {
    return res.json({ success: true, message: "Saved to local cache" });
  }
  try {
    const s = req.body;
    const [rows]: any = await pool.query("SELECT COUNT(*) as count FROM settings");
    if (rows[0].count > 0) {
      await pool.query(
        "UPDATE settings SET phone=?, whatsapp=?, email=?, logo=?, address_ar=?, address_en=?, heroTitle_ar=?, heroTitle_en=?, heroSub_ar=?, heroSub_en=?, heroImage=? WHERE id=1",
        [s.phone, s.whatsapp, s.email, s.logo, s.address.ar, s.address.en, s.heroTitle.ar, s.heroTitle.en, s.heroSub.ar, s.heroSub.en, s.heroImage]
      );
    } else {
      await pool.query(
        "INSERT INTO settings (id, phone, whatsapp, email, logo, address_ar, address_en, heroTitle_ar, heroTitle_en, heroSub_ar, heroSub_en, heroImage) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [s.phone, s.whatsapp, s.email, s.logo, s.address.ar, s.address.en, s.heroTitle.ar, s.heroTitle.en, s.heroSub.ar, s.heroSub.en, s.heroImage]
      );
    }
    return res.json({ success: true });
  } catch (err) {
    console.error("Settings database save error:", err);
    res.status(500).json({ error: "Failed to save settings" });
  }
});

apiRouter.get("/gallery", async (req, res) => {
  if (!pool) {
    const fb = await readFallbackDB();
    return res.json(fb.gallery);
  }
  try {
    const [rows]: any = await pool.query("SELECT * FROM gallery");
    const result = rows.map((r: any) => ({
      id: r.id,
      url: r.url,
      title: { ar: r.title_ar, en: r.title_en },
      category: r.category
    }));
    return res.json(result);
  } catch (err) {
    console.error("Gallery query error:", err);
    const fb = await readFallbackDB();
    return res.json(fb.gallery);
  }
});

apiRouter.post("/gallery", authMiddleware, async (req, res) => {
  try {
    const fb = await readFallbackDB();
    fb.gallery = req.body;
    await writeFallbackDB(fb);
  } catch (err) {
    console.error("Fallback DB gallery write error:", err);
  }

  if (!pool) {
    return res.json({ success: true, message: "Saved to local cache" });
  }
  try {
    await pool.query("DELETE FROM gallery");
    for (const g of req.body) {
      await pool.query(
        "INSERT INTO gallery (id, url, title_ar, title_en, category) VALUES (?, ?, ?, ?, ?)",
        [g.id, g.url, g.title.ar, g.title.en, g.category]
      );
    }
    return res.json({ success: true });
  } catch (err) {
    console.error("Gallery database save error:", err);
    res.status(500).json({ error: "Failed to save gallery" });
  }
});

apiRouter.get("/reviews", async (req, res) => {
  if (!pool) {
    const fb = await readFallbackDB();
    return res.json(fb.reviews);
  }
  try {
    const [rows]: any = await pool.query("SELECT * FROM reviews");
    const result = rows.map((r: any) => ({
      id: r.id,
      author: r.author,
      rating: r.rating,
      comment: { ar: r.comment_ar, en: r.comment_en },
      avatar: r.avatar
    }));
    return res.json(result);
  } catch (err) {
    console.error("Reviews query error:", err);
    const fb = await readFallbackDB();
    return res.json(fb.reviews);
  }
});

apiRouter.post("/reviews", authMiddleware, async (req, res) => {
  try {
    const fb = await readFallbackDB();
    fb.reviews = req.body;
    await writeFallbackDB(fb);
  } catch (err) {
    console.error("Fallback DB reviews write error:", err);
  }

  if (!pool) {
    return res.json({ success: true, message: "Saved to local cache" });
  }
  try {
    await pool.query("DELETE FROM reviews");
    for (const r of req.body) {
      await pool.query(
        "INSERT INTO reviews (id, author, rating, comment_ar, comment_en, avatar) VALUES (?, ?, ?, ?, ?, ?)",
        [r.id, r.author, r.rating, r.comment.ar, r.comment.en, r.avatar]
      );
    }
    return res.json({ success: true });
  } catch (err) {
    console.error("Reviews database save error:", err);
    res.status(500).json({ error: "Failed to save reviews" });
  }
});

apiRouter.get("/inquiries", async (req, res) => {
  if (!pool) {
    const fb = await readFallbackDB();
    return res.json(fb.inquiries);
  }
  try {
    const [rows]: any = await pool.query("SELECT * FROM inquiries ORDER BY date DESC");
    return res.json(rows);
  } catch (err) {
    console.error("Inquiries query error:", err);
    const fb = await readFallbackDB();
    return res.json(fb.inquiries);
  }
});

apiRouter.post("/inquiries", async (req, res) => {
  try {
    const fb = await readFallbackDB();
    fb.inquiries.push(...req.body);
    await writeFallbackDB(fb);
  } catch (err) {
    console.error("Fallback DB inquiries write error:", err);
  }

  if (!pool) {
    return res.json({ success: true, message: "Saved to local cache" });
  }
  try {
    for (const i of req.body) {
      await pool.query(
        "INSERT IGNORE INTO inquiries (id, name, email, msg, date) VALUES (?, ?, ?, ?, ?)",
        [i.id, i.name, i.email, i.msg, i.date]
      );
    }
    return res.json({ success: true });
  } catch (err) {
    console.error("Inquiries database save error:", err);
    res.status(500).json({ error: "Failed to send inquiry" });
  }
});

apiRouter.post("/inquiries/clear", authMiddleware, async (req, res) => {
  try {
    const fb = await readFallbackDB();
    fb.inquiries = [];
    await writeFallbackDB(fb);
  } catch (err) {
    console.error("Fallback DB inquiries clear error:", err);
  }

  if (!pool) {
    return res.json({ success: true, message: "Cleared local cache" });
  }
  try {
    await pool.query("DELETE FROM inquiries");
    return res.json({ success: true });
  } catch (err) {
    console.error("Inquiries clear DB error:", err);
    res.status(500).json({ error: "Failed to clear inquiries" });
  }
});

apiRouter.post("/upload", authMiddleware, upload.single("file"), (req: any, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  res.json({ url: `/uploads/${req.file.filename}` });
});

// Register API Routes EARLY
app.use("/api", apiRouter);

// API 404 Handler - fallback for /api that doesn't match router
app.all("/api/*", (req, res) => {
  console.warn(`[API 404] ${req.method} ${req.url}`);
  res.status(404).json({ error: "API endpoint not found" });
});

// Vite Middleware or Static Handling
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Final Error Handler
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error("Server Error:", err.stack || err);
    if (req.path.startsWith("/api")) {
      return res.status(500).json({ error: "Something went wrong on the server" });
    }
    next(err);
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
    // Initialize DB after server starts listening
    initDB().catch(err => console.error("Post-start DB init failed:", err));
  });
}

setupServer();
