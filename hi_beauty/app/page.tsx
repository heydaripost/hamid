import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import HomeHero from "@/components/HomeHero";
import { categories, products } from "@/lib/products";
import { ArrowLeft, Sparkles, Truck, ShieldCheck, Headphones, Play, MoveLeft } from "lucide-react";

export default function HomePage() {
  return (
    <main>
      <HomeHero />

      <div className="promise-ribbon" aria-label="مزیت‌های خرید از های بیوتی">
        <div className="promise-track">
          {[0, 1].map((copy) => <div className="promise-group" key={copy} aria-hidden={copy === 1}>
            <span>BEAUTY IS A RITUAL</span><i>✳</i><span>انتخابی برای حال خوب تو</span><i>✳</i><span>CARE THAT FEELS GOOD</span><i>✳</i><span>زیبایی در جزئیات است</span><i>✳</i>
          </div>)}
        </div>
      </div>

      <section className="benefits container">
        <div><Truck/><span><b>ارسال به سراسر ایران</b><small>پست و ارسال شهری</small></span></div>
        <div><ShieldCheck/><span><b>خرید مطمئن</b><small>اطلاعات شفاف محصولات</small></span></div>
        <div><Headphones/><span><b>همراه شما هستیم</b><small>پشتیبانی و پاسخ‌گویی</small></span></div>
        <div><Sparkles/><span><b>انتخاب‌های ویژه</b><small>محصولات منتخب زیبایی</small></span></div>
      </section>

      <section className="section container">
        <div className="section-heading"><div><span className="section-kicker">FIND YOUR BEAUTY RITUAL</span><h2>از کجا <em>شروع کنیم؟</em></h2><p>دسته مورد علاقه‌ات را انتخاب کن و دنیای آن را کشف کن.</p></div><Link href="/shop" className="outline-button">همه محصولات <ArrowLeft size={16}/></Link></div>
        <div className="category-grid home-category-grid">
          {categories.slice(1).map((cat, i) => <Link href={`/shop?category=${cat.slug}`} className={`category-tile category-${i}`} key={cat.slug}><span className="category-symbol">{cat.symbol}</span><span className="category-name">{cat.name}</span><span className="category-arrow"><ArrowLeft size={17}/></span><span className="category-index">0{i + 1}</span></Link>)}
        </div>
      </section>

      <section className="motion-editorial">
        <div className="motion-image" />
        <div className="motion-orbit orbit-a"/><div className="motion-orbit orbit-b"/>
        <div className="motion-bottle bottle-one"><span>HI BEAUTY</span><b>daily<br/>glow</b><small>HYDRATING SERUM</small></div>
        <div className="motion-bottle bottle-two"><span>HI BEAUTY</span><b>soft<br/>touch</b></div>
        <div className="motion-copy">
          <span className="section-kicker">A MOMENT FOR YOURSELF</span>
          <h2>زیبایی، یک<br/><em>حس خوبِ روزانه</em> است.</h2>
          <p>چند لحظه مکث کن. نفس بکش. و روتینی بساز که هر روز با آن احساس بهتری داشته باشی.</p>
          <Link href="/shop?category=care" className="motion-link">کشف روتین روزانه <ArrowLeft size={17}/></Link>
        </div>
        <div className="motion-play"><Play size={16} fill="currentColor"/><span>THE DAILY RITUAL</span></div>
        <span className="motion-caption">MOVE WITH YOUR OWN GLOW — HI BEAUTY</span>
      </section>

      <section className="featured-section" id="best-sellers">
        <div className="container section">
          <div className="section-heading"><div><span className="section-kicker">THE HI BEAUTY SELECTION</span><h2>انتخاب‌های <em>محبوب</em></h2><p>محصولاتی برای ساختن روتین دلخواهت.</p></div><Link href="/shop" className="outline-button">مشاهده همه محصولات <ArrowLeft size={16}/></Link></div>
          <div className="product-strip-wrap"><div className="product-strip">{products.slice(0,6).map(p => <div className="strip-product" key={p.id}><ProductCard product={p}/></div>)}</div></div>
          <div className="strip-hint"><span>برای دیدن محصولات بیشتر، ردیف را حرکت دهید</span><MoveLeft size={17}/></div>
        </div>
      </section>

      <section className="editorial container">
        <div className="editorial-art"><div className="editorial-circle"></div><div className="editorial-bottle"><span>HI BEAUTY</span><b>skin<br/>ritual</b></div><span className="editorial-word">RITUAL</span></div>
        <div className="editorial-copy"><span className="section-kicker">A LITTLE TIME FOR YOU</span><h2>مراقبت از خود،<br/><em>یک عادت زیباست.</em></h2><p>زیبایی فقط چیزی نیست که دیده می‌شود؛ احساسی است که با انتخاب‌های کوچک و دوست‌داشتن خودت می‌سازی.</p><Link className="primary-button" href="/shop">شروع یک روتین تازه <ArrowLeft size={17}/></Link></div>
      </section>
    </main>
  );
}
