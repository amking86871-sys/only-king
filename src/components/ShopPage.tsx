import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import {
  Heart,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Sun,
  Briefcase,
  Wand2,
  Gift,
  Camera,
  Banknote,
  Truck,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import {
  ALL_PRODUCTS,
  ALL_CATEGORIES,
  CHINA_CATEGORIES,
  HOME_CATEGORIES,
  type MarkazProduct,
} from '../data/markazData';
import { SHOP_DECKS, type ShopDeck, type ShopDeckItem } from '../data/shopDecksData';
import { useStore } from '../context/StoreContext';

const COMBINED_CATALOG: MarkazProduct[] = [
  ...ALL_PRODUCTS,
  ...SHOP_DECKS.flatMap((d) => d.items).filter(
    (item, idx, arr) =>
      arr.findIndex((x) => x.id === item.id) === idx &&
      !ALL_PRODUCTS.some((p) => p.id === item.id)
  ),
];

const HERO_SLIDES = [
  {
    desktopImg: '/home-banners/hero-delivery.jpg',
    mobileImg: '/home-banners/hero-basket-mobile.jpg',
    mobilePos: 'center 45%',
    badge: 'Online shopping in Pakistan',
    headingPrefix: 'Everything you love,',
    headingAccent: 'delivered.',
    subtitle: 'Fashion, beauty, home and more — cash on delivery, fast shipping, easy 7-day returns.',
    isH1: true,
  },
  {
    desktopImg: '/home-banners/hero-products.jpg',
    mobileImg: '/home-banners/hero-products-mobile.jpg',
    mobilePos: 'center 55%',
    badge: 'Best prices in Pakistan',
    headingPrefix: 'Thousands of products, best',
    headingAccent: 'prices.',
    subtitle: 'Shop trusted Pakistani sellers — cash on delivery and easy returns on every order.',
    isH1: false,
  },
  {
    desktopImg: '/home-banners/hero-shopper.jpg',
    mobileImg: '/home-banners/hero-shopper-mobile.jpg',
    mobilePos: 'center 40%',
    badge: 'Shop or earn',
    headingPrefix: 'Buy for yourself — or resell and',
    headingAccent: 'earn.',
    subtitle: "Millions shop on Markaz; thousands also resell. Start with just one — there's no minimum.",
    isH1: false,
  },
];

const SHOP_OCCASIONS = [
  {
    label: 'Eid edit',
    href: "/shop/home-page/Festive%20Collection",
    cls: 'from-[#FFF7E6] to-[#FFEAD0] text-[#7A4A07]',
    icon: Sparkles,
  },
  {
    label: 'Wedding ready',
    href: '/shop/home-page/Jewellery',
    cls: 'from-[#FFE9EF] to-[#FFD3DD] text-[#8A1A3C]',
    icon: Heart,
  },
  {
    label: 'Daily wear',
    href: "/shop/home-page/Women's%20Stitched",
    cls: 'from-[#F0F7FF] to-[#DDEBFF] text-[#0B3A75]',
    icon: Sun,
  },
  {
    label: 'Office looks',
    href: "/shop/home-page/Men's%20Stitched",
    cls: 'from-[#EEF2FF] to-[#DCE3FF] text-[#1E2A78]',
    icon: Briefcase,
  },
  {
    label: 'Glow-up',
    href: '/shop/collections/makeup',
    cls: 'from-[#FCEEFE] to-[#F4D9FA] text-[#6C1F8F]',
    icon: Wand2,
  },
  {
    label: 'Gift mode',
    href: '/shop/home-page/Other/Gift%20Items',
    cls: 'from-[#E8FBF3] to-[#CFF5E2] text-[#0C6C4A]',
    icon: Gift,
  },
];

const SHOP_FAQS = [
  {
    q: 'What is Markaz and how does it work?',
    a: "Markaz is Pakistan's online marketplace — shop millions of products across fashion, beauty, electronics, home and more from thousands of trusted Pakistani sellers. Browse, place your order in Pakistani Rupees, and pay online or cash on delivery. Markaz handles seller payouts, shipping and buyer protection, so you only deal with one party no matter how many sellers your order touches.",
  },
  {
    q: 'Is cash on delivery available on Markaz?',
    a: 'Yes — cash on delivery (COD) is available on Markaz across every major Pakistani city including Karachi, Lahore, Faisalabad, Islamabad, Rawalpindi, Multan, Peshawar and Quetta. You pay in PKR only when the order arrives at your doorstep. No card, no advance payment, no separate seller verification required from your end.',
  },
  {
    q: 'How long does delivery take on Markaz?',
    a: 'Most orders are delivered within 3–5 business days from sellers based in Lahore, Karachi and Faisalabad. Same-city express options are available on selected products. Individual product pages show the live delivery estimate from the seller and the route — always check there for the most accurate window before checkout.',
  },
  {
    q: 'What is the return policy on Markaz orders?',
    a: "Markaz offers a 7-day return window from the day your order is delivered. If the product doesn't match the description, has a defect, or doesn't fit, request a return through your orders page and the seller will arrange a pickup. Refunds are processed back to your original payment method or as Markaz wallet credit, your choice.",
  },
  {
    q: 'Can I become a reseller on Markaz?',
    a: "Yes — alongside shopping for yourself, Markaz lets you resell and earn. Sign up to access reseller pricing, share-to-WhatsApp tools, a profit calculator on every product, and a single-shipment workflow when your customer places an order. There's no minimum order — start with a single item — and no upfront inventory, since you only buy what your customer has already paid for.",
  },
  {
    q: 'Do I need a business registration to sell on Markaz?',
    a: 'No business registration is required to start reselling on Markaz. You can sign up with a Pakistani mobile number, list products to your WhatsApp and social channels using the share tools, and start earning a margin on every order your customers place. Markaz handles the supplier transaction, shipping and customer support behind the scenes.',
  },
];

function ShopCategoryGrid() {
  const { navigate } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) {
      setCanLeft(false);
      setCanRight(false);
      return;
    }
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll]);

  const scrollByDir = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const dist = Math.max(280, el.clientWidth * 0.8);
    el.scrollBy({ left: dir === 'right' ? dist : -dist, behavior: 'smooth' });
  };

  return (
    <section aria-label="Shop by category">
      <div className="flex justify-between items-end gap-3 mb-3 md:mb-4">
        <h2 className="m-0 text-[18px] md:text-[22px] lg:text-[24px] font-semibold tracking-tight text-[#070A56] leading-snug">
          Shop by category
        </h2>
        <a
          href="/shop/categories"
          onClick={(e) => {
            e.preventDefault();
            navigate('/shop/categories');
          }}
          className="inline-flex items-center gap-1 text-[12px] md:text-[13px] font-medium text-[#475467] hover:text-[#02704D] transition shrink-0 whitespace-nowrap"
        >
          See all
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
        </a>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => scrollByDir('left')}
          aria-label="Scroll categories left"
          className={`hidden lg:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full bg-white border border-[#E4E7EC] shadow-md text-[#070A56] hover:border-[#02BC87] hover:text-[#02704D] transition ${
            canLeft ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2.2} />
        </button>

        <div ref={scrollRef} className="overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory">
          <ul
            role="list"
            className="grid grid-rows-2 grid-flow-col auto-cols-max gap-x-2 gap-y-2 md:gap-x-4 md:gap-y-4 px-1 m-0 p-0 list-none"
          >
            {ALL_CATEGORIES.map((cat) => {
              const targetHref = `/shop/home-page/${encodeURIComponent(cat.name)}`;
              return (
                <li key={cat.name} className="snap-start w-[80px] md:w-[92px] lg:w-[110px]">
                  <a
                    href={targetHref}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(targetHref);
                    }}
                    aria-label={`Shop ${cat.name}`}
                    title={cat.name}
                    className="block group w-full"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-full bg-[#F5FBF8] ring-1 ring-transparent transition duration-200 group-hover:scale-[1.06] group-hover:ring-[#02BC87]/40 group-hover:shadow-md">
                      <img
                        src={cat.img}
                        alt={cat.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => scrollByDir('right')}
          aria-label="Scroll categories right"
          className={`hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full bg-white border border-[#E4E7EC] shadow-md text-[#070A56] hover:border-[#02BC87] hover:text-[#02704D] transition ${
            canRight ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronRight className="w-5 h-5" strokeWidth={2.2} />
        </button>
      </div>
    </section>
  );
}

function DeckCard({ item }: { item: ShopDeckItem }) {
  const { navigate, favorites, toggleFavorite } = useStore();
  const isFav = favorites.includes(item.id);
  const [imgError, setImgError] = useState(false);

  const showDiscount = item.oldPrice > item.price || item.discount > 0;
  const savings = item.oldPrice > item.price ? item.oldPrice - item.price : item.priceDrop;

  return (
    <div className="w-[140px] sm:w-[208px] shrink-0" style={{ marginBottom: '4px' }}>
      <div className="group flex flex-col w-[140px] sm:w-[208px]">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#EAECF0] bg-white transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#02BC87] group-hover:shadow-[0_12px_28px_rgba(7,10,86,0.1)]">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(item.id);
            }}
            aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
            className={`absolute top-2 right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border bg-white/95 shadow-sm transition-all duration-200 ${
              isFav
                ? 'border-[#FECDD3] text-[#BE123C]'
                : 'border-[#EAECF0] text-[#475467] hover:text-[#BE123C] hover:scale-105'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
          </button>

          <a
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              navigate(item.href);
            }}
            className="block h-full w-full"
          >
            {imgError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F5FBF8] to-[#EAECF0] p-3 text-center">
                <ShoppingBag className="w-7 h-7 text-[#02BC87]" />
                <span className="mt-2 line-clamp-2 text-[11px] font-medium text-[#475467]">
                  {item.title}
                </span>
              </div>
            ) : (
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            )}
          </a>
        </div>

        <a
          href={item.href}
          onClick={(e) => {
            e.preventDefault();
            navigate(item.href);
          }}
          className="mt-2 block"
        >
          <div className="flex flex-col gap-1 px-1.5">
            <h3
              className="m-0 text-[13px] md:text-[13.5px] leading-[17px] md:leading-[18px] font-medium text-[#1D2939] line-clamp-2 break-words transition-colors group-hover:text-[#02704D]"
              style={{ minHeight: '34px' }}
            >
              {item.title}
            </h3>

            <div className="flex items-baseline flex-wrap gap-x-1.5 gap-y-0">
              <span className="text-[14px] md:text-[15px] font-bold text-[#070A56] tracking-tight tabular-nums">
                PKR {item.price.toLocaleString()}
              </span>
              {showDiscount && item.oldPrice > item.price && (
                <span className="text-[11px] text-[#667085] line-through tabular-nums">
                  {item.oldPrice.toLocaleString()}
                </span>
              )}
            </div>

            {showDiscount && savings > 0 && (
              <span className="text-[10.5px] md:text-[11px] font-semibold text-[#BE123C] tracking-tight tabular-nums">
                Save PKR {savings.toLocaleString()}
              </span>
            )}

            {item.rating !== null && (
              <div className="flex items-center gap-1 text-[11px] text-[#667085] tabular-nums">
                <span className="text-[#F59E0B]">★</span>
                <span className="font-semibold text-[#344054]">{item.rating.toFixed(1)}</span>
              </div>
            )}

            {item.freeDelivery && (
              <span className="inline-flex items-center gap-1 text-[10px] md:text-[11px] font-medium text-[#02BC87]">
                <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-[#02BC87]" />
                Free delivery
              </span>
            )}
          </div>
        </a>
      </div>
    </div>
  );
}

function ProductDeckRow({ deck }: { deck: ShopDeck }) {
  const { navigate } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const deckHref = `/shop/deck/${encodeURIComponent(deck.labelKey)}?labelType=product&label=${encodeURIComponent(deck.label)}`;

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) {
      setCanLeft(false);
      setCanRight(false);
      return;
    }
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll]);

  const scrollByDir = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'right' ? 760 : -760, behavior: 'smooth' });
  };

  return (
    <div className="w-full relative" data-testid="product-deck-container">
      <div className="flex justify-between items-end gap-3 mb-3 md:mb-4">
        <div className="min-w-0">
          <span
            aria-hidden="true"
            className="mb-1.5 block h-[3px] w-7 rounded-full bg-gradient-to-r from-[#02BC87] to-[#5EEAD4]"
          />
          <h2 className="m-0 text-[18px] md:text-[22px] lg:text-[24px] font-semibold tracking-tight text-[#070A56] leading-snug">
            {deck.label}
          </h2>
        </div>
        <a
          href={deckHref}
          onClick={(e) => {
            e.preventDefault();
            navigate(deckHref);
          }}
          className="inline-flex items-center gap-1 text-[12px] md:text-[13px] font-medium text-[#475467] hover:text-[#02704D] transition shrink-0 whitespace-nowrap"
        >
          See all
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
        </a>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => scrollByDir('left')}
          aria-label={`Scroll ${deck.label} left`}
          className={`hidden lg:flex absolute -left-3 top-[135px] -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full bg-white border border-[#E4E7EC] shadow-md text-[#070A56] hover:border-[#02BC87] hover:text-[#02704D] transition ${
            canLeft ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2.2} />
        </button>

        <div ref={scrollRef} className="overflow-x-auto no-scrollbar pb-1">
          <div className="inline-flex flex-row gap-3 items-start justify-start w-max">
            {deck.items.map((item) => (
              <DeckCard key={`${deck.labelKey}-${item.id}`} item={item} />
            ))}

            <a
              href={deckHref}
              onClick={(e) => {
                e.preventDefault();
                navigate(deckHref);
              }}
              aria-label={`See all in ${deck.label}`}
              className="w-[140px] sm:w-[208px] shrink-0 self-stretch flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#02BC87]/40 bg-white text-[#02704D] hover:bg-[#02BC87]/5 hover:border-[#02BC87] transition-all duration-300 hover:-translate-y-1 px-4 py-6 min-h-[200px] sm:min-h-[260px]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#02BC87]/12 text-[#02704D]">
                <ArrowRight className="w-[18px] h-[18px]" strokeWidth={2.2} />
              </span>
              <span className="text-[13px] md:text-[13.5px] font-semibold tracking-tight text-center">
                See all
              </span>
              <span className="text-[11.5px] md:text-[12px] font-medium text-[#475467] text-center line-clamp-2">
                {deck.label}
              </span>
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollByDir('right')}
          aria-label={`Scroll ${deck.label} right`}
          className={`hidden lg:flex absolute -right-3 top-[135px] -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full bg-white border border-[#E4E7EC] shadow-md text-[#070A56] hover:border-[#02BC87] hover:text-[#02704D] transition ${
            canRight ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronRight className="w-5 h-5" strokeWidth={2.2} />
        </button>
      </div>
    </div>
  );
}

function EditorialBlushBanner() {
  const { navigate } = useStore();
  return (
    <section
      aria-label="The looks everyone's reaching for"
      className="relative overflow-hidden rounded-3xl transition-shadow duration-300 hover:shadow-[0_16px_38px_rgba(92,15,31,0.12)]"
      style={{ background: 'linear-gradient(135deg, #FBE9EC 0%, #F4CAD4 60%, #E69FAE 100%)' }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ color: '#5C0F1F' }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg className="absolute inset-0 w-full h-full" style={{ color: 'currentColor', opacity: 0.05 }}>
            <defs>
              <pattern
                id="motif-khatam-editorial-blush"
                x="0"
                y="0"
                width="64"
                height="64"
                patternUnits="userSpaceOnUse"
              >
                <g stroke="currentColor" strokeWidth="0.9" fill="none">
                  <rect x="16" y="16" width="32" height="32" />
                  <rect x="16" y="16" width="32" height="32" transform="rotate(45 32 32)" />
                  <circle cx="32" cy="32" r="1" fill="currentColor" />
                  <circle cx="0" cy="0" r="1" fill="currentColor" />
                  <circle cx="64" cy="0" r="1" fill="currentColor" />
                  <circle cx="0" cy="64" r="1" fill="currentColor" />
                  <circle cx="64" cy="64" r="1" fill="currentColor" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#motif-khatam-editorial-blush)" />
          </svg>
          <svg
            viewBox="0 0 80 80"
            className="absolute top-3 md:top-5 w-[44px] h-[44px] md:w-[56px] md:h-[56px] left-3 md:left-6"
            style={{ color: 'currentColor', opacity: 0.22 }}
          >
            <g stroke="currentColor" strokeWidth="1.4" fill="none">
              <path d="M 16 70 C 6 50 8 22 32 12 C 56 4 66 22 58 42 C 50 60 30 70 16 70 Z" />
              <path d="M 24 56 C 18 44 22 28 36 24 C 48 22 52 32 46 42 C 40 50 30 56 24 56 Z" />
              <circle cx="32" cy="14" r="1.5" fill="currentColor" />
            </g>
          </svg>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="absolute -top-24 -right-20 w-72 h-72 rounded-full opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FFFFFF 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F4CAD4 0%, transparent 70%)', filter: 'blur(70px)' }}
      />

      <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6 px-5 sm:px-7 md:px-10 lg:px-12 py-7 md:py-9 lg:py-11">
        <div className="flex flex-col max-w-[42ch]">
          <span
            className="text-[11px] md:text-[12px] font-medium tracking-tight uppercase text-[#9B1D38]"
            style={{ letterSpacing: '0.02em' }}
          >
            Editor&apos;s pick
          </span>
          <h2 className="m-0 mt-1.5 md:mt-2 font-semibold tracking-tight leading-[1.15] text-[22px] sm:text-[26px] md:text-[30px] lg:text-[34px] text-[#5C0F1F]">
            The looks everyone&apos;s reaching for
          </h2>
          <p className="m-0 mt-2 md:mt-3 text-[13px] md:text-[14.5px] leading-relaxed font-light text-[#73182E]/85">
            Curated favourites across fashion, beauty and home — refreshed weekly.
          </p>
        </div>

        <a
          href="/shop/categories"
          onClick={(e) => {
            e.preventDefault();
            navigate('/shop/categories');
          }}
          className="group inline-flex items-center justify-center gap-1.5 self-start md:self-auto rounded-full px-5 md:px-6 py-2.5 md:py-3 text-[13px] md:text-[14px] font-medium tracking-tight border border-[#5C0F1F]/15 hover:border-[#5C0F1F]/40 text-[#5C0F1F] hover:text-[#9B1D38] bg-white/30 backdrop-blur-sm hover:bg-white/55 transition shrink-0"
        >
          Browse all categories
          <ArrowRight className="w-[15px] h-[15px] transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
        </a>
      </div>
    </section>
  );
}

function EditorialPeachChinaBanner() {
  const { navigate } = useStore();
  return (
    <section
      aria-label="Millions of products. Direct from China."
      className="relative overflow-hidden rounded-3xl transition-shadow duration-300 hover:shadow-[0_16px_38px_rgba(122,58,18,0.14)]"
      style={{ background: 'linear-gradient(135deg, #FFEDD5 0%, #FCC79D 60%, #F4A36A 100%)' }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ color: '#3F1F0A' }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg className="absolute inset-0 w-full h-full" style={{ color: 'currentColor', opacity: 0.1 }}>
            <defs>
              <pattern
                id="motif-seigaiha-editorial-peach"
                x="0"
                y="0"
                width="42"
                height="21"
                patternUnits="userSpaceOnUse"
              >
                <g stroke="currentColor" strokeWidth="0.85" fill="none">
                  <path d="M 0 21 A 21 21 0 0 0 42 21" />
                  <path d="M -21 0 A 21 21 0 0 0 21 0" />
                  <path d="M 21 0 A 21 21 0 0 0 63 0" />
                  <path d="M 8.4 21 A 12.6 12.6 0 0 0 33.6 21" opacity="0.7" />
                  <path d="M -12.6 0 A 12.6 12.6 0 0 0 12.6 0" opacity="0.7" />
                  <path d="M 29.4 0 A 12.6 12.6 0 0 0 54.6 0" opacity="0.7" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#motif-seigaiha-editorial-peach)" />
          </svg>
          <svg
            viewBox="0 0 220 200"
            className="absolute top-1/2 -translate-y-1/2 w-[200px] h-[180px] md:w-[300px] md:h-[270px] right-[-50px] md:right-[-40px]"
            style={{ color: 'currentColor', opacity: 0.14 }}
          >
            <g stroke="currentColor" strokeWidth="1.4" fill="none">
              <path d="M 30 130 C 18 120 18 100 32 92 C 22 78 32 58 50 60 C 56 42 80 38 92 52 C 100 36 130 36 138 54 C 156 46 178 60 178 80 C 196 84 200 110 184 120 C 196 132 184 152 164 148 C 156 162 128 162 120 148 C 110 162 80 162 72 148 C 56 156 36 144 30 130 Z" />
              <path d="M 100 100 C 85 95 80 110 92 118 C 105 124 118 112 112 100 C 108 92 95 92 92 100" />
              <circle cx="105" cy="100" r="2" fill="currentColor" />
              <circle cx="60" cy="125" r="3" />
              <circle cx="155" cy="125" r="3" />
            </g>
          </svg>
          <svg
            viewBox="0 0 80 80"
            className="absolute top-3 md:top-5 w-[40px] h-[40px] md:w-[52px] md:h-[52px] left-3 md:left-6"
            style={{ color: 'currentColor', opacity: 0.16 }}
          >
            <g stroke="currentColor" strokeWidth="1.5" fill="none">
              <circle cx="40" cy="26" r="10" />
              <circle cx="53.31" cy="35.67" r="10" />
              <circle cx="48.23" cy="51.33" r="10" />
              <circle cx="31.77" cy="51.33" r="10" />
              <circle cx="26.69" cy="35.67" r="10" />
              <circle cx="40" cy="40" r="2.5" fill="currentColor" />
            </g>
          </svg>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="absolute -top-24 -right-20 w-72 h-72 rounded-full opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FFFFFF 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FFD7AF 0%, transparent 70%)', filter: 'blur(70px)' }}
      />

      <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6 px-5 sm:px-7 md:px-10 lg:px-12 py-7 md:py-9 lg:py-11">
        <div className="flex flex-col max-w-[42ch]">
          <span
            className="text-[11px] md:text-[12px] font-medium tracking-tight uppercase text-[#7A3A12]"
            style={{ letterSpacing: '0.02em' }}
          >
            Shop from China
          </span>
          <h2 className="m-0 mt-1.5 md:mt-2 font-semibold tracking-tight leading-[1.15] text-[22px] sm:text-[26px] md:text-[30px] lg:text-[34px] text-[#3F1F0A]">
            Millions of products. Direct from China.
          </h2>
          <p className="m-0 mt-2 md:mt-3 text-[13px] md:text-[14.5px] leading-relaxed font-light text-[#5C2C0E]/85">
            Image search, buy just one, and door-to-door delivery across Pakistan.
          </p>
        </div>

        <a
          href="/china"
          onClick={(e) => {
            e.preventDefault();
            navigate('/china');
          }}
          className="group inline-flex items-center justify-center gap-1.5 self-start md:self-auto rounded-full px-5 md:px-6 py-2.5 md:py-3 text-[13px] md:text-[14px] font-medium tracking-tight border border-[#3F1F0A]/15 hover:border-[#3F1F0A]/40 text-[#3F1F0A] hover:text-[#7A3A12] bg-white/30 backdrop-blur-sm hover:bg-white/55 transition shrink-0"
        >
          Open Markaz China
          <ArrowRight className="w-[15px] h-[15px] transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
        </a>
      </div>
    </section>
  );
}

function ShopStorefrontHome() {
  const { navigate } = useStore();
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  const onNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <main className="bg-[#FAF6F0] min-h-screen">
      {/* Top Hero + Categories + Occasions + Bento + Decks */}
      <div className="mx-auto w-full max-w-[1280px] px-3 sm:px-6 lg:px-8 pt-2 md:pt-3">
        {/* HERO BENTO */}
        <section aria-label="Featured stores">
          <div className="grid gap-2.5 md:gap-3 lg:gap-4 lg:grid-cols-[2fr_1fr] lg:rounded-3xl lg:overflow-hidden">
            {/* Left 2fr Rotating Hero */}
            <div className="relative overflow-hidden lg:rounded-none rounded-3xl text-white grain-overlay bg-[#0B2B22]">
              {HERO_SLIDES.map((slide, idx) => (
                <picture key={slide.desktopImg}>
                  <source media="(max-width: 767px)" srcSet={slide.mobileImg} />
                  <img
                    src={slide.desktopImg}
                    alt=""
                    draggable={false}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: undefined }}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                      heroIdx === idx ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </picture>
              ))}

              <span
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(4,33,26,0.82) 0%, rgba(4,33,26,0.55) 38%, rgba(4,33,26,0.12) 68%, rgba(4,33,26,0) 100%)',
                }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-12 pointer-events-none"
                style={{
                  background: 'linear-gradient(0deg, rgba(4,33,26,0.55) 0%, rgba(4,33,26,0) 100%)',
                }}
              />

              <div className="relative aspect-[16/5.5] sm:aspect-[16/4.2] lg:aspect-[16/4]">
                <div className="relative w-full h-full">
                  {HERO_SLIDES.map((slide, idx) => {
                    const active = heroIdx === idx;
                    return (
                      <div
                        key={slide.badge}
                        aria-hidden={!active}
                        className={`absolute inset-0 flex flex-col justify-center px-5 sm:px-8 md:px-10 lg:px-12 py-3.5 md:py-5 transition-opacity duration-700 ${
                          active ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-white/12 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[10px] md:text-[11px] font-medium text-white/95 mb-2 md:mb-2.5 tracking-tight">
                          <Sparkles className="w-[11px] h-[11px]" strokeWidth={2} />
                          {slide.badge}
                        </span>

                        {slide.isH1 ? (
                          <h1 className="m-0 text-white font-semibold tracking-tight text-[18px] sm:text-[22px] md:text-[26px] lg:text-[31px] leading-[1.1] max-w-[20ch]">
                            {slide.headingPrefix}{' '}
                            <span className="text-gradient-kinetic">{slide.headingAccent}</span>
                          </h1>
                        ) : (
                          <h2 className="m-0 text-white font-semibold tracking-tight text-[18px] sm:text-[22px] md:text-[26px] lg:text-[31px] leading-[1.1] max-w-[20ch]">
                            {slide.headingPrefix}{' '}
                            <span className="text-gradient-kinetic">{slide.headingAccent}</span>
                          </h2>
                        )}

                        <p className="sr-only lg:not-sr-only lg:mt-2.5 lg:max-w-[44ch] lg:text-[14px] lg:font-light lg:leading-relaxed lg:text-white/80">
                          {slide.subtitle}
                        </p>
                      </div>
                    );
                  })}

                  <div className="absolute bottom-1.5 md:bottom-2.5 right-3 sm:right-6 md:right-8 lg:right-10 flex items-center z-10">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.badge}
                        type="button"
                        onClick={() => setHeroIdx(idx)}
                        aria-label={`Show message ${idx + 1} of ${HERO_SLIDES.length}`}
                        aria-current={heroIdx === idx ? 'true' : 'false'}
                        className="group inline-flex items-center justify-center h-6 w-6 -mx-0.5 cursor-pointer"
                      >
                        <span
                          className={`block h-1 rounded-full transition-all ${
                            heroIdx === idx
                              ? 'w-6 bg-white/85'
                              : 'w-1.5 bg-white/45 group-hover:bg-white/65'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 1fr Stacked Entry Cards */}
            <div className="grid grid-cols-2 gap-2.5 md:gap-3 lg:grid-cols-1 lg:grid-rows-2">
              <div className="relative overflow-hidden rounded-3xl lg:rounded-none ring-1 ring-[#02704D]/25 bg-[#F3F0E4] transition-transform duration-300 hover:shadow-md">
                <img
                  src="/home-banners/pakistan-entry.jpg"
                  alt=""
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-right"
                />
                <span
                  aria-hidden="true"
                  className="md:hidden absolute inset-y-0 left-0 w-[72%] pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(243,240,228,0.96) 45%, rgba(243,240,228,0) 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute inset-y-0 left-0 w-3/5 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(243,240,228,0.85) 0%, rgba(243,240,228,0) 100%)',
                  }}
                />
                <div className="relative aspect-[16/6] lg:aspect-auto lg:h-full flex flex-col justify-between p-3 md:p-4">
                  <span className="self-start inline-flex items-center gap-1.5 rounded-full bg-white/75 backdrop-blur-sm border border-[#02704D]/30 px-2 py-0.5 text-[10px] md:text-[11px] font-semibold text-[#02704D] tracking-tight">
                    <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-[#02BC87]" />
                    You&apos;re here
                  </span>
                  <p className="m-0 text-[#14532D] font-semibold tracking-tight leading-tight text-[13px] md:text-[18px]">
                    Shop from Pakistan
                  </p>
                </div>
              </div>

              <a
                href="/china"
                onClick={(e) => onNav(e, '/china')}
                aria-label="Shop from China"
                className="group relative block overflow-hidden rounded-3xl lg:rounded-none ring-1 ring-black/5 bg-[#F9EFE2] transition-all duration-200 hover:ring-[#B42318]/30 hover:shadow-md active:scale-[0.98]"
              >
                <img
                  src="/home-banners/china-entry.jpg"
                  alt=""
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="md:hidden absolute inset-y-0 left-0 w-[72%] pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(249,239,226,0.96) 45%, rgba(249,239,226,0) 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute inset-y-0 left-0 w-3/5 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(249,239,226,0.85) 0%, rgba(249,239,226,0) 100%)',
                  }}
                />
                <div className="relative aspect-[16/6] lg:aspect-auto lg:h-full flex flex-col justify-end p-3 md:p-4">
                  <p className="m-0 inline-flex items-center gap-1 md:gap-1.5 text-[#7A271A] font-semibold tracking-tight leading-tight text-[13px] md:text-[18px]">
                    Shop from China
                    <ArrowRight
                      className="w-[15px] h-[15px] md:w-[17px] md:h-[17px] shrink-0 text-[#B42318] transition-transform group-hover:translate-x-1"
                      strokeWidth={2.2}
                    />
                  </p>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* SHOP BY CATEGORY */}
        <div className="mt-5 md:mt-7 rounded-3xl bg-white border border-[#EAECF0] px-4 sm:px-6 md:px-7 pt-6 pb-4 md:pt-8 md:pb-5">
          <ShopCategoryGrid />
        </div>

        {/* SHOP BY OCCASION */}
        <section aria-label="Shop by occasion" className="mt-7 md:mt-10">
          <div className="flex items-end justify-between gap-3 mb-3 md:mb-4">
            <h2 className="m-0 text-[18px] md:text-[22px] lg:text-[24px] font-semibold tracking-tight text-[#070A56] leading-snug">
              Shop by occasion
            </h2>
            <p className="m-0 hidden sm:block text-[12.5px] md:text-[13px] text-[#475467] shrink-0">
              Pick a vibe, we&apos;ll do the curating.
            </p>
          </div>

          <div className="-mx-3 sm:mx-0">
            <div className="overflow-x-auto no-scrollbar pl-3 sm:pl-0 pr-3 sm:pr-0">
              <ul
                role="list"
                className="inline-flex flex-row gap-2.5 md:gap-3 items-stretch w-max sm:w-auto sm:flex-wrap m-0 p-0 list-none"
              >
                {SHOP_OCCASIONS.map((occ) => {
                  const Icon = occ.icon;
                  return (
                    <li key={occ.label} className="shrink-0">
                      <a
                        href={occ.href}
                        onClick={(e) => onNav(e, occ.href)}
                        className={`group inline-flex items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r ${occ.cls} px-3.5 py-2 md:px-4 md:py-2.5 text-[13px] md:text-[13.5px] font-semibold tracking-tight shadow-[0_1px_0_rgba(7,10,86,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
                      >
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/70">
                          <Icon className="w-[13px] h-[13px]" strokeWidth={2.2} />
                        </span>
                        {occ.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* FEATURED COLLECTIONS BENTO */}
        <div className="mt-10 md:mt-14">
          <section aria-label="Featured collections">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[120px] md:auto-rows-[132px]">
              {/* Big Unstitched 3-image crossfade tile */}
              <a
                href="/shop/home-page/Women's%20Unstitched"
                onClick={(e) => onNav(e, "/shop/home-page/Women's%20Unstitched")}
                className="group relative col-span-2 row-span-3 overflow-hidden rounded-3xl text-white bg-[#375A4B] transition-shadow duration-300 hover:shadow-[0_16px_36px_rgba(7,10,86,0.16)]"
              >
                <img
                  src="/home-banners/bento-suits-1.jpg"
                  alt=""
                  draggable={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ animationDelay: '0s' }}
                  className="mkz-tile-slide absolute inset-0 h-full w-full object-cover object-[65%_20%] opacity-100 transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <img
                  src="/home-banners/bento-suits-2.jpg"
                  alt=""
                  draggable={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ animationDelay: '-10s' }}
                  className="mkz-tile-slide absolute inset-0 h-full w-full object-cover object-[65%_20%] opacity-0 transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <img
                  src="/home-banners/bento-suits-3.jpg"
                  alt=""
                  draggable={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ animationDelay: '-5s' }}
                  className="mkz-tile-slide absolute inset-0 h-full w-full object-cover object-[65%_20%] opacity-0 transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-3/5 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(0deg, rgba(9,20,16,0.78) 0%, rgba(9,20,16,0.45) 40%, rgba(9,20,16,0) 100%)',
                  }}
                />
                <div className="relative flex h-full flex-col justify-end p-6">
                  <span className="mb-2 inline-flex items-center gap-1.5 self-start rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-2.5 py-1 text-[10.5px] font-medium">
                    <Sparkles className="w-[11px] h-[11px]" strokeWidth={2} />
                    Editor&apos;s pick
                  </span>
                  <p className="m-0 text-[26px] md:text-[34px] font-semibold tracking-tight leading-[1.05] max-w-[12ch]">
                    Unstitched, <span className="text-gradient-kinetic">unmatched.</span>
                  </p>
                  <p className="m-0 mt-2 text-[13px] text-white/80 max-w-[30ch]">
                    Lawn, khaddar and chiffon from trusted sellers.
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold">
                    Browse suits
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                  </span>
                </div>
              </a>

              {/* 4 Square Category Tiles */}
              {[
                { name: 'Cosmetics', img: '/home-banners/cat-cosmetics.jpg', href: '/shop/home-page/Cosmetics' },
                { name: 'Jewellery', img: '/home-banners/cat-jewellery.jpg', href: '/shop/home-page/Jewellery' },
                { name: 'Shoes', img: '/home-banners/cat-shoes.jpg', href: '/shop/home-page/Shoes' },
                { name: 'Electronics', img: '/home-banners/cat-electronics.jpg', href: '/shop/home-page/Electronics' },
              ].map((tile) => (
                <a
                  key={tile.name}
                  href={tile.href}
                  onClick={(e) => onNav(e, tile.href)}
                  className="group relative overflow-hidden rounded-3xl border border-[#EAECF0] bg-[#F7F5F1] hover:border-[#02BC87] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <img
                    src={tile.img}
                    alt=""
                    draggable={false}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  <div className="relative flex h-full flex-col justify-center p-4">
                    <p className="m-0 text-[13px] md:text-[14px] font-semibold tracking-tight text-[#070A56] leading-tight">
                      {tile.name}
                    </p>
                    <span className="text-[11px] font-medium text-[#02704D]">Shop now</span>
                  </div>
                </a>
              ))}

              {/* Factory-direct from China 2-col tile */}
              <a
                href="/china"
                onClick={(e) => onNav(e, '/china')}
                className="group relative col-span-2 overflow-hidden rounded-3xl bg-[#EDF2EA] border border-[#EAECF0] hover:border-[#02BC87] transition-all duration-300 hover:shadow-md"
              >
                <img
                  src="/home-banners/china-tile-1.jpg"
                  alt=""
                  draggable={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ animationDelay: '0s' }}
                  className="mkz-tile-slide absolute inset-0 h-full w-full object-cover object-right opacity-100 transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <img
                  src="/home-banners/china-tile-2.jpg"
                  alt=""
                  draggable={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ animationDelay: '-10s' }}
                  className="mkz-tile-slide absolute inset-0 h-full w-full object-cover object-right opacity-0 transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <img
                  src="/home-banners/china-tile-3.jpg"
                  alt=""
                  draggable={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ animationDelay: '-5s' }}
                  className="mkz-tile-slide absolute inset-0 h-full w-full object-cover object-right opacity-0 transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-2/3 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(250,250,248,0.82) 0%, rgba(250,250,248,0.35) 60%, rgba(250,250,248,0) 100%)',
                  }}
                />
                <div className="relative flex h-full flex-col justify-center p-6 text-[#1D2939]">
                  <p className="m-0 text-[17px] md:text-[19px] font-semibold tracking-tight">
                    Factory-direct from China
                  </p>
                  <p className="m-0 mt-0.5 text-[12.5px] text-[#1D2939]/75">
                    Buy just one — door-to-door across Pakistan.
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B42318]">
                    Explore Markaz China
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                  </span>
                </div>
              </a>

              {/* Snap it. Find it. Visual Search full-width tile */}
              <a
                href="/shop/search?image=1"
                onClick={(e) => onNav(e, '/shop/search?image=1')}
                className="group relative col-span-2 md:col-span-4 overflow-hidden rounded-3xl text-white transition-all duration-300 hover:shadow-[0_14px_34px_rgba(7,10,86,0.25)]"
                style={{ background: 'linear-gradient(100deg, #0B0F3A 0%, #123B5C 60%, #02BC87 140%)' }}
              >
                <div className="relative flex h-full items-center justify-between p-6">
                  <div>
                    <p className="m-0 text-[17px] md:text-[20px] font-semibold tracking-tight">
                      Snap it. <span className="text-gradient-kinetic">Find it.</span>
                    </p>
                    <p className="m-0 mt-1 text-[12.5px] text-white/70">
                      Search the catalogue with your camera — AI visual search.
                    </p>
                  </div>
                  <span className="ai-glow-ring inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 transition-transform duration-300 group-hover:scale-110">
                    <Camera className="w-5 h-5" strokeWidth={2} />
                  </span>
                </div>
              </a>
            </div>
          </section>
        </div>

        {/* 15 CURATED PRODUCT DECKS + 2 EDITORIAL SPOTLIGHTS */}
        <div className="flex flex-col gap-10 md:gap-14 mt-10 md:mt-14">
          {SHOP_DECKS.map((deck, idx) => (
            <React.Fragment key={deck.labelKey + idx}>
              <ProductDeckRow deck={deck} />
              {idx === 1 && <EditorialBlushBanner />}
              {idx === 4 && <EditorialPeachChinaBanner />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* FULL-WIDTH WHY SHOP ON MARKAZ SECTION */}
      <div className="mt-10 md:mt-14">
        <section
          aria-label="Why shop on Markaz"
          className="relative overflow-hidden grain-overlay"
          style={{ background: 'radial-gradient(120% 160% at 80% -10%, #10206E 0%, #070A56 60%)' }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-[0.2em] left-1/2 -translate-x-1/2 whitespace-nowrap font-bold tracking-tight leading-none text-white opacity-[0.05] text-[22vw] md:text-[14vw]"
          >
            Markaz
          </span>

          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden text-white">
            <svg className="absolute inset-0 w-full h-full" style={{ color: 'currentColor', opacity: 0.08 }}>
              <defs>
                <pattern
                  id="motif-khatam-home-dark-band"
                  x="0"
                  y="0"
                  width="64"
                  height="64"
                  patternUnits="userSpaceOnUse"
                >
                  <g stroke="currentColor" strokeWidth="0.9" fill="none">
                    <rect x="16" y="16" width="32" height="32" />
                    <rect x="16" y="16" width="32" height="32" transform="rotate(45 32 32)" />
                    <circle cx="32" cy="32" r="1" fill="currentColor" />
                    <circle cx="0" cy="0" r="1" fill="currentColor" />
                    <circle cx="64" cy="0" r="1" fill="currentColor" />
                    <circle cx="0" cy="64" r="1" fill="currentColor" />
                    <circle cx="64" cy="64" r="1" fill="currentColor" />
                  </g>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#motif-khatam-home-dark-band)" />
            </svg>

            <svg
              viewBox="0 0 200 200"
              className="absolute top-1/2 -translate-y-1/2 w-[200px] h-[200px] md:w-[280px] md:h-[280px] right-[-40px] md:right-[-30px]"
              style={{ color: 'currentColor', opacity: 0.1 }}
            >
              <g stroke="currentColor" strokeWidth="1.2" fill="none">
                <rect x="40" y="40" width="120" height="120" />
                <rect x="40" y="40" width="120" height="120" transform="rotate(45 100 100)" />
                <circle cx="100" cy="100" r="42" />
                <circle cx="100" cy="100" r="28" />
                <circle cx="100" cy="100" r="14" />
                <circle cx="100" cy="100" r="2.5" fill="currentColor" />
                <line x1="100" y1="58" x2="100" y2="142" />
                <line x1="58" y1="100" x2="142" y2="100" />
              </g>
            </svg>

            <svg
              viewBox="0 0 80 80"
              className="absolute top-3 md:top-5 w-[44px] h-[44px] md:w-[56px] md:h-[56px] left-3 md:left-6"
              style={{ color: 'currentColor', opacity: 0.12 }}
            >
              <g stroke="currentColor" strokeWidth="1.4" fill="none">
                <path d="M 16 70 C 6 50 8 22 32 12 C 56 4 66 22 58 42 C 50 60 30 70 16 70 Z" />
                <path d="M 24 56 C 18 44 22 28 36 24 C 48 22 52 32 46 42 C 40 50 30 56 24 56 Z" />
                <circle cx="32" cy="14" r="1.5" fill="currentColor" />
              </g>
            </svg>
          </div>

          <div className="relative mx-auto max-w-[1280px] px-3 sm:px-6 lg:px-8 py-12 md:py-16">
            <span
              aria-hidden="true"
              className="mb-2 block h-[3px] w-7 rounded-full bg-gradient-to-r from-[#02BC87] to-[#5EEAD4]"
            />
            <h2 className="m-0 text-white text-[22px] md:text-[30px] font-semibold tracking-tight max-w-[24ch]">
              Built for Pakistan. <span className="text-gradient-kinetic">Trusted nationwide.</span>
            </h2>

            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  icon: Banknote,
                  title: 'Cash on delivery',
                  desc: 'Pay when it arrives — every city in Pakistan',
                },
                {
                  icon: Truck,
                  title: 'Fast delivery',
                  desc: '3–5 day shipping nationwide',
                },
                {
                  icon: ShieldCheck,
                  title: 'Secure payment',
                  desc: 'Your data protected on every order',
                },
                {
                  icon: RotateCcw,
                  title: '7-day returns',
                  desc: 'Easy returns on every order',
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md px-4 py-4 md:px-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.12]"
                  >
                    <Icon className="w-[18px] h-[18px] text-[#5EEAD4]" strokeWidth={2} />
                    <p className="m-0 mt-2 text-[13px] md:text-[14px] font-semibold text-white tracking-tight">
                      {card.title}
                    </p>
                    <p className="m-0 mt-0.5 text-[11.5px] md:text-[12px] text-white/65 leading-snug">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* FAQ SECTION */}
      <div className="mx-auto w-full max-w-[1280px] px-3 sm:px-6 lg:px-8 pb-12 md:pb-16">
        <section
          aria-labelledby="shop-home-faq-heading"
          className="mt-10 md:mt-14 rounded-3xl bg-white border border-[#EAECF0] px-5 sm:px-6 md:px-8 py-6 md:py-8"
        >
          <h2
            id="shop-home-faq-heading"
            className="m-0 text-[20px] md:text-[24px] font-semibold tracking-tight text-[#070A56] leading-snug"
          >
            Markaz — common questions
          </h2>
          <p className="m-0 mt-2 text-[13.5px] md:text-[14.5px] text-[#667085] leading-relaxed max-w-[64ch]">
            Everything Pakistani shoppers ask before their first Markaz order. Tap a question to expand.
          </p>

          <div className="mt-4 md:mt-5 divide-y divide-[#EAECF0]">
            {SHOP_FAQS.map((faq) => (
              <details key={faq.q} className="group py-3 md:py-4 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-start justify-between gap-3 list-none">
                  <span className="text-[14.5px] md:text-[15.5px] font-medium text-[#070A56] leading-snug">
                    {faq.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center text-[#98A2B3] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mb-0 mt-2 text-[13.5px] md:text-[14.5px] text-[#475467] leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export function ShopPage({
  mode,
  param,
}: {
  mode: 'shop' | 'china' | 'categories' | 'deals' | 'search' | 'category' | 'deck';
  param?: string;
}) {
  const { navigate, addToCart, favorites, toggleFavorite } = useStore();
  const urlParams = new URLSearchParams(window.location.search);
  const initialQuery = urlParams.get('q') || '';
  const isImageSearch = urlParams.get('image') === '1';
  const deckLabelParam = urlParams.get('label') || '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    mode === 'category' && param ? decodeURIComponent(param) : 'All'
  );
  const [originFilter, setOriginFilter] = useState<'all' | 'pakistan' | 'china'>(
    mode === 'china' ? 'china' : 'all'
  );
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  useEffect(() => {
    if (mode === 'category' && param) {
      setSelectedCategory(decodeURIComponent(param));
    } else if (mode !== 'category') {
      setSelectedCategory('All');
    }
  }, [mode, param]);

  const activeDeck = useMemo(() => {
    if (mode !== 'deck' || !param) return null;
    const decoded = decodeURIComponent(param);
    return (
      SHOP_DECKS.find(
        (d) =>
          d.labelKey === decoded ||
          d.label.trim().toLowerCase() === deckLabelParam.trim().toLowerCase()
      ) || null
    );
  }, [mode, param, deckLabelParam]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sourceList = activeDeck ? activeDeck.items : COMBINED_CATALOG;
    let list = sourceList.filter((p) => {
      if (originFilter !== 'all' && p.origin !== originFilter) return false;
      if (selectedCategory !== 'All' && !activeDeck) {
        const catLow = selectedCategory.toLowerCase();
        const catKeyword = catLow.split("'")[0].trim();
        const wordRegex = new RegExp(`\\b${catKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
        const matchesCat =
          p.category.toLowerCase() === catLow ||
          p.category.toLowerCase().startsWith(catLow) ||
          wordRegex.test(p.title);
        if (!matchesCat && mode !== 'deals') return false;
      }
      if (mode === 'deals' && p.price > 2800) return false;
      if (q) {
        const inTitle = p.title.toLowerCase().includes(q);
        const inCat = p.category.toLowerCase().includes(q);
        if (!inTitle && !inCat) return false;
      }
      return true;
    });

    if (list.length === 0 && selectedCategory !== 'All' && !q) {
      list = sourceList.filter((p) => (originFilter === 'all' ? true : p.origin === originFilter));
    }

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [query, selectedCategory, originFilter, sortBy, mode, activeDeck]);

  // Render exact 1:1 markaz.app/shop landing storefront for /shop
  if (mode === 'shop') {
    return <ShopStorefrontHome />;
  }

  if (mode === 'categories') {
    return (
      <main className="bg-[#FAF6F0]/40 min-h-screen">
        <div className="mx-auto max-w-[1200px] px-5 py-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="mb-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#02704D] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Markaz Shop
              </button>
              <h1 className="text-[26px] font-extrabold tracking-tight text-[#070A56]">
                Shop by category
              </h1>
              <p className="text-[14px] text-[#667085]">
                Explore {ALL_CATEGORIES.length} local categories across fashion, beauty, home & electronics
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
            {ALL_CATEGORIES.map((cat) => {
              const targetHref = `/shop/home-page/${encodeURIComponent(cat.name)}`;
              return (
                <a
                  key={cat.name}
                  href={targetHref}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(targetHref);
                  }}
                  className="group flex flex-col items-center rounded-2xl border border-[#EAECF0] bg-white p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.09)]"
                >
                  <span className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-[#EAECF0] bg-[#F5FBF8] transition-all duration-300 group-hover:border-[#02BC87] group-hover:shadow-md">
                    <img
                      src={cat.img}
                      alt={cat.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain p-1 transition-transform duration-300 ease-out group-hover:scale-110"
                    />
                  </span>
                  <span className="mt-3 text-[13px] font-bold text-[#070A56] transition-colors group-hover:text-[#02704D]">
                    {cat.name}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </main>
    );
  }

  const pageTitle =
    mode === 'china'
      ? 'Markaz China — Factory Prices, Delivered to Pakistan'
      : mode === 'deals'
        ? "Today's Deals — Best Value Picks"
        : mode === 'deck'
          ? activeDeck?.label || deckLabelParam || 'Featured Collection'
          : mode === 'search'
            ? isImageSearch
              ? 'Visual Camera Search — Find Any Product'
              : query
                ? `Search results for "${query}"`
                : 'Search all products'
            : selectedCategory !== 'All'
              ? selectedCategory
              : 'Shop from Pakistan — Cash on Delivery';

  return (
    <main className="bg-white min-h-screen">
      <section
        className={
          mode === 'china'
            ? 'bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_65%)] text-white py-8'
            : 'bg-[#FAF6F0] border-b border-[#EAECF0] py-7'
        }
      >
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className={`mb-2 inline-flex items-center gap-1.5 text-[12.5px] font-semibold hover:underline ${
                  mode === 'china' ? 'text-[#8FF82E]' : 'text-[#02704D]'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop home
              </button>
              <span
                className={`block text-[12px] font-bold uppercase tracking-wide ${
                  mode === 'china' ? 'text-[#8FF82E]' : 'text-[#02704D]'
                }`}
              >
                {mode === 'china'
                  ? '🇨🇳 Factory-direct · Customs & freight handled · ~10–17 days'
                  : '🇵🇰 Verified Pakistani sellers · 3–5 day COD delivery · 7-day returns'}
              </span>
              <h1
                className={`mt-1 text-[24px] md:text-[30px] font-extrabold tracking-tight ${
                  mode === 'china' ? 'text-white' : 'text-[#070A56]'
                }`}
              >
                {pageTitle}
              </h1>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                navigate(query.trim() ? `/shop/search?q=${encodeURIComponent(query.trim())}` : '/shop/search');
              }}
              className="flex w-full md:w-[380px] items-stretch overflow-hidden rounded-full border border-[#D0D5DD] bg-white"
            >
              <span className="flex items-center pl-4 text-[#98A2B3]">
                {isImageSearch ? <Camera className="w-4 h-4 text-[#02BC87]" /> : <Search className="w-4 h-4" />}
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isImageSearch ? 'Describe or search product...' : 'Search products, brands...'}
                className="min-w-0 flex-1 px-3 py-2.5 text-[14px] text-[#1D2939] outline-none"
              />
              <button
                type="submit"
                className="bg-[#02BC87] px-5 text-[13px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
              >
                Search
              </button>
            </form>
          </div>

          {mode === 'china' && CHINA_CATEGORIES.length > 0 && (
            <div className="mt-6 flex gap-3 overflow-x-auto pb-1 no-scrollbar">
              {CHINA_CATEGORIES.map((cc) => (
                <button
                  key={cc.href}
                  type="button"
                  onClick={() => setQuery(cc.name.split('&')[0].trim())}
                  className="group flex shrink-0 items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-left text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/20 hover:shadow-lg"
                >
                  <img
                    src={cc.img}
                    alt={cc.name}
                    referrerPolicy="no-referrer"
                    className="h-9 w-9 rounded-lg object-cover bg-white transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="text-[12.5px] font-semibold whitespace-nowrap">{cc.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 py-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          {!activeDeck && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar max-w-full">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold border transition-colors ${
                  selectedCategory === 'All'
                    ? 'bg-[#070A56] text-white border-[#070A56]'
                    : 'bg-white text-[#475467] border-[#E4E7EC] hover:border-[#02BC87]'
                }`}
              >
                All ({COMBINED_CATALOG.length})
              </button>
              {HOME_CATEGORIES.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedCategory(c.name)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold border transition-colors ${
                    selectedCategory === c.name
                      ? 'bg-[#070A56] text-white border-[#070A56]'
                      : 'bg-white text-[#475467] border-[#E4E7EC] hover:border-[#02BC87]'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2.5 ml-auto">
            <div className="inline-flex items-center rounded-lg border border-[#E4E7EC] bg-white p-0.5 text-[12px]">
              {(['all', 'pakistan', 'china'] as const).map((orig) => (
                <button
                  key={orig}
                  type="button"
                  onClick={() => setOriginFilter(orig)}
                  className={`rounded-md px-2.5 py-1 font-semibold capitalize transition-colors ${
                    originFilter === orig
                      ? 'bg-[#02BC87] text-[#070A56]'
                      : 'text-[#667085] hover:text-[#101828]'
                  }`}
                >
                  {orig === 'all' ? 'All Sources' : orig}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E7EC] bg-white px-2.5 py-1.5 text-[12.5px] text-[#475467]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
                aria-label="Sort products"
                className="bg-transparent font-semibold text-[#070A56] outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <p className="mb-4 text-[13px] text-[#667085]">
          Showing <b className="text-[#070A56] tabular-nums">{filteredProducts.length}</b> products
        </p>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] py-14 text-center">
            <p className="text-[16px] font-bold text-[#070A56]">No matching products found</p>
            <p className="mt-1 text-[13.5px] text-[#667085]">
              Try clearing your search or switching category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
                setOriginFilter('all');
              }}
              className="mt-4 rounded-full bg-[#070A56] px-5 py-2 text-[13px] font-bold text-white"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filteredProducts.map((product: MarkazProduct) => {
              const isFav = favorites.includes(product.id);
              return (
                <div
                  key={product.id + product.title}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAECF0] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.1)]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFavorite(product.id)}
                    aria-label="Toggle favorite"
                    className={`absolute top-2.5 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border bg-white/95 shadow-sm transition-colors ${
                      isFav
                        ? 'border-[#FECDD3] text-[#BE123C]'
                        : 'border-[#EAECF0] text-[#475467] hover:text-[#BE123C]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                  </button>

                  <a
                    href={product.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(product.href);
                    }}
                    className="block flex-1"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F7FA]">
                      <img
                        src={product.img}
                        alt={product.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="line-clamp-2 min-h-[34px] text-[13px] font-medium leading-[1.3] text-[#1D2939]">
                        {product.title}
                      </h3>
                      <div className="mt-1.5 flex items-baseline justify-between gap-2">
                        <span className="text-[15px] font-extrabold text-[#070A56] tabular-nums">
                          PKR {product.price.toLocaleString()}
                        </span>
                        {product.rating !== null && (
                          <span className="text-[11px] font-semibold text-[#F59E0B] tabular-nums">
                            ★ {product.rating.toFixed(1)}
                          </span>
                        )}
                      </div>
                    </div>
                  </a>

                  <div className="px-3 pb-3 pt-0">
                    <button
                      type="button"
                      onClick={() => addToCart(product, 1)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#F6FAF8] border border-[#D1FADF] py-2 text-[12px] font-bold text-[#02704D] hover:bg-[#02BC87] hover:text-[#070A56] hover:border-[#02BC87] transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
