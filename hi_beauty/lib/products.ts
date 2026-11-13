export type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  badge?: string;
  tone: string;
  description: string;
};

export const categories = [
  { name: "همه محصولات", slug: "all", symbol: "✧" },
  { name: "مراقبت پوست", slug: "skin", symbol: "◌" },
  { name: "آرایشی", slug: "makeup", symbol: "✿" },
  { name: "مراقبت مو", slug: "hair", symbol: "〰" },
  { name: "بهداشت فردی", slug: "care", symbol: "♡" }
];

export const products: Product[] = [
  { id: 1, name: "سرم آبرسان هیالورونیک", brand: "DERMA GLOW", category: "skin", price: 485000, oldPrice: 560000, rating: 4.9, badge: "پرفروش", tone: "sand", description: "آبرسانی عمیق و کمک به حفظ لطافت پوست" },
  { id: 2, name: "کرم مرطوب‌کننده روزانه", brand: "PURE SKIN", category: "skin", price: 395000, rating: 4.8, badge: "جدید", tone: "rose", description: "بافت سبک برای استفاده روزانه" },
  { id: 3, name: "رژ لب مخملی نود", brand: "BELLE", category: "makeup", price: 320000, oldPrice: 380000, rating: 4.7, tone: "mauve", description: "رنگدانه غنی با جلوه‌ای مخملی" },
  { id: 4, name: "ماسک ترمیم‌کننده مو", brand: "HAIR LAB", category: "hair", price: 425000, rating: 4.8, tone: "olive", description: "نرمی و مراقبت از موهای خشک و آسیب‌دیده" },
  { id: 5, name: "ضدآفتاب فلوئیدی SPF 50", brand: "SUNÉ", category: "skin", price: 610000, oldPrice: 690000, rating: 5.0, badge: "محبوب", tone: "cream", description: "محافظت روزانه با بافت سبک و بدون حس سنگینی" },
  { id: 6, name: "بادی اسپلش لطیف", brand: "MIST & CO", category: "care", price: 275000, rating: 4.6, tone: "lilac", description: "رایحه‌ای ملایم برای استفاده روزانه" },
  { id: 7, name: "فوم شوینده صورت", brand: "PURE SKIN", category: "skin", price: 350000, rating: 4.7, tone: "blue", description: "پاکسازی ملایم بدون ایجاد خشکی" },
  { id: 8, name: "پالت سایه نچرال", brand: "BELLE", category: "makeup", price: 790000, rating: 4.9, badge: "ویژه", tone: "peach", description: "رنگ‌های کاربردی برای آرایش روز و شب" }
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price) + " تومان";
