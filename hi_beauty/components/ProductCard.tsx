import { Product, formatPrice } from "@/lib/products";
import { Heart, Star } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <div className={`product-art art-${product.tone}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className="favorite" aria-label="افزودن به علاقه‌مندی‌ها"><Heart size={17}/></button>
        <div className="bottle-shadow">
          <div className="bottle-cap"></div>
          <div className="bottle">
            <span className="bottle-brand">{product.brand}</span>
            <span className="bottle-line"></span>
            <span className="bottle-name">{product.name.split(" ")[0]}</span>
          </div>
        </div>
        <span className="art-sparkle sparkle-one">✧</span>
        <span className="art-sparkle sparkle-two">✦</span>
      </div>
      <div className="product-info">
        <div className="product-meta"><span>{product.brand}</span><span className="rating"><Star size={13} fill="currentColor"/>{product.rating.toLocaleString("fa-IR")}</span></div>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="price-row">
          <div><strong>{formatPrice(product.price)}</strong>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div>
          <button className="add-button" aria-label={`افزودن ${product.name} به سبد خرید`} title="افزودن به سبد خرید">+</button>
        </div>
      </div>
    </article>
  );
}
