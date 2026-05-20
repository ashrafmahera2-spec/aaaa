import { Product, Article, SiteConfig, GalleryItem, Review, Inquiry } from "../types";

const getApiBase = () => {
  // During local development or if running in Vite proxy, default to /api
  if ((import.meta as any).env?.DEV) {
    return "/api";
  }
  
  const path = window.location.pathname;
  const clientPaths = ["/admin", "/login", "/setup", "/products", "/gallery", "/articles", "/about", "/contact"];
  
  let baseFolder = "";
  let matched = false;
  
  for (const route of clientPaths) {
    const idx = path.indexOf(route);
    if (idx !== -1) {
      baseFolder = path.substring(0, idx);
      matched = true;
      break;
    }
  }
  
  if (!matched) {
    baseFolder = path.endsWith("/") ? path.slice(0, -1) : path;
  }
  
  if (baseFolder.endsWith("/")) {
    baseFolder = baseFolder.slice(0, -1);
  }
  
  return `${baseFolder}/api`;
};

const API_BASE = getApiBase();

const getUrl = (action: string, id?: string) => {
  return `${API_BASE}/${action}${id ? `/${id}` : ""}`;
};

const getHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token ? { "Authorization": `Bearer ${token}` } : {})
  };
};

const safeFetch = async (url: string, options?: RequestInit) => {
  try {
    const res = await fetch(url, options);
    const contentType = res.headers.get("content-type");
    if (!res.ok) {
      const text = await res.text();
      console.warn(`API Error (${res.status}) at ${url}:`, text.substring(0, 200));
      return null;
    }
    if (contentType && contentType.includes("application/json")) {
      return await res.json();
    }
    return await res.text();
  } catch (err) {
    console.error(`Fetch error at ${url}:`, err);
    return null;
  }
};

export const API = {
  login: async (password: string) => {
    const data = await safeFetch(getUrl("login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    if (data && data.token) {
      localStorage.setItem("token", data.token);
    }
    return data;
  },
  logout: () => {
    localStorage.removeItem("token");
  },
  getProducts: async (): Promise<Product[]> => {
    const data = await safeFetch(getUrl("products"));
    return data || [];
  },
  getProduct: async (id: string): Promise<Product | null> => {
    return await safeFetch(getUrl("products", id));
  },
  saveProducts: async (data: Product[]) => {
    return await safeFetch(getUrl("products"), {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
  },
  getArticles: async (): Promise<Article[]> => {
    const data = await safeFetch(getUrl("articles"));
    return data || [];
  },
  getArticle: async (id: string): Promise<Article | null> => {
    return await safeFetch(getUrl("articles", id));
  },
  saveArticles: async (data: Article[]) => {
    return await safeFetch(getUrl("articles"), {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
  },
  getSettings: async (): Promise<SiteConfig> => {
    const data = await safeFetch(getUrl("settings"));
    return data || (import.meta as any).env.VITE_INITIAL_CONFIG || {};
  },
  saveSettings: async (data: SiteConfig) => {
    return await safeFetch(getUrl("settings"), {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
  },
  getGallery: async (): Promise<GalleryItem[]> => {
    const data = await safeFetch(getUrl("gallery"));
    return data || [];
  },
  saveGallery: async (data: GalleryItem[]) => {
    return await safeFetch(getUrl("gallery"), {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
  },
  getReviews: async (): Promise<Review[]> => {
    const data = await safeFetch(getUrl("reviews"));
    return data || [];
  },
  saveReviews: async (data: Review[]) => {
    return await safeFetch(getUrl("reviews"), {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
  },
  getInquiries: async (): Promise<Inquiry[]> => {
    const data = await safeFetch(getUrl("inquiries"));
    return data || [];
  },
  sendInquiry: async (data: Partial<Inquiry>) => {
    return await safeFetch(getUrl("inquiries"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify([{ ...data, id: Date.now().toString(), date: new Date().toISOString() }])
    });
  },
  saveInquiries: async (data: Inquiry[]) => {
    return await safeFetch(getUrl("inquiries"), {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
  },
  clearInquiries: async () => {
    return await safeFetch(`${API_BASE}/inquiries/clear`, {
      method: "POST",
      headers: getHeaders()
    });
  },
  getDbStatus: async () => {
    return await safeFetch(`${API_BASE}/db-status`);
  },
  updateDbConfig: async (config: any) => {
    return await safeFetch(`${API_BASE}/db-config`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(config)
    });
  },
  initDatabase: async () => {
    return await safeFetch(`${API_BASE}/db-init`, {
      method: "POST",
      headers: getHeaders()
    });
  },
  uploadImage: async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const token = localStorage.getItem("token");
    const data = await safeFetch(getUrl("upload"), {
      method: "POST",
      headers: {
        ...(token ? { "Authorization": `Bearer ${token}` } : {})
      },
      body: formData
    });
    return { url: data?.url || data?.location };
  }
};
