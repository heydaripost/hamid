import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Hi Beauty | فروشگاه زیبایی و مراقبت",
  description: "خرید محصولات آرایشی، بهداشتی و مراقبت پوست و مو از های بیوتی"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Header />
        {children}
        <footer className="footer" id="about">
          <div className="container footer-grid">
            <div><div className="brand-name footer-brand">hi beauty<span>.</span></div><p>انتخابی آگاهانه برای زیبایی و مراقبت روزانه.</p></div>
            <div><b>راهنمای خرید</b><a href="/shop">فروشگاه</a><a href="#">روش‌های ارسال</a><a href="#">رویه بازگشت کالا</a></div>
            <div><b>ارتباط با ما</b><a href="mailto:hello@hibeauty.example">hello@hibeauty.example</a><a href="#">پشتیبانی مشتریان</a></div>
          </div>
          <div className="copyright">© تمامی حقوق این وب‌سایت برای Hi Beauty محفوظ است.</div>
        </footer>
      </body>
    </html>
  );
}
