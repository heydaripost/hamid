"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="topline">زیبایی، در جزئیات است <span>ارسال رایگان برای سفارش‌های بالای ۲ میلیون تومان</span></div>
      <div className="header-main container">
        <button className="icon-button mobile-menu" aria-label="باز کردن منو" onClick={() => setOpen(!open)}>
          {open ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <Link href="/" className="brand" aria-label="صفحه اصلی Hi Beauty">
          <span className="brand-name">hi beauty<span>.</span></span>
          <span className="brand-caption">BEAUTY & CARE</span>
        </Link>
        <nav className={open ? "main-nav nav-open" : "main-nav"}>
          <Link href="/">صفحه اصلی</Link>
          <Link href="/shop">فروشگاه</Link>
          <a href="/shop?category=skin">مراقبت پوست</a>
          <a href="/shop?category=makeup">آرایشی</a>
          <a href="/shop?category=hair">مراقبت مو</a>
          <a href="#about">درباره ما</a>
        </nav>
        <div className="header-actions">
          <Link className="icon-button" href="/shop" aria-label="جست‌وجو"><Search size={20}/></Link>
          <Link className="icon-button account-button" href="/account" aria-label="حساب کاربری"><UserRound size={20}/></Link>
          <Link className="bag-button" href="/account"><ShoppingBag size={18}/><span>خرید</span></Link>
        </div>
      </div>
    </header>
  );
}
