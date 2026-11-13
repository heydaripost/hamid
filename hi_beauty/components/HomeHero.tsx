"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const slides = [
  {
    eyebrow: "THE ART OF SKINCARE",
    title: <>زیبایی از<br /><em>مراقبت آغاز می‌شود.</em></>,
    description: "برای پوستت وقت بگذار؛ انتخاب‌های کوچک، تفاوت‌های بزرگ می‌سازند.",
    cta: "کشف دنیای مراقبت پوست",
    href: "/shop?category=skin",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=2200&q=88",
    position: "center 48%",
    number: "01",
  },
  {
    eyebrow: "A TOUCH OF COLOR",
    title: <>رنگی تازه،<br /><em>حال‌وهوایی تازه.</em></>,
    description: "از انتخاب‌های روزمره تا لحظه‌های خاص؛ زیبایی را به سبک خودت تجربه کن.",
    cta: "دیدن محصولات آرایشی",
    href: "/shop?category=makeup",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=2200&q=88",
    position: "center 42%",
    number: "02",
  },
  {
    eyebrow: "YOUR DAILY RITUAL",
    title: <>هر روز،<br /><em>کمی بیشتر برای خودت.</em></>,
    description: "روتین دلخواهت را با محصولاتی بساز که با تو و سبک زندگی‌ات همراه‌اند.",
    cta: "مشاهده انتخاب‌های محبوب",
    href: "/shop",
    image: "/hi-beauty-hero.png",
    position: "center 50%",
    number: "03",
  },
];

export default function HomeHero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);
  const slide = slides[active];
  const go = (direction: number) => setActive((current) => (current + direction + slides.length) % slides.length);

  return (
    <section className="home-hero" aria-label="پیشنهادهای ویژه Hi Beauty">
      <div className="hero-photo" style={{ backgroundImage: `url('${slide.image}')`, backgroundPosition: slide.position }} key={slide.number} />
      <div className="hero-shade" />
      <div className="hero-content container" key={`copy-${slide.number}`}>
        <span className="hero-eyebrow"><Sparkles size={14} /> {slide.eyebrow}</span>
        <h1>{slide.title}</h1>
        <p>{slide.description}</p>
        <Link href={slide.href} className="hero-cta">{slide.cta}<ArrowLeft size={17} /></Link>
      </div>
      <div className="hero-controls container">
        <div className="hero-pagination" aria-label="انتخاب اسلاید">
          {slides.map((item, index) => (
            <button key={item.number} className={index === active ? "hero-dot active" : "hero-dot"} onClick={() => setActive(index)} aria-label={`اسلاید ${index + 1}`}>
              <span>{item.number}</span><i><b /></i>
            </button>
          ))}
        </div>
        <div className="hero-arrows">
          <button onClick={() => go(-1)} aria-label="اسلاید قبلی"><ChevronRight size={18} /></button>
          <button onClick={() => go(1)} aria-label="اسلاید بعدی"><ChevronLeft size={18} /></button>
        </div>
      </div>
      <span className="hero-side-note">BEAUTY, YOUR WAY — HI BEAUTY</span>
    </section>
  );
}
