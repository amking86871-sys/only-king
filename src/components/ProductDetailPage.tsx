import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Heart, Share2, ShieldCheck, ShoppingBag, Truck, RefreshCw, Star, Tag } from 'lucide-react';
import { ALL_PRODUCTS, type MarkazProduct } from '../data/markazData';
import { SHOP_DECKS } from '../data/shopDecksData';
import { useStore } from '../context/StoreContext';

const COMBINED_PRODUCTS: MarkazProduct[] = [
  ...ALL_PRODUCTS,
  ...SHOP_DECKS.flatMap((d) => d.items).filter(
    (item, idx, arr) =>
      arr.findIndex((x) => x.id === item.id) === idx &&
      !ALL_PRODUCTS.some((p) => p.id === item.id)
  ),
];

export function ProductDetailPage({ productId }: { productId: string }) {
  const { navigate, addToCart, favorites, toggleFavorite } = useStore();

  const normId = decodeURIComponent(productId).replace(/\/+$/, '').toLowerCase();
  const product =
    COMBINED_PRODUCTS.find((p) => {
      const pId = p.id.toLowerCase();
      const pHref = p.href.toLowerCase();
      return (
        pId === normId ||
        pHref.endsWith('/' + normId) ||
        pHref.includes('/' + normId + '/') ||
        pHref.includes(normId)
      );
    }) || COMBINED_PRODUCTS[0];

  const [quantity, setQuantity] = useState(1);
  const [resellerMargin, setResellerMargin] = useState(0);
  const [copiedShare, setCopiedShare] = useState(false);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  useEffect(() => {
    setActiveImgIndex(0);
    setQuantity(1);
    setResellerMargin(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const galleryImages =
    product.images && product.images.length > 0 ? product.images : [product.img];
  const activeImage = galleryImages[activeImgIndex] || product.img;

  const isFav = favorites.includes(product.id);

  // When viewing a watch, mask, or footwear, strictly show matching products in "More like this"
  const isWatch =
    product.title.toLowerCase().includes('watch') ||
    product.category.toLowerCase().includes('watch');

  const isMask =
    product.title.toLowerCase().includes('mask') ||
    product.category.toLowerCase().includes('mask');

  const isFootwear =
    product.title.toLowerCase().includes('slipper') ||
    product.title.toLowerCase().includes('shoe') ||
    product.title.toLowerCase().includes('sandal') ||
    product.category.toLowerCase().includes('shoe');

  const isBag =
    product.title.toLowerCase().includes('bag') ||
    product.title.toLowerCase().includes('crossbody') ||
    product.title.toLowerCase().includes('tote') ||
    product.category.toLowerCase().includes('handbag');

  const isCosmetic =
    product.title.toLowerCase().includes('lip') ||
    product.title.toLowerCase().includes('balm') ||
    product.title.toLowerCase().includes('gloss') ||
    product.category.toLowerCase().includes('cosmetic');

  const isElectronic =
    product.title.toLowerCase().includes('mouse') ||
    product.title.toLowerCase().includes('gaming') ||
    product.title.toLowerCase().includes('rgb') ||
    product.category.toLowerCase().includes('electronic');

  const isJewellery =
    product.title.toLowerCase().includes('necklace') ||
    product.title.toLowerCase().includes('ring') ||
    product.title.toLowerCase().includes('earring') ||
    product.title.toLowerCase().includes('bracelet') ||
    product.category.toLowerCase().includes('jewellery');

  const isApparel =
    product.title.toLowerCase().includes('suit') ||
    product.title.toLowerCase().includes('tracksuit') ||
    product.title.toLowerCase().includes('kurti') ||
    product.title.toLowerCase().includes('hoodie') ||
    product.category.toLowerCase().includes('stitched');

  let related: MarkazProduct[] = [];
  if (isWatch) {
    related = COMBINED_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.title.toLowerCase().includes('watch') || p.category.toLowerCase().includes('watch'))
    );
  } else if (isMask) {
    related = COMBINED_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.title.toLowerCase().includes('mask') || p.category.toLowerCase().includes('mask'))
    );
  } else if (isFootwear) {
    related = COMBINED_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.title.toLowerCase().includes('slipper') ||
          p.title.toLowerCase().includes('shoe') ||
          p.title.toLowerCase().includes('sandal') ||
          p.category.toLowerCase().includes('shoe'))
    );
  } else if (isBag) {
    related = COMBINED_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.title.toLowerCase().includes('bag') ||
          p.title.toLowerCase().includes('crossbody') ||
          p.title.toLowerCase().includes('tote') ||
          p.category.toLowerCase().includes('handbag'))
    );
  } else if (isCosmetic) {
    related = COMBINED_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.title.toLowerCase().includes('lip') ||
          p.title.toLowerCase().includes('balm') ||
          p.title.toLowerCase().includes('gloss') ||
          p.category.toLowerCase().includes('cosmetic'))
    );
  } else if (isElectronic) {
    related = COMBINED_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.title.toLowerCase().includes('mouse') ||
          p.title.toLowerCase().includes('gaming') ||
          p.title.toLowerCase().includes('rgb') ||
          p.category.toLowerCase().includes('electronic'))
    );
  } else if (isJewellery) {
    related = COMBINED_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.title.toLowerCase().includes('necklace') ||
          p.title.toLowerCase().includes('ring') ||
          p.title.toLowerCase().includes('earring') ||
          p.title.toLowerCase().includes('bracelet') ||
          p.category.toLowerCase().includes('jewellery'))
    );
  } else if (isApparel) {
    related = COMBINED_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.title.toLowerCase().includes('suit') ||
          p.title.toLowerCase().includes('tracksuit') ||
          p.title.toLowerCase().includes('hoodie') ||
          p.category.toLowerCase().includes('stitched'))
    );
  } else {
    const sameCategory = COMBINED_PRODUCTS.filter(
      (p) => p.id !== product.id && p.category.toLowerCase() === product.category.toLowerCase()
    );
    const sameOrigin = COMBINED_PRODUCTS.filter(
      (p) => p.id !== product.id && p.origin === product.origin && !sameCategory.includes(p)
    );
    related = [...sameCategory, ...sameOrigin];
  }
  const relatedSlice = related.slice(0, 6);

  const handleCopyShare = () => {
    const sellingPrice = product.price + resellerMargin;
    const text = `${product.title}\nPrice: PKR ${sellingPrice.toLocaleString()} (Cash on Delivery available across Pakistan)\nhttps://www.markaz.app${product.href}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <main className="bg-[#FAF6F0]/50 min-h-screen py-6 md:py-10">
      <div className="mx-auto max-w-[1100px] px-5">
        {/* Breadcrumb Navigation */}
        <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-[12px] text-[#667085]">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hover:text-[#02704D] transition-colors"
          >
            Home
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="hover:text-[#02704D] transition-colors"
          >
            Shop
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => navigate(`/shop/home-page/${encodeURIComponent(product.category)}`)}
            className="hover:text-[#02704D] transition-colors"
          >
            {product.category}
          </button>
          <span>/</span>
          <span className="font-semibold text-[#101828] truncate max-w-[200px] sm:max-w-xs">
            {product.title}
          </span>
        </nav>

        <button
          type="button"
          onClick={() => navigate(product.origin === 'china' ? '/china' : '/shop')}
          className="mb-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#02704D] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {product.origin === 'china' ? 'Markaz China' : 'Markaz Shop'}
        </button>

        <div className="grid gap-8 rounded-2xl border border-[#EAECF0] bg-white p-5 md:grid-cols-[1fr_1.05fr] md:p-8 transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(7,10,86,0.06)]">
          {/* Left: Product Image & Gallery */}
          <div className="flex flex-col gap-3">
            <div className="group relative aspect-square overflow-hidden rounded-2xl border border-[#EAECF0] bg-[#F5F7FA] transition-all duration-300 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.09)]">
              <img
                src={activeImage}
                alt={product.title}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11.5px] font-bold text-[#070A56] shadow-sm">
                {product.origin === 'china' ? '🇨🇳 Factory-Direct China' : '🇵🇰 Verified Pakistani Seller'}
              </span>
              {product.brand && (
                <span className="absolute top-3 right-3 rounded-full bg-[#070A56]/90 backdrop-blur-sm px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                  {product.brand}
                </span>
              )}
            </div>

            {/* Gallery Thumbnails (if multiple images) */}
            {galleryImages.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={imgUrl + idx}
                    type="button"
                    onClick={() => setActiveImgIndex(idx)}
                    className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                      activeImgIndex === idx
                        ? 'border-[#02BC87] shadow-md scale-105 ring-2 ring-[#02BC87]/30'
                        : 'border-[#EAECF0] opacity-75 hover:opacity-100 hover:border-[#02BC87]'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.title} view ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Delivery & Assurance Pills */}
            <div className="rounded-xl border border-[#D1FADF] bg-[#F6FAF8] p-3 text-[12px] text-[#02704D] flex items-center gap-2">
              <Truck className="w-4 h-4 shrink-0 text-[#02704D]" />
              <span>
                Delivery: <strong>PKR 139</strong> COD nationwide · Delivered in <strong>3–5 business days</strong>
              </span>
            </div>
          </div>

          {/* Right: Purchase & Resell Module */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[#667085]">
              <span>{product.category}</span>
              <span>·</span>
              <span>Product #{product.id}</span>
              {product.rating !== null && (
                <>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-[#F59E0B] font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" /> {product.rating.toFixed(1)}
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-2 text-[22px] md:text-[26px] font-extrabold leading-snug text-[#070A56]">
              {product.title}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-[28px] font-extrabold tracking-tight text-[#070A56] tabular-nums">
                PKR {(product.price + resellerMargin).toLocaleString()}
              </span>
              {resellerMargin > 0 && (
                <span className="text-[13px] font-semibold text-[#02704D]">
                  (Base PKR {product.price.toLocaleString()} + Margin PKR {resellerMargin.toLocaleString()})
                </span>
              )}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5 rounded-xl border border-[#EAECF0] bg-[#F8FAFB] p-3 text-[12px] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#02BC87] hover:shadow-sm">
              <div className="flex items-center gap-2 text-[#475467]">
                <Truck className="w-4 h-4 shrink-0 text-[#02704D]" />
                <span>{product.origin === 'china' ? '10–17 days COD' : '3–5 days COD'}</span>
              </div>
              <div className="flex items-center gap-2 text-[#475467]">
                <RefreshCw className="w-4 h-4 shrink-0 text-[#02704D]" />
                <span>7-day returns</span>
              </div>
              <div className="flex items-center gap-2 text-[#475467]">
                <ShieldCheck className="w-4 h-4 shrink-0 text-[#02704D]" />
                <span>Quality checked</span>
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-5 flex items-center gap-4">
              <span className="text-[13.5px] font-bold text-[#070A56]">Quantity</span>
              <div className="inline-flex items-center rounded-lg border border-[#D0D5DD] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-1.5 text-[16px] font-bold text-[#070A56] hover:bg-[#F8FAFB]"
                >
                  -
                </button>
                <span className="w-10 text-center text-[14px] font-bold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3.5 py-1.5 text-[16px] font-bold text-[#070A56] hover:bg-[#F8FAFB]"
                >
                  +
                </button>
              </div>
            </div>

            {/* Reseller Profit Margin Box (Core Markaz Function) */}
            <div className="mt-5 rounded-xl border border-[#D1FADF] bg-[#F6FAF8] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#02BC87] hover:shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-bold text-[#070A56]">
                  Reselling to a customer? Add your profit margin
                </span>
                <span className="text-[12px] font-extrabold text-[#02704D] tabular-nums">
                  Profit: PKR {resellerMargin.toLocaleString()}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {[0, 200, 350, 500, 800].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setResellerMargin(m)}
                    className={`rounded-full px-3 py-1 text-[12px] font-bold border transition-colors ${
                      resellerMargin === m
                        ? 'bg-[#070A56] text-white border-[#070A56]'
                        : 'bg-white text-[#475467] border-[#D0D5DD] hover:border-[#02BC87]'
                    }`}
                  >
                    {m === 0 ? 'Self Order' : `+PKR ${m}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => addToCart(product, quantity, resellerMargin)}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-full bg-[#02BC87] px-6 py-3.5 text-[14.5px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                Order Cash on Delivery
              </button>

              <button
                type="button"
                onClick={() => toggleFavorite(product.id)}
                aria-label="Save to favorites"
                className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-4 py-3.5 text-[13.5px] font-bold transition-colors ${
                  isFav
                    ? 'border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]'
                    : 'border-[#D0D5DD] bg-white text-[#475467] hover:border-[#070A56]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                {isFav ? 'Saved' : 'Save'}
              </button>

              <button
                type="button"
                onClick={handleCopyShare}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D0D5DD] bg-white px-4 py-3.5 text-[13.5px] font-bold text-[#070A56] hover:border-[#02BC87] transition-colors"
              >
                {copiedShare ? <Check className="w-4 h-4 text-[#02704D]" /> : <Share2 className="w-4 h-4" />}
                {copiedShare ? 'Copied' : 'Share'}
              </button>
            </div>

            {/* Specifications & Description */}
            <div className="mt-6 rounded-xl border border-[#EAECF0] bg-[#FAF6F0]/50 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="w-4 h-4 text-[#02704D]" />
                <h3 className="text-[13px] font-bold text-[#070A56] uppercase tracking-wide">
                  Product Details & Specifications
                </h3>
              </div>

              {product.brand && (
                <div className="flex items-center justify-between py-1.5 border-b border-[#EAECF0] text-[12.5px]">
                  <span className="text-[#667085]">Brand</span>
                  <span className="font-bold text-[#101828]">{product.brand}</span>
                </div>
              )}

              {product.sku && (
                <div className="flex items-center justify-between py-1.5 border-b border-[#EAECF0] text-[12.5px]">
                  <span className="text-[#667085]">Product Code (SKU)</span>
                  <span className="font-mono font-semibold text-[#101828]">{product.sku}</span>
                </div>
              )}

              {product.description ? (
                <div className="mt-2.5 text-[12.5px] leading-relaxed text-[#344054] whitespace-pre-line">
                  {product.description}
                </div>
              ) : (
                <p className="mt-1 text-[12px] text-[#667085]">
                  Authentic product sourced through Markaz certified suppliers. Covered by 7-day hassle-free returns and COD across Pakistan.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedSlice.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-[19px] font-extrabold text-[#070A56]">
              {isWatch
                ? 'More Watches like this'
                : isMask
                  ? 'More Masks & Accessories like this'
                  : isFootwear
                    ? 'More Shoes & Slippers like this'
                    : isBag
                      ? 'More Handbags & Crossbody Bags like this'
                      : isCosmetic
                        ? 'More Cosmetics & Lip Care like this'
                        : isElectronic
                          ? 'More Electronics & Gaming Accessories like this'
                          : isJewellery
                            ? 'More Jewellery like this'
                            : isApparel
                              ? 'More Clothing & Suits like this'
                              : 'More like this'}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
              {relatedSlice.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.href);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#EAECF0] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_10px_24px_rgba(7,10,86,0.1)]"
                >
                  <div className="aspect-square overflow-hidden bg-[#F5F7FA]">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-2.5">
                    <span className="text-[13.5px] font-extrabold text-[#070A56] tabular-nums">
                      PKR {item.price.toLocaleString()}
                    </span>
                    <p className="mt-1 line-clamp-2 text-[11.5px] text-[#475467]">{item.title}</p>
                    {item.rating && (
                      <span className="mt-1 inline-flex items-center gap-1 text-[10.5px] font-bold text-[#F59E0B]">
                        ★ {item.rating.toFixed(1)}
                      </span>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
