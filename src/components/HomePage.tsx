import React, { useState, useRef } from 'react';
import {
  HOME_CATEGORIES,
  HOME_OCCASIONS,
  HOME_SECTIONS,
  FAQ_ITEMS,
  HERO_PARTICLES,
  type MarkazProduct,
} from '../data/markazData';
import { useStore } from '../context/StoreContext';

const HERO_PATTERN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='1'%3E%3Cpath d='M30 0l30 30-30 30L0 30z'/%3E%3Ccircle cx='30' cy='30' r='14'/%3E%3C/g%3E%3C/svg%3E")`;

function ProductRow({
  heading,
  seeAll,
  items,
  isUrdu,
}: {
  heading: string;
  seeAll: string;
  items: MarkazProduct[];
  isUrdu: boolean;
}) {
  const { navigate } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <section className="pt-7">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="text-[19px] md:text-[21px] font-extrabold tracking-tight text-[#070A56]">
            {heading}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollBy(isUrdu ? 1 : -1)}
              aria-label="Scroll left"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#EAECF0] bg-white text-[#475467] hover:border-[#02BC87] hover:text-[#02704D] transition-colors"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollBy(isUrdu ? -1 : 1)}
              aria-label="Scroll right"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#EAECF0] bg-white text-[#475467] hover:border-[#02BC87] hover:text-[#02704D] transition-colors"
            >
              ›
            </button>
          </div>
          <a
            aria-label={`See all: ${heading}`}
            className="shrink-0 text-[13px] font-semibold text-[#02704D] hover:underline"
            href={seeAll}
            onClick={(e) => {
              e.preventDefault();
              navigate(seeAll);
            }}
          >
            {isUrdu ? 'سب دیکھیں ←' : 'See all →'}
          </a>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar"
      >
        {items.map((item) => (
          <a
            key={item.id + item.title}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              navigate(item.href);
            }}
            className="group flex w-[150px] shrink-0 snap-start flex-col overflow-hidden rounded-md border border-[#D0D5DD] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_10px_24px_rgba(7,10,86,0.1)] sm:w-[185px]"
          >
            <div className="relative aspect-square overflow-hidden bg-[#F5F7FA]">
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-2">
              <div className="flex items-baseline gap-1.5">
                <span className="text-[14.5px] font-extrabold tracking-tight text-[#070A56] tabular-nums">
                  PKR {item.price.toLocaleString()}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 min-h-[30px] text-[11.5px] leading-snug text-[#475467]">
                {item.title}
              </p>
              {item.rating !== null && (
                <div className="mt-1.5 flex items-center gap-1.5 text-[10.5px] text-[#667085]">
                  <span className="font-semibold text-[#F59E0B]">★ {item.rating.toFixed(1)}</span>
                </div>
              )}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function HomePage({ isUrdu }: { isUrdu: boolean }) {
  const { navigate } = useStore();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/shop/search?q=${encodeURIComponent(q)}` : '/shop');
  };

  const onNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <main>
      <div
        dir={isUrdu ? 'rtl' : 'ltr'}
        data-home-variant="control"
        className="home-copy bg-white text-[#101828]"
      >
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_55%)] text-white grain-overlay">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.10]"
            style={{ backgroundImage: HERO_PATTERN_SVG }}
          />
          <span
            aria-hidden="true"
            className="hero-blob-1 pointer-events-none absolute hidden md:block right-[4%] -top-16 h-72 w-72 rounded-full bg-[#A855F7] opacity-60 blur-[70px]"
          />
          <span
            aria-hidden="true"
            className="hero-blob-2 pointer-events-none absolute hidden md:block right-[20%] top-6 h-64 w-64 rounded-full bg-[#22D3EE] opacity-50 blur-[70px]"
          />
          <span
            aria-hidden="true"
            className="hero-blob-3 pointer-events-none absolute hidden md:block right-[2%] bottom-[-30px] h-72 w-72 rounded-full bg-[#02BC87] opacity-55 blur-[70px]"
          />
          <span
            aria-hidden="true"
            className="hero-blob-4 pointer-events-none absolute hidden md:block right-[24%] -bottom-12 h-60 w-60 rounded-full bg-[#FF5E9A] opacity-45 blur-[70px]"
          />

          <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
            {HERO_PARTICLES.map((p, i) => (
              <span
                key={i}
                className="hero-particle"
                style={
                  {
                    top: p.top,
                    left: p.left,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    '--p-dur': p.dur,
                    '--p-delay': p.delay,
                    '--p-op': p.op,
                    '--p-glow': p.glow,
                    '--p-spread': p.spread,
                    '--p-dx': p.dx,
                    '--p-dy': p.dy,
                    '--p-blink': p.blink,
                    '--p-blink-delay': p.blinkDelay,
                    '--p-floor': p.floor,
                    '--p-color': p.color,
                  } as React.CSSProperties
                }
              />
            ))}
          </span>

          <div className="relative mx-auto grid max-w-[1200px] items-start gap-5 px-5 py-5 md:grid-cols-[1.5fr_1fr] md:gap-7 md:py-5">
            <div>
              <span className="hero-rise mb-3 inline-flex items-center gap-2 rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#D7FFB0]">
                {isUrdu
                  ? '✦ کیش آن ڈیلیوری · 7 دن میں واپسی · کوئی کم از کم آرڈر نہیں'
                  : '✦ Cash on delivery · 7-day returns · No minimum order'}
              </span>

              <h1
                className="hero-rise-lcp text-[25px] font-extrabold leading-[1.1] tracking-tight md:max-w-[24ch] md:text-[34px]"
                style={{ '--rise-delay': '0.06s' } as React.CSSProperties}
              >
                {isUrdu
                  ? 'آپ کی پسند کی ہر چیز، پورے پاکستان میں آپ کے دروازے تک'
                  : 'Everything you love, delivered across Pakistan'}
              </h1>

              <p
                className="hero-rise mt-2 max-w-[44ch] text-[13.5px] leading-relaxed text-[#C7CCEA] md:text-[14.5px]"
                style={{ '--rise-delay': '0.12s' } as React.CSSProperties}
              >
                {isUrdu
                  ? 'بہترین قیمتوں پر لاکھوں پروڈکٹس — قابلِ اعتماد مقامی سیلرز سے اور چین سے براہِ راست فیکٹری سے۔'
                  : 'Millions of products at the best prices — from trusted local sellers and factory-direct from China.'}
              </p>

              <form
                onSubmit={handleSearch}
                style={{ '--rise-delay': '0.18s' } as React.CSSProperties}
                className="hero-rise mt-5 flex max-w-[560px] items-stretch overflow-hidden rounded-full border border-[#D0D5DD] bg-white"
                action="/shop/search"
                method="get"
              >
                <span className={`flex items-center ${isUrdu ? 'pr-[18px]' : 'pl-[18px]'} text-[#98A2B3]`}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </span>
                <input
                  type="search"
                  enterKeyHint="search"
                  aria-label={isUrdu ? 'پروڈکٹس تلاش کریں' : 'Search products'}
                  placeholder={isUrdu ? 'پروڈکٹس، برانڈز اور کیٹیگریز تلاش کریں' : 'Find products, brands & categories'}
                  className="min-w-0 flex-1 px-3 py-3.5 text-[16px] text-[#1D2939] outline-none placeholder:text-[#667085]"
                  name="q"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button
                  type="submit"
                  className="shrink-0 bg-[#02BC87] px-6 text-[15px] font-extrabold text-[#070A56] transition-colors hover:bg-[#02a779]"
                >
                  {isUrdu ? 'تلاش کریں' : 'Search'}
                </button>
              </form>

              <p className="mt-3 text-[12.5px] text-[#C7CCEA]">
                {isUrdu ? 'ٹرینڈنگ:' : 'Trending:'}{' '}
                <span>
                  <a
                    className="inline-block py-2 text-white underline decoration-white/30 underline-offset-2"
                    href="/shop/home-page/Women's%20Unstitched"
                    onClick={(e) => onNav(e, "/shop/home-page/Women's%20Unstitched")}
                  >
                    {isUrdu ? 'لان سوٹ' : 'Lawn suits'}
                  </a>{' '}
                  ·{' '}
                </span>
                <span>
                  <a
                    className="inline-block py-2 text-white underline decoration-white/30 underline-offset-2"
                    href="/shop/home-page/Electronics"
                    onClick={(e) => onNav(e, '/shop/home-page/Electronics')}
                  >
                    {isUrdu ? 'وائرلیس ائیربڈز' : 'Wireless earbuds'}
                  </a>{' '}
                  ·{' '}
                </span>
                <span>
                  <a
                    className="inline-block py-2 text-white underline decoration-white/30 underline-offset-2"
                    href="/shop/home-page/Jewellery"
                    onClick={(e) => onNav(e, '/shop/home-page/Jewellery')}
                  >
                    {isUrdu ? 'گھڑیاں' : 'Watches'}
                  </a>{' '}
                  ·{' '}
                </span>
                <span>
                  <a
                    className="inline-block py-2 text-white underline decoration-white/30 underline-offset-2"
                    href="/china"
                    onClick={(e) => onNav(e, '/china')}
                  >
                    {isUrdu ? 'چین سے خریداری' : 'Shop from China'}
                  </a>
                </span>
              </p>

              <p className="mt-2.5 text-[12px] text-[#C7CCEA]">
                {isUrdu ? 'گھر بیٹھے کمانا چاہتے ہیں؟ ' : 'Want to earn from home? '}
                <a
                  className="inline-block py-2 font-medium text-[#C7CCEA] underline decoration-white/25 underline-offset-2 hover:text-white"
                  href="/reseller-pk"
                  onClick={(e) => onNav(e, '/reseller-pk')}
                >
                  {isUrdu ? 'ری سیل' : 'Resell'}
                </a>{' '}
                {isUrdu ? 'یا' : 'or'}{' '}
                <a
                  className="inline-block py-2 font-medium text-[#C7CCEA] underline decoration-white/25 underline-offset-2 hover:text-white"
                  href="/dropshipping-portal"
                  onClick={(e) => onNav(e, '/dropshipping-portal')}
                >
                  {isUrdu ? 'ڈراپ شپنگ' : 'dropship'}
                </a>{' '}
                {isUrdu ? 'کریں مرکز کے ساتھ — بغیر کسی سرمایہ کاری کے۔' : 'with Markaz — no investment needed.'}
              </p>
            </div>

            <div
              className="hero-rise grid grid-cols-2 gap-3 md:flex md:flex-col"
              style={{ '--rise-delay': '0.24s' } as React.CSSProperties}
            >
              <a
                data-exp-cta="pk_door"
                className="group relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_32px_rgba(2,6,40,0.25)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/[0.16] hover:shadow-[0_14px_36px_rgba(2,6,40,0.45)] md:p-4"
                href="/shop"
                onClick={(e) => onNav(e, '/shop')}
              >
                <div className="flex items-start justify-between">
                  <span className="text-[10.5px] font-semibold opacity-90 md:text-[11px]">
                    {isUrdu ? '🇵🇰 پاکستان' : '🇵🇰 Pakistan'}
                  </span>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-90 transition-transform group-hover:translate-x-0.5">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </div>
                <h2 className="mt-1.5 min-h-[2.4em] text-[15px] font-extrabold leading-tight sm:min-h-0 md:mt-2 md:text-[19px]">
                  {isUrdu ? 'پاکستان سے خریداری' : 'Shop from Pakistan'}
                </h2>
                <p className="mt-1 hidden max-w-[30ch] text-[12.5px] leading-relaxed text-white/80 md:block">
                  {isUrdu
                    ? 'قابلِ اعتماد مقامی سیلرز، کیش آن ڈیلیوری کے ساتھ تیز ڈیلیوری۔'
                    : 'Trusted local sellers, delivered fast with cash on delivery.'}
                </p>
                <div className="mt-auto md:pt-3">
                  <div className="hidden flex-wrap gap-1.5 md:flex">
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                      {isUrdu ? '150,000+ پروڈکٹس' : '150,000+ products'}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                      {isUrdu ? 'کیش آن ڈیلیوری' : 'Cash on delivery'}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                      {isUrdu ? '7 دن میں واپسی' : '7-day returns'}
                    </span>
                  </div>
                  <span className="hidden items-center gap-1.5 text-[12px] font-bold md:mt-2.5 md:inline-flex md:text-[13px]">
                    {isUrdu ? 'پاکستان سے خریدیں' : 'Shop from Pakistan'}
                    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-0.5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </a>

              <a
                data-exp-cta="china_door"
                className="group relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_32px_rgba(2,6,40,0.25)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/[0.16] hover:shadow-[0_14px_36px_rgba(2,6,40,0.45)] md:p-4"
                href="/china"
                onClick={(e) => onNav(e, '/china')}
              >
                <div className="flex items-start justify-between">
                  <span className="text-[10.5px] font-semibold opacity-90 md:text-[11px]">
                    {isUrdu ? '🇨🇳 چین' : '🇨🇳 China'}
                  </span>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-90 transition-transform group-hover:translate-x-0.5">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </div>
                <h2 className="mt-1.5 min-h-[2.4em] text-[15px] font-extrabold leading-tight sm:min-h-0 md:mt-2 md:text-[19px]">
                  {isUrdu ? 'چین سے خریداری' : 'Shop from China'}
                </h2>
                <p className="mt-1 hidden max-w-[30ch] text-[12.5px] leading-relaxed text-white/80 md:block">
                  {isUrdu
                    ? 'فیکٹری سے براہِ راست قیمتیں — فریٹ اور کسٹمز کی ذمہ داری مرکز کی، آپ کے دروازے تک۔'
                    : 'Factory-direct prices, with freight and customs handled to your door.'}
                </p>
                <div className="mt-auto md:pt-3">
                  <div className="hidden flex-wrap gap-1.5 md:flex">
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                      {isUrdu ? 'لاکھوں پروڈکٹس' : 'Millions of products'}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                      {isUrdu ? 'کسٹمز کی ذمہ داری ہماری' : 'Customs handled'}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85">
                      {isUrdu ? '~10–17 دن' : '~10–17 days'}
                    </span>
                  </div>
                  <span className="hidden items-center gap-1.5 text-[12px] font-bold md:mt-2.5 md:inline-flex md:text-[13px]">
                    {isUrdu ? 'چین دیکھیں' : 'Explore China'}
                    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-0.5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* TRUST BAR & MAIN CONTAINER */}
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="grid grid-cols-2 auto-rows-fr gap-2.5 pt-5 md:grid-cols-4">
            <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_10px_24px_rgba(7,10,86,0.08)]">
              <span className="shrink-0 text-[#02704D]">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="6" width="20" height="12" rx="2" />
                  <circle cx="12" cy="12" r="2.5" />
                </svg>
              </span>
              <div className="leading-tight">
                <b className="block text-[14px] text-[#101828]">{isUrdu ? 'کیش آن ڈیلیوری' : 'Cash on delivery'}</b>
                <span className="text-[12.5px] text-[#667085]">{isUrdu ? 'پہنچنے پر ادائیگی' : 'Pay when it arrives'}</span>
              </div>
            </div>

            <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_10px_24px_rgba(7,10,86,0.08)]">
              <span className="shrink-0 text-[#02704D]">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
                  <circle cx="7" cy="18" r="1.6" />
                  <circle cx="17" cy="18" r="1.6" />
                </svg>
              </span>
              <div className="leading-tight">
                <b className="block text-[14px] text-[#101828]">{isUrdu ? 'تیز ڈیلیوری' : 'Fast delivery'}</b>
                <span className="text-[12.5px] text-[#667085]">{isUrdu ? '3–5 دن، ملک بھر میں' : '3–5 days nationwide'}</span>
              </div>
            </div>

            <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_10px_24px_rgba(7,10,86,0.08)]">
              <span className="shrink-0 text-[#02704D]">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </span>
              <div className="leading-tight">
                <b className="block text-[14px] text-[#101828]">{isUrdu ? '7 دن میں واپسی' : '7-day returns'}</b>
                <span className="text-[12.5px] text-[#667085]">{isUrdu ? 'خریدار کا تحفظ' : 'Buyer protection'}</span>
              </div>
            </div>

            <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_10px_24px_rgba(7,10,86,0.08)]">
              <span className="shrink-0 text-[#02704D]">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 21V8l5 3V8l5 3V8l5 3v10z" />
                </svg>
              </span>
              <div className="leading-tight">
                <b className="block text-[14px] text-[#101828]">{isUrdu ? 'فیکٹری قیمتیں' : 'Factory prices'}</b>
                <span className="text-[12.5px] text-[#667085]">{isUrdu ? 'براہِ راست سورس سے' : 'Direct from source'}</span>
              </div>
            </div>
          </div>

          {/* SHOP BY CATEGORY */}
          <section aria-label={isUrdu ? 'کیٹیگری کے مطابق خریداری' : 'Shop by category'} className="pt-6">
            <div className="mb-3 flex items-end justify-between">
              <div>
                <h2 className="text-[21px] font-extrabold tracking-tight text-[#070A56]">
                  {isUrdu ? 'کیٹیگری کے مطابق خریداری' : 'Shop by category'}
                </h2>
                <p className="text-[13.5px] text-[#667085]">
                  {isUrdu ? 'ہر کیٹیگری میں لاکھوں پروڈکٹس دریافت کریں' : 'Discover millions of products across every category'}
                </p>
              </div>
              <a
                aria-label={isUrdu ? 'سب دیکھیں: کیٹیگری کے مطابق خریداری' : 'See all: Shop by category'}
                className="shrink-0 text-[13px] font-semibold text-[#02704D] hover:underline"
                href="/shop/categories"
                onClick={(e) => onNav(e, '/shop/categories')}
              >
                {isUrdu ? 'سب دیکھیں ←' : 'See all →'}
              </a>
            </div>
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 md:grid-cols-9">
              {HOME_CATEGORIES.map((cat) => (
                <a
                  key={cat.name}
                  aria-label={isUrdu ? `${cat.nameUr} خریدیں` : `Shop ${cat.name}`}
                  className="group text-center"
                  href={cat.href}
                  onClick={(e) => onNav(e, cat.href)}
                >
                  <span className="flex aspect-square items-center justify-center overflow-hidden rounded-full border border-[#EAECF0] bg-white transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#02BC87] group-hover:shadow-[0_10px_24px_rgba(2,188,135,0.18)]">
                    <img
                      src={cat.img}
                      alt={isUrdu ? cat.nameUr : cat.name}
                      width={220}
                      height={308}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-110"
                    />
                  </span>
                  <span className="mt-1.5 block text-[11.5px] font-medium leading-tight text-[#475467] transition-colors group-hover:text-[#02704D]">
                    {isUrdu ? cat.nameUr : cat.name}
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* SHOP BY OCCASION */}
          <section aria-label={isUrdu ? 'موقع کے مطابق خریداری' : 'Shop by occasion'} className="pt-6">
            <h2 className="text-[21px] font-extrabold tracking-tight text-[#070A56]">
              {isUrdu ? 'موقع کے مطابق خریداری' : 'Shop by occasion'}
            </h2>
            <p className="mb-3 text-[13.5px] text-[#667085]">
              {isUrdu ? 'اپنا انداز منتخب کریں — باقی ہم پر چھوڑ دیں' : "Pick a vibe — we'll do the curating"}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {HOME_OCCASIONS.map((occ) => (
                <a
                  key={occ.label}
                  className={`inline-flex items-center rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-transform hover:-translate-y-0.5 ${occ.cls}`}
                  href={occ.href}
                  onClick={(e) => onNav(e, occ.href)}
                >
                  {isUrdu ? occ.labelUr : occ.label}
                </a>
              ))}
            </div>
          </section>

          {/* PRODUCT CAROUSEL SECTIONS */}
          <div className="mt-2">
            {HOME_SECTIONS.map((sec) => (
              <ProductRow
                key={sec.heading}
                heading={isUrdu ? sec.headingUr : sec.heading}
                seeAll={sec.seeAll}
                items={sec.items}
                isUrdu={isUrdu}
              />
            ))}
          </div>

          {/* RESELL & DROPSHIP BANNER */}
          <section className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-[#EAECF0] bg-gradient-to-r from-[#F6FAF8] to-white px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9F7F0] text-[#02704D]">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <b className="text-[15px] text-[#070A56]">
                {isUrdu
                  ? 'آپ بھی کمانا چاہتے ہیں؟ مرکز کے ساتھ ری سیل اور ڈراپ شپنگ کریں'
                  : 'Want to earn too? Resell & dropship with Markaz'}
              </b>
              <p className="text-[13px] text-[#667085]">
                {isUrdu
                  ? 'پروڈکٹس شیئر کریں، اپنا منافع خود طے کریں اور گھر بیٹھے کمائیں — نہ سرمایہ کاری، نہ انوینٹری۔'
                  : 'Share products, set your own margin and earn from home — no investment, no inventory.'}
              </p>
            </div>
            <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 md:ml-auto md:w-auto">
              <a
                data-exp-cta="earn_resell"
                className="rounded-full bg-[#070A56] px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#10206E]"
                href="/reseller-pk"
                onClick={(e) => onNav(e, '/reseller-pk')}
              >
                {isUrdu ? 'ری سیلنگ شروع کریں' : 'Start reselling'}
              </a>
              <a
                data-exp-cta="earn_dropship"
                className="text-[13px] font-semibold text-[#02704D] hover:underline"
                href="/dropshipping-portal"
                onClick={(e) => onNav(e, '/dropshipping-portal')}
              >
                {isUrdu ? 'ڈراپ شپنگ پورٹل ←' : 'Dropshipping portal →'}
              </a>
            </div>
          </section>
        </div>

        {/* ABOUT & FAQ SECTION */}
        <section className="mt-8 border-t border-[#EAECF0] bg-[#F6FAF8]">
          <div className="mx-auto max-w-[1200px] px-5 py-8">
            <h2 className="text-[19px] font-extrabold text-[#070A56]">
              {isUrdu ? 'پاکستان میں آن لائن خریداری، اب آسان' : 'Online shopping in Pakistan, made simple'}
            </h2>
            <p className="mt-3 max-w-[92ch] text-[13.5px] leading-[1.7] text-[#475467]">
              {isUrdu
                ? 'مرکز پاکستان کے سب سے بڑے آن لائن شاپنگ پلیٹ فارمز میں سے ایک ہے — فیشن، بیوٹی، الیکٹرانکس، گھریلو سامان، بچوں اور ایکسیسریز میں بہترین قیمتوں پر لاکھوں پروڈکٹس۔ قابلِ اعتماد پاکستانی سیلرز سے تیز ملک گیر ڈیلیوری کے ساتھ خریدیں، یا چین سے براہِ راست فیکٹری سے خریدیں جہاں فریٹ اور کسٹمز کی ذمہ داری مرکز اٹھاتا ہے اور آرڈر آپ کے دروازے تک پہنچتا ہے۔ ہر آرڈر کیش آن ڈیلیوری، 7 دن میں واپسی اور خریدار کے تحفظ کے ساتھ آتا ہے — کراچی، لاہور، اسلام آباد، فیصل آباد، راولپنڈی، پشاور اور اس سے آگے۔'
                : "Markaz is one of Pakistan's largest online shopping platforms — millions of products at the best prices across fashion, beauty, electronics, home, kids and accessories. Shop trusted Pakistani sellers with fast nationwide delivery, or buy factory-direct from China where Markaz handles freight and customs so your order arrives at your door. Every order is backed by cash on delivery, a 7-day return window and buyer protection across Karachi, Lahore, Islamabad, Faisalabad, Rawalpindi, Peshawar and beyond."}
            </p>
            <p className="mt-2.5 max-w-[92ch] text-[13.5px] leading-[1.7] text-[#475467]">
              {isUrdu
                ? 'ہزاروں پاکستانی مرکز کے ساتھ ری سیلنگ اور ڈراپ شپنگ کے ذریعے بھی کماتے ہیں — اپنے حلقے میں پروڈکٹس شیئر کر کے، اپنا منافع خود طے کر کے اور بغیر کسی ابتدائی سرمایہ کاری کے گھر بیٹھے۔'
                : 'Thousands of Pakistanis also earn with Markaz by reselling and dropshipping — sharing products to their network, setting their own margin and earning from home with no upfront investment.'}
            </p>

            <h2 className="mt-6 text-[18px] font-extrabold text-[#070A56]">
              {isUrdu ? 'اکثر پوچھے جانے والے سوالات' : 'Frequently asked questions'}
            </h2>
            <div className="mt-3 grid gap-x-8 md:grid-cols-2">
              {FAQ_ITEMS.map((faq, idx) => (
                <details
                  key={faq.q}
                  open={idx === 0}
                  className="group border-b border-[#EAECF0] px-2 py-1.5 rounded-lg transition-colors duration-200 hover:bg-white/80 hover:border-[#02BC87]"
                >
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
                    <h3 className="m-0 text-[14px] font-bold leading-[1.35] text-[#070A56]">
                      {isUrdu ? faq.qUr : faq.q}
                    </h3>
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      className="shrink-0 text-[#667085] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p className="m-0 pb-2.5 text-[13px] leading-relaxed text-[#475467]">
                    {isUrdu ? faq.aUr : faq.a}
                  </p>
                </details>
              ))}
            </div>

            <p className="mt-5 text-[13px] text-[#667085]">
              {isUrdu ? 'مزید دیکھیں:' : 'Explore:'}{' '}
              <span>
                <a className="font-medium text-[#02704D] hover:underline" href="/china" onClick={(e) => onNav(e, '/china')}>
                  {isUrdu ? 'مرکز چین' : 'Markaz China'}
                </a>{' '}
                ·{' '}
              </span>
              <span>
                <a className="font-medium text-[#02704D] hover:underline" href="/shop/deals" onClick={(e) => onNav(e, '/shop/deals')}>
                  {isUrdu ? 'آج کی ڈیلز' : "Today's deals"}
                </a>{' '}
                ·{' '}
              </span>
              <span>
                <a className="font-medium text-[#02704D] hover:underline" href="/blog-post/dropshipping-business-in-pakistan" onClick={(e) => onNav(e, '/blog-post/dropshipping-business-in-pakistan')}>
                  {isUrdu ? 'پاکستان میں ڈراپ شپنگ' : 'Dropshipping in Pakistan'}
                </a>{' '}
                ·{' '}
              </span>
              <span>
                <a className="font-medium text-[#02704D] hover:underline" href="/blog-post/order-from-china-to-pakistan-cash-on-delivery" onClick={(e) => onNav(e, '/blog-post/order-from-china-to-pakistan-cash-on-delivery')}>
                  {isUrdu ? 'چین سے کیش آن ڈیلیوری پر آرڈر' : 'Order from China with COD'}
                </a>
              </span>
            </p>
          </div>
        </section>

        {/* BOTTOM CTA BAND */}
        <section className="bg-[radial-gradient(120%_160%_at_50%_0%,#10206E_0%,#070A56_60%)] text-white">
          <div className="mx-auto max-w-[1200px] px-5 py-9 text-center md:py-11">
            <h2 className="text-[22px] font-extrabold tracking-tight md:text-[28px]">
              {isUrdu ? 'مرکز پر خریداری شروع کریں' : 'Start shopping on Markaz'}
            </h2>
            <p className="mx-auto mt-2 max-w-[52ch] text-[14px] leading-relaxed text-white/80">
              {isUrdu
                ? 'بہترین قیمتوں پر لاکھوں پروڈکٹس — کیش آن ڈیلیوری، 7 دن میں واپسی، کوئی کم از کم آرڈر نہیں۔'
                : 'Millions of products at the best prices — cash on delivery, 7-day returns, no minimum order.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                data-exp-cta="cta_browse"
                className="inline-flex items-center gap-2 rounded-full bg-[#02BC87] px-7 py-3 text-[14px] font-extrabold text-[#070A56] transition-colors hover:bg-[#02a779]"
                href="/shop"
                onClick={(e) => onNav(e, '/shop')}
              >
                {isUrdu ? 'تمام پروڈکٹس دیکھیں' : 'Browse all products'}
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                data-exp-cta="cta_china"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3 text-[14px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                href="/china"
                onClick={(e) => onNav(e, '/china')}
              >
                {isUrdu ? 'چین سے خریداری' : 'Shop from China'}
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
