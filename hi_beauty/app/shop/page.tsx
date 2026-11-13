"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

export default function ShopPage() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let list = products.filter(p =>
      (category === "all" || p.category === category) &&
      `${p.name} ${p.brand} ${p.description}`.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "cheap") list = [...list].sort((a,b) => a.price-b.price);
    if (sort === "expensive") list = [...list].sort((a,b) => b.price-a.price);
    if (sort === "popular") list = [...list].sort((a,b) => b.rating-a.rating);
    return list;
  }, [category, query, sort]);

  return (
    <main className="shop-page">
      <div className="shop-banner"><div className="container"><span className="section-kicker">DISCOVER YOUR BEAUTY</span><h1>فروشگاه <em>های بیوتی</em></h1><p>انتخاب‌هایی برای مراقبت، زیبایی و حال خوب تو.</p><div className="breadcrumbs">صفحه اصلی <span>/</span> فروشگاه</div></div></div>
      <section className="container shop-content">
        <div className="shop-toolbar">
          <div><span className="section-kicker">OUR COLLECTION</span><h2>محصولات <em>منتخب</em></h2><small>{filtered.length.toLocaleString("fa-IR")} محصول</small></div>
          <div className="shop-controls">
            <label className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جست‌وجوی محصول یا برند..." /></label>
            <label className="sort-box"><SlidersHorizontal size={16}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">مرتب‌سازی: پیشنهادی</option><option value="cheap">ارزان‌ترین</option><option value="expensive">گران‌ترین</option><option value="popular">محبوب‌ترین</option></select></label>
          </div>
        </div>
        <div className="shop-layout">
          <aside className="shop-sidebar"><h3>دسته‌بندی‌ها</h3>{categories.map(c=><button key={c.slug} className={category===c.slug?"category-filter active":"category-filter"} onClick={()=>setCategory(c.slug)}><span>{c.symbol}</span>{c.name}<small>{c.slug==="all"?products.length:products.filter(p=>p.category===c.slug).length}</small></button>)}
            <div className="sidebar-note"><span>✧</span><b>انتخابی برای تو</b><p>محصولات مورد علاقه‌ات را پیدا کن و روتین شخصی خودت را بساز.</p></div>
          </aside>
          <div className="shop-results">{filtered.length ? <div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-state"><span>⌕</span><h3>محصولی پیدا نشد</h3><p>عبارت جست‌وجو یا دسته‌بندی را تغییر بده.</p><button className="outline-button" onClick={()=>{setQuery("");setCategory("all")}}>نمایش همه محصولات</button></div>}</div>
        </div>
      </section>
    </main>
  );
}
