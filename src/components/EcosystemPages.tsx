import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Download,
  Star,
  TrendingUp,
  Store,
  Smartphone,
  FileSpreadsheet,
} from 'lucide-react';
import { ALL_PRODUCTS, HOME_CATEGORIES } from '../data/markazData';
import { ALL_BLOG_POSTS, BLOG_CATEGORIES, BLOG_SECTIONS } from '../data/blogData';
import { useStore } from '../context/StoreContext';

const BLOG_ARTICLES = [
  {
    slug: 'dropshipping-business-in-pakistan',
    title: 'How to Start a Dropshipping Business in Pakistan in 2026',
    category: 'Dropshipping',
    readTime: '5 min read',
    summary:
      'Learn how to launch a zero-inventory online store in Pakistan using Markaz with Cash on Delivery and automated fulfillment.',
    body: [
      'Dropshipping in Pakistan lets you sell trending fashion, electronics, and home essentials without buying inventory upfront.',
      'With Markaz Dropshipping Portal, you can browse over 150,000+ quality-checked products, export product feeds directly to Shopify or WooCommerce, and set your own retail profit margin.',
      'Whenever your customer places an order, Markaz handles packaging, nationwide Cash on Delivery collection, and 7-day return support while transferring your profit straight to your JazzCash, Easypaisa, or bank account.',
    ],
  },
  {
    slug: 'order-from-china-to-pakistan-cash-on-delivery',
    title: 'Order from China to Pakistan with Cash on Delivery (COD)',
    category: 'Markaz China',
    readTime: '4 min read',
    summary:
      'Skip international credit cards and customs headaches — buy factory-direct products from China in PKR with door-to-door COD.',
    body: [
      'Ordering directly from Chinese factories previously required foreign currency cards, freight forwarders, and unpredictable customs clearance.',
      'Markaz China handles international air/sea freight and customs clearance end-to-end. You see the final price in Pakistani Rupees (PKR) and pay Cash on Delivery when your parcel arrives at your doorstep in 10–17 days.',
    ],
  },
  {
    slug: 'china-to-pakistan-delivery-time',
    title: 'China to Pakistan Delivery Time & Tracking Explained',
    category: 'Markaz China',
    readTime: '3 min read',
    summary:
      'What happens between placing a Markaz China order and receiving it at your doorstep in 10–17 days.',
    body: [
      'Local Pakistani seller orders arrive within 3–5 business days across Karachi, Lahore, Islamabad, Faisalabad, Rawalpindi, and Peshawar.',
      'China factory-direct orders typically arrive within 10–17 days, including factory dispatch, export consolidation, customs clearance handled by Markaz, and local last-mile COD delivery.',
    ],
  },
  {
    slug: 'is-it-safe-to-order-from-china-pakistan',
    title: 'Is It Safe to Order from China in Pakistan via Markaz?',
    category: 'Buyer Protection',
    readTime: '4 min read',
    summary:
      'Every Markaz order—local or China-sourced—includes Cash on Delivery inspection and a 7-day return window.',
    body: [
      'Yes. Because Markaz supports Cash on Delivery across Pakistan, you never risk prepaying for an unknown international shipment.',
      'If an item arrives damaged or differs from its description, Markaz Buyer Protection gives you a 7-day return window with full refund support.',
    ],
  },
  {
    slug: 'buy-direct-from-china-factories-pakistan',
    title: 'How to Buy Direct from China Factories in Pakistan',
    category: 'Wholesale & Direct',
    readTime: '5 min read',
    summary:
      'No minimum order quantity required — buy a single unit or bulk inventory at factory-direct prices.',
    body: [
      'Whether you are shopping for personal use or sourcing inventory for your boutique, Markaz China lets you order single pieces with no minimum order quantity.',
      'Prices are listed transparently in PKR with customs and freight already factored in.',
    ],
  },
  {
    slug: 'best-local-dropshipping-apps-in-pakistan',
    title: 'Best Local Dropshipping & Reselling Apps in Pakistan',
    category: 'Reselling',
    readTime: '4 min read',
    summary:
      'Compare reselling platforms in Pakistan and see why hundreds of thousands of resellers earn with Markaz.',
    body: [
      'Markaz leads Pakistan’s social commerce and dropshipping ecosystem with 150,000+ local products, automated courier integration, and zero-investment onboarding.',
      'Resellers can share product catalogues directly on WhatsApp, Instagram, and Facebook Marketplace, or sync seamlessly with Shopify and WooCommerce.',
    ],
  },
  {
    slug: 'how-to-start-dropshipping-in-pakistan-without-investment',
    title: 'How to Start Dropshipping in Pakistan Without Investment',
    category: 'Reselling',
    readTime: '4 min read',
    summary:
      'Step-by-step guide to earning from home with zero capital using the Markaz Reseller App.',
    body: [
      'Step 1: Download the Markaz App or open the Dropshipping Portal.',
      'Step 2: Pick high-demand products (lawn suits, watches, earbuds, cosmetics) and share photos with your friends, WhatsApp groups, or social followers.',
      'Step 3: Add your profit margin (e.g. PKR 300–800) and place the order to your customer’s address. Markaz delivers and sends your profit to your wallet.',
    ],
  },
  {
    slug: 'how-to-start-affiliate-marketing-in-pakistan',
    title: 'How to Start Affiliate Marketing in Pakistan',
    category: 'Affiliate Program',
    readTime: '5 min read',
    summary:
      'Earn in PKR by sharing Markaz products and your personal discount code on Instagram, TikTok, YouTube, or WhatsApp — no website needed.',
    body: [
      'Affiliate marketing in Pakistan has become one of the fastest ways for creators, students, and micro-influencers to earn online without holding inventory.',
      'With the Markaz Affiliate Program, you earn in three ways: cash rewards up to Rs. 500 per approved content task, commission whenever someone orders with your personal discount code, and points redeemable for free product vouchers.',
      'Apply in minutes, get your unique code within 2–3 business days, and withdraw approved earnings straight from your affiliate dashboard.',
    ],
  },
  {
    slug: 'affiliate-marketing-without-investment-in-pakistan',
    title: 'Affiliate Marketing Without Investment in Pakistan',
    category: 'Affiliate Program',
    readTime: '4 min read',
    summary:
      'You do not need a website, large follower count, or upfront capital to earn with Markaz Affiliate.',
    body: [
      'Most affiliate programs require international payment cards, complex tracking links, or an active blog/website.',
      'Markaz removes every barrier: joining is 100% free, your audience can pay Cash on Delivery in PKR across 90%+ Pakistani cities, and you can share deals directly via WhatsApp, Facebook, TikTok, or Instagram.',
    ],
  },
  {
    slug: 'affiliate-marketing-vs-reselling-in-pakistan',
    title: 'Affiliate vs Reselling in Pakistan — Which Should You Pick?',
    category: 'Affiliate Program',
    readTime: '4 min read',
    summary:
      'Compare earning as a Markaz Affiliate versus running a zero-investment Reselling / Dropshipping business.',
    body: [
      'As a Markaz Affiliate, you refer shoppers using your unique discount code and content tasks, earning cash rewards, commissions, and product vouchers.',
      'As a Markaz Reseller or Dropshipper, you set your own retail profit margin on 150,000+ products while Markaz delivers parcels Cash on Delivery to your customers.',
      'Both programs are completely free to join—pick whichever fits your audience, or combine both to maximize your monthly income.',
    ],
  },
];

function downloadCatalogCsv(
  format: 'shopify' | 'woocommerce' | 'plain' = 'plain',
  marginPkr = 400,
  vendorName = 'My Store'
) {
  let csvContent = '';
  let filename = 'markaz-product-catalog.csv';
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;

  if (format === 'shopify') {
    const header =
      'Handle,Title,Body (HTML),Vendor,Type,Tags,Published,Option1 Name,Option1 Value,Variant SKU,Variant Inventory Policy,Variant Fulfillment Service,Variant Price,Image Src,Status\n';
    const rows = ALL_PRODUCTS.slice(0, 50)
      .map((p) => {
        const handle =
          p.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') +
          '-' +
          p.id;
        const sellPrice = p.price + marginPkr;
        const body =
          p.origin === 'china'
            ? `<p>${p.title}. Delivered door-to-door across Pakistan in 10–17 days (prepaid).</p>`
            : `<p>${p.title}. Nationwide Cash on Delivery across Pakistan with 7-day return protection.</p>`;
        const imgUrl = p.img.startsWith('http') ? p.img : `${window.location.origin}${p.img}`;
        return [
          esc(handle),
          esc(p.title),
          esc(body),
          esc(vendorName || 'My Store'),
          esc(p.category),
          esc(`${p.category}, Markaz, ${p.origin === 'china' ? 'China' : 'Pakistan'}`),
          'FALSE',
          'Title',
          'Default Title',
          esc(`MKZ-${p.id}-1`),
          'continue',
          'manual',
          sellPrice,
          esc(imgUrl),
          'draft',
        ].join(',');
      })
      .join('\n');
    csvContent = header + rows;
    filename = 'markaz-shopify-products.csv';
  } else if (format === 'woocommerce') {
    const header =
      'Type,SKU,Name,Published,Short description,Description,In stock?,Regular price,Categories,Images\n';
    const rows = ALL_PRODUCTS.slice(0, 50)
      .map((p) => {
        const sellPrice = p.price + marginPkr;
        const desc =
          p.origin === 'china'
            ? `${p.title}. Ships from China factory-direct in 10–17 days (prepaid).`
            : `${p.title}. Cash on Delivery across Pakistan with 7-day returns.`;
        const imgUrl = p.img.startsWith('http') ? p.img : `${window.location.origin}${p.img}`;
        return [
          'simple',
          esc(`MKZ-${p.id}-1`),
          esc(p.title),
          '0',
          esc(p.category),
          esc(desc),
          '1',
          sellPrice,
          esc(p.category),
          esc(imgUrl),
        ].join(',');
      })
      .join('\n');
    csvContent = header + rows;
    filename = 'markaz-woocommerce-products.csv';
  } else {
    const header = 'SKU,Title,Category,Origin,Markaz_Price_PKR,Selling_Price_PKR,Profit_PKR,Rating,Image_URL,Product_URL\n';
    const rows = ALL_PRODUCTS.map((p) => {
      const imgUrl = p.img.startsWith('http') ? p.img : `${window.location.origin}${p.img}`;
      return [
        esc(`MKZ-${p.id}-1`),
        esc(p.title),
        esc(p.category),
        esc(p.origin),
        p.price,
        p.price + marginPkr,
        marginPkr,
        p.rating ?? '',
        esc(imgUrl),
        esc(`https://www.markaz.app${p.href}`),
      ].join(',');
    }).join('\n');
    csvContent = header + rows;
    filename = 'markaz-product-catalog.csv';
  }

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function EcosystemPages({ route, slug }: { route: string; slug?: string }) {
  const { navigate } = useStore();
  const [dailyOrders, setDailyOrders] = useState(5);
  const [avgMargin, setAvgMargin] = useState(450);
  const [exportedDone, setExportedDone] = useState(false);
  const [exportMargin, setExportMargin] = useState(400);
  const [vendorName, setVendorName] = useState('My Store');
  const [activeBlogCategory, setActiveBlogCategory] = useState<string | null>(null);
  const [affSubmitted, setAffSubmitted] = useState(false);
  const [affName, setAffName] = useState('');
  const [affPhone, setAffPhone] = useState('');
  const [affHandle, setAffHandle] = useState('');
  const [affPlatform, setAffPlatform] = useState('Instagram');
  const [affLoginPhone, setAffLoginPhone] = useState('');
  const [affLoginSent, setAffLoginSent] = useState(false);
  const affiliateReviewsRef = useRef<HTMLDivElement>(null);

  const monthlyEarnings = dailyOrders * avgMargin * 30;

  if (route === '/dropshipping-portal') {
    return (
      <main className="bg-white min-h-screen text-[#101828]">
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_65%)] text-white py-14">
          <div className="mx-auto max-w-[1200px] px-5">
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1 text-[12px] font-semibold text-[#D7FFB0]">
                  ✦ Markaz Dropshipping Portal
                </span>
                <h1 className="mt-4 text-[30px] md:text-[42px] font-extrabold leading-[1.15] tracking-tight">
                  Sell More, Earn More. <br />
                  Hassle-Free Dropshipping with Markaz
                </h1>
                <p className="mt-4 text-[15px] leading-relaxed text-[#C7CCEA]">
                  Join the e-commerce revolution with Markaz Dropshipping. Our user-friendly platform simplifies operations, automates fulfillment, and boosts your bottom line.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/shop')}
                    className="rounded-full bg-[#02BC87] px-7 py-3.5 text-[14.5px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
                  >
                    Start Selling Now
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      downloadCatalogCsv();
                      setExportedDone(true);
                      setTimeout(() => setExportedDone(false), 3000);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-[14px] font-bold text-white hover:bg-white/20 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    {exportedDone ? 'Catalog Downloaded!' : 'Export CSV Catalog'}
                  </button>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="flex justify-center"
              >
                <motion.img
                  animate={{ y: [0, -8, 0] }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  src="/static-pages/images/globe_globe.png"
                  alt="Markaz Dropshipping Global Globe"
                  className="max-h-[420px] w-auto object-contain rounded-2xl shadow-2xl bg-white/5 p-2 cursor-pointer transition-shadow duration-300 hover:shadow-[0_24px_48px_rgba(2,188,135,0.22)]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. Focus on Growth, Not Formalities */}
        <section className="bg-[#F6FAF8] py-16">
          <div className="mx-auto max-w-[1200px] px-5">
            <div className="grid gap-10 md:grid-cols-2 items-center">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/static-pages/images/globe_globe.png"
                  alt="Focus on Growth"
                  className="rounded-2xl shadow-sm border border-[#EAECF0] bg-white p-4 transition-all duration-500 ease-out hover:scale-[1.03] hover:border-[#02BC87] hover:shadow-lg"
                />
              </div>
              <div>
                <h2 className="text-[24px] md:text-[30px] font-extrabold tracking-tight text-[#070A56]">
                  Focus on Growth, Not Formalities.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#475467]">
                  Forget the paperwork. Markaz Dropshipping handles the legalities, logistics, and courier reconciliation, allowing you to focus purely on marketing and sales:
                </p>
                <div className="mt-6 space-y-3">
                  {[
                    'We manage the operational logistics and nationwide Cash on Delivery collection.',
                    'Zero upfront inventory cost — pay only when your customer places a verified order.',
                    'Direct integration with Shopify and WooCommerce stores for automated order syncing.',
                  ].map((txt, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#02BC87] shrink-0 mt-0.5" />
                      <span className="text-[14px] font-medium text-[#344054]">{txt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Our Features (Prepaid and COD payment options) */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-[1200px] px-5">
            <h2 className="text-[26px] font-extrabold text-[#070A56] text-center mb-10">Our Features</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: 'Hassle-Free Pre-Payments',
                  desc: 'Markaz enables you to offer both prepaid and COD payment options, providing a seamless buying experience for your customers.',
                },
                {
                  title: 'Automated Order Fulfillment',
                  desc: 'Orders sync automatically with top couriers (TCS, Leopards, PostEx) for instant tracking and fast dispatch.',
                },
                {
                  title: 'Profit Protection & Transparency',
                  desc: 'Track your margins in real time with transparent PKR pricing and automated weekly wallet settlements.',
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#02BC87] hover:bg-white hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]"
                >
                  <h3 className="text-[17px] font-extrabold text-[#070A56]">{f.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#667085]">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Explore top trending categories */}
        <section className="bg-[#F6FAF8] py-16">
          <div className="mx-auto max-w-[1200px] px-5">
            <h2 className="text-[24px] font-extrabold text-[#070A56] text-center mb-8">
              🔥 Explore top trending categories on Markaz
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {HOME_CATEGORIES.slice(0, 4).map((cat) => (
                <a
                  key={cat.name}
                  href={cat.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(cat.href);
                  }}
                  className="group flex flex-col items-center rounded-2xl border border-[#EAECF0] bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.09)]"
                >
                  <span className="h-24 w-24 overflow-hidden rounded-full border border-[#EAECF0] bg-[#F8FAFB] transition-all duration-300 group-hover:border-[#02BC87] group-hover:shadow-md">
                    <img
                      src={cat.img}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
                    />
                  </span>
                  <span className="mt-3 text-[14px] font-bold text-[#070A56] transition-colors group-hover:text-[#02704D]">{cat.name}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Dropshipping suppliers in Pakistan */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-[1000px] px-5">
            <h2 className="text-[24px] font-extrabold text-[#070A56] mb-4">Dropshipping suppliers in Pakistan</h2>
            <div className="space-y-4 text-[15px] leading-relaxed text-[#475467]">
              <p>
                The hardest part of starting a dropshipping business is finding suppliers who actually deliver in Pakistan. Markaz puts both sides of the market on one platform: 150,000+ products from Pakistani sellers at wholesale prices, delivered with cash on delivery through logistics partners TCS, Leopards and PostEx.
              </p>
              <p>
                For products you can&apos;t find locally, Markaz China adds factory-direct sourcing from Chinese manufacturers — you order through the same account and Markaz manages the shipping to your customer.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Have your own Shopify or WooCommerce store? */}
        <section className="bg-[radial-gradient(120%_160%_at_50%_0%,#10206E_0%,#070A56_60%)] text-white py-16">
          <div className="mx-auto max-w-[900px] px-5 text-center">
            <h2 className="text-[26px] md:text-[32px] font-extrabold">
              Have your own Shopify or WooCommerce store?
            </h2>
            <p className="mt-3 max-w-[55ch] mx-auto text-[15px] leading-relaxed text-white/80">
              Export Markaz products with your own prices as a ready-to-import file. Your store sells, Markaz delivers to your customer — you keep the profit.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => {
                  downloadCatalogCsv();
                  setExportedDone(true);
                  setTimeout(() => setExportedDone(false), 3000);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#02BC87] px-8 py-3.5 text-[14.5px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
              >
                <Download className="w-4 h-4" />
                {exportedDone ? 'Catalog Exported!' : 'Export to my store (CSV)'}
              </button>
            </div>
          </div>
        </section>

        {/* 7. What Our Happy Customers Say */}
        <section className="py-16 bg-[#F8FAFB]">
          <div className="mx-auto max-w-[1100px] px-5">
            <h2 className="text-[24px] font-extrabold text-[#070A56] text-center mb-10">
              What Our Happy Customers Say
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]">
                <p className="text-[14.5px] italic leading-relaxed text-[#344054]">
                  &quot;I can&apos;t recommend Markaz enough! The platform is easy to use, and the product sourcing is automated, which saves me so much time. Their support team is always helpful, making my dropshipping journey enjoyable.&quot;
                </p>
                <p className="mt-4 font-bold text-[13.5px] text-[#070A56]">— Carmen Dela Cruz</p>
              </div>
              <div className="rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]">
                <p className="text-[14.5px] italic leading-relaxed text-[#344054]">
                  &quot;I love how Markaz empowers women entrepreneurs like me. I started my business with zero investment and have already seen great returns. The logistics support is also impressive, making order fulfillment a breeze.&quot;
                </p>
                <p className="mt-4 font-bold text-[13.5px] text-[#070A56]">— Fatima Ali, Pakistan</p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Reseller Profit Calculator */}
        <div className="mx-auto max-w-[1100px] px-5 py-12">
          <section className="rounded-2xl border border-[#EAECF0] bg-white p-6 md:p-8 shadow-sm transition-all duration-300 hover:border-[#02BC87] hover:shadow-md">
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-wide text-[#02704D]">
                  Profit Estimator
                </span>
                <h2 className="mt-1 text-[22px] font-extrabold text-[#070A56]">
                  Calculate your monthly dropshipping profit
                </h2>
                <p className="mt-2 text-[14px] text-[#475467]">
                  Adjust your daily order volume and profit margin per item to see your potential monthly income with zero inventory risk.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <div className="flex justify-between text-[13.5px] font-bold text-[#070A56]">
                      <span>Orders per day</span>
                      <span className="tabular-nums">{dailyOrders} orders/day</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={30}
                      value={dailyOrders}
                      onChange={(e) => setDailyOrders(Number(e.target.value))}
                      className="mt-2 w-full accent-[#02BC87]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[13.5px] font-bold text-[#070A56]">
                      <span>Profit margin per order</span>
                      <span className="tabular-nums">PKR {avgMargin}</span>
                    </div>
                    <input
                      type="range"
                      min={150}
                      max={1500}
                      step={50}
                      value={avgMargin}
                      onChange={(e) => setAvgMargin(Number(e.target.value))}
                      className="mt-2 w-full accent-[#02BC87]"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#D1FADF] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-md">
                <TrendingUp className="w-8 h-8 text-[#02BC87] mx-auto" />
                <p className="mt-2 text-[13px] font-semibold text-[#667085]">
                  Estimated Monthly Profit
                </p>
                <p className="mt-1 text-[34px] font-extrabold text-[#070A56] tabular-nums">
                  PKR {monthlyEarnings.toLocaleString()}
                </p>
                <p className="mt-2 text-[12.5px] text-[#02704D] font-semibold">
                  Paid directly via Cash on Delivery settlement
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* 9. Frequently asked questions */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-[1000px] px-5">
            <h2 className="text-[24px] font-extrabold text-[#070A56] mb-8">Frequently asked questions</h2>
            <div className="space-y-4">
              {[
                {
                  q: 'What is dropshipping?',
                  a: 'Dropshipping means selling products you never keep in stock. Your customer orders from you, the supplier ships the parcel directly to them, and your profit is the difference between the supplier price and your selling price.',
                },
                {
                  q: 'How much investment do I need to start?',
                  a: "None. Joining Markaz is free and you don't buy stock upfront — you only place an order after your customer has ordered from you.",
                },
                {
                  q: 'Do I need a license to dropship in Pakistan?',
                  a: 'Dropshipping is legal in Pakistan and you can start without a license. As your business grows, registration and tax rules apply.',
                },
                {
                  q: 'How do returns and cash on delivery work?',
                  a: 'Markaz manages last-mile Cash on Delivery collection across 200+ cities in Pakistan, and provides a 7-day return window with buyer protection.',
                },
              ].map((faq, i) => (
                <details key={i} open={i === 0} className="rounded-xl border border-[#EAECF0] p-4 transition-all duration-200 hover:border-[#02BC87] hover:bg-[#FAFDFB] hover:shadow-sm">
                  <summary className="cursor-pointer font-bold text-[15px] text-[#070A56]">
                    {faq.q}
                  </summary>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#475467]">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (route === '/blog-post' || route.startsWith('/blog-post/')) {
    const cleanSlug = slug?.startsWith('category/') ? null : slug;
    const urlCategorySlug = slug?.startsWith('category/') ? slug.replace('category/', '') : null;

    const legacyArticle = cleanSlug ? BLOG_ARTICLES.find((a) => a.slug === cleanSlug) : null;
    const realArticle = cleanSlug ? ALL_BLOG_POSTS.find((a) => a.slug === cleanSlug) : null;

    if (legacyArticle || realArticle) {
      const title = realArticle?.title || legacyArticle!.title;
      const category = realArticle?.category || legacyArticle!.category;
      const summary = realArticle?.summary || legacyArticle!.summary;
      const date = realArticle?.date || legacyArticle!.readTime;
      const img = realArticle?.img;
      const bodyParagraphs = legacyArticle
        ? legacyArticle.body
        : [
            summary,
            `Across Pakistan, thousands of online sellers, boutique owners, and home-based entrepreneurs rely on Markaz to source trending products without upfront inventory costs or complex supply-chain hurdles.`,
            `With transparent PKR pricing, nationwide Cash on Delivery via TCS, Leopards, and PostEx, and a 7-day return window, you can confidently apply this guide to grow your online business or shop smarter on Markaz.`,
          ];
      const relatedPosts = ALL_BLOG_POSTS.filter((p) => p.slug !== cleanSlug).slice(0, 4);

      return (
        <main className="bg-white min-h-screen py-10">
          <div className="mx-auto max-w-[820px] px-5">
            <button
              type="button"
              onClick={() => {
                setActiveBlogCategory(null);
                navigate('/blog-post');
              }}
              className="mb-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#02704D] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Markaz Blog
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <div className="badges is-green">
                <span className="text_label_md is_green">{category}</span>
              </div>
              <span className="text-[13px] text-[#667085]">{date}</span>
            </div>

            <h1 className="mt-3 text-[28px] md:text-[36px] font-extrabold leading-[1.2] text-[#070A56]">
              {title}
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-[#475467] font-medium">
              {summary}
            </p>

            {img && (
              <div className="group mt-6 overflow-hidden rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] aspect-video transition-all duration-300 hover:border-[#02BC87] hover:shadow-md">
                <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
              </div>
            )}

            <div className="mt-7 space-y-4 border-t border-[#EAECF0] pt-6 text-[15.5px] leading-[1.8] text-[#344054]">
              {bodyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-9 rounded-2xl border border-[#EAECF0] bg-[#F6FAF8] p-6 flex flex-wrap items-center justify-between gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#02BC87] hover:shadow-md">
              <div>
                <h2 className="text-[17px] font-extrabold text-[#070A56]">
                  Ready to explore Markaz?
                </h2>
                <p className="text-[13.5px] text-[#475467]">
                  Browse 150,000+ products or start reselling with zero investment.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="rounded-full bg-[#02BC87] px-6 py-2.5 text-[13.5px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
                >
                  Shop Now
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/reseller-pk')}
                  className="rounded-full border border-[#070A56]/20 bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#070A56] hover:border-[#02BC87] transition-colors"
                >
                  Start Reselling
                </button>
              </div>
            </div>

            <div className="mt-12">
              <h2 className="text-[20px] font-extrabold text-[#070A56] mb-5">More from Markaz Blog</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {relatedPosts.map((rp) => (
                  <a
                    key={rp.slug}
                    href={`/blog-post/${rp.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/blog-post/${rp.slug}`);
                    }}
                    className="blog-listing__card"
                  >
                    <div className="blog-listing__card-img-wrap">
                      <img src={rp.img} alt={rp.title} loading="lazy" className="blog-listing__card-img" />
                    </div>
                    <div className="blog-listing__card-body">
                      <div className="badges is-green">
                        <div className="text_label_md is_green">{rp.category}</div>
                      </div>
                      <div className="blog-listing__card-title">{rp.title}</div>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                        <time className="text-[12px] text-[#98A2B3]">{rp.date}</time>
                        <span className="blog-listing__card-read">Read →</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </main>
      );
    }

    const effectiveCategory =
      activeBlogCategory ||
      (urlCategorySlug
        ? BLOG_CATEGORIES.find(
            (c) => c.name.toLowerCase().replace(/\s+/g, '-') === urlCategorySlug.toLowerCase()
          )?.name ?? null
        : null);

    const visibleSections = effectiveCategory
      ? BLOG_SECTIONS.filter((sec) => sec.heading.toLowerCase() === effectiveCategory.toLowerCase())
      : BLOG_SECTIONS;

    return (
      <main className="bg-white min-h-screen">
        <header className="blog-listing__page-header">
          <h1 className="m-0 text-[26px] md:text-[32px] font-semibold tracking-tight text-[#070A56]">
            Markaz Blog
          </h1>
          <p className="m-0 mt-1.5 text-[13.5px] md:text-[14.5px] text-[#475467]">
            Dropshipping, business ideas and earning guides for Pakistan.
          </p>
        </header>

        <div className="blog-listing">
          <nav aria-label="Blog categories" className="flex flex-wrap gap-2 mb-8">
            {effectiveCategory && (
              <button
                type="button"
                onClick={() => {
                  setActiveBlogCategory(null);
                  navigate('/blog-post');
                }}
                className="inline-flex items-center rounded-full border border-[#02BC87] bg-[#E3F4E7] px-3.5 py-1.5 text-[13px] font-semibold text-[#02704D]"
              >
                All posts ✕
              </button>
            )}
            {BLOG_CATEGORIES.map((cat) => {
              const catSlug = cat.name.toLowerCase().replace(/\s+/g, '-');
              const isActive = effectiveCategory?.toLowerCase() === cat.name.toLowerCase();
              return (
                <a
                  key={cat.name}
                  href={`/blog-post/category/${catSlug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveBlogCategory(isActive ? null : cat.name);
                  }}
                  className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'border-[#02BC87] bg-[#E3F4E7] text-[#02704D]'
                      : 'border-[#EAECF0] bg-white text-[#070A56] hover:border-[#02BC87] hover:text-[#02704D]'
                  }`}
                >
                  {cat.name}
                  <span className="ml-1.5 text-[11.5px] text-[#98A2B3]">{cat.count}</span>
                </a>
              );
            })}
          </nav>

          {visibleSections.map((section) => (
            <section key={section.heading} className="blog-listing__section">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="blog-listing__section-heading">{section.heading}</h2>
                {section.heading !== 'Latest from across the blog' && !effectiveCategory && (
                  <button
                    type="button"
                    onClick={() => setActiveBlogCategory(section.heading)}
                    className="text-[13px] font-semibold text-[#02704D] hover:underline shrink-0"
                  >
                    Filter category →
                  </button>
                )}
              </div>
              <div className="blog-listing__grid">
                {section.items.map((post) => (
                  <a
                    key={`${section.heading}-${post.slug}`}
                    className="blog-listing__card"
                    href={`/blog-post/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/blog-post/${post.slug}`);
                    }}
                  >
                    <div className="blog-listing__card-img-wrap">
                      <img
                        alt={post.title}
                        loading="lazy"
                        width={640}
                        height={360}
                        className="blog-listing__card-img"
                        src={post.img}
                      />
                    </div>
                    <div className="blog-listing__card-body">
                      <div className="badges is-green">
                        <div className="text_label_md is_green">{post.category}</div>
                      </div>
                      <div className="blog-listing__card-title">{post.title}</div>
                      <p className="blog-listing__card-summary">{post.summary}</p>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                        <time className="text-[12px] text-[#98A2B3]">{post.date}</time>
                        <span className="blog-listing__card-read">Read →</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    );
  }

  if (route === '/terms-and-conditions' || route === '/privacy-and-confidentiality') {
    const isTerms = route === '/terms-and-conditions';
    return (
      <main className="bg-white min-h-screen py-10">
        <div className="mx-auto max-w-[820px] px-5">
          <h1 className="text-[28px] font-extrabold text-[#070A56]">
            {isTerms ? 'Terms & Conditions' : 'Privacy & Confidentiality'}
          </h1>
          <p className="mt-2 text-[13px] text-[#667085]">Markaz Inc. · Effective 2026</p>
          <div className="mt-6 space-y-4 text-[14.5px] leading-[1.75] text-[#475467]">
            {isTerms ? (
              <>
                <p>
                  Welcome to Markaz. By placing an order, reselling products, or accessing the Markaz Dropshipping Portal, you agree to comply with our marketplace, Cash on Delivery, and 7-day return policies.
                </p>
                <p>
                  All local Pakistani orders are delivered within 3–5 business days, and Markaz China factory-direct orders are fulfilled within 10–17 days with freight and customs managed by Markaz.
                </p>
                <p>
                  Resellers are responsible for transparent customer pricing. Profit margins are disbursed after successful order delivery and return window clearance.
                </p>
              </>
            ) : (
              <>
                <p>
                  Markaz respects your privacy and protects personal order, delivery, and payout information across our web marketplace and mobile application.
                </p>
                <p>
                  Contact details (name, phone number, city, and street address) are used strictly for order fulfillment, courier coordination, and buyer protection support.
                </p>
                <p>
                  For privacy inquiries, contact hello@markaz.app or visit our Islamabad office at Street No. 34, Sector G-9/1.
                </p>
              </>
            )}
          </div>
        </div>
      </main>
    );
  }

  if (route === '/reseller-pk') {
    const highlightCards = [
      {
        img: '/static-pages/images/reseller_ok.avif',
        title: 'Quality Products',
        desc: 'Discover over 150,000 quality products across 20+ categories at Markaz. We source directly from top manufacturers and suppliers, ensuring you get the best items at wholesale prices.',
      },
      {
        img: '/static-pages/images/reseller_ok-1.avif',
        title: 'Doorstep Delivery',
        desc: 'Markaz partners with the leading logistics partners, including TCS, Leopards, and PostEx, for quick and efficient deliveries to our resellers and their customers.',
      },
      {
        img: '/static-pages/images/reseller_ok-2.avif',
        title: 'Higher Earnings',
        desc: 'Resellers choose their preferred commissions and sales channels, while we ensure the fastest payouts in the industry.',
      },
    ];

    const benefitCards = [
      {
        icon: '/static-pages/images/savings-1-47-201.avif',
        title: 'Zero investment requirement',
        desc: 'Our resellers are happy earning an income by working hard. They do not require any investment to start their business.',
      },
      {
        icon: '/static-pages/images/order-confirmed-2-3-201.avif',
        title: 'Sell in your social circle',
        desc: 'Resellers leverage their network by sharing on Facebook, Instagram, Whatsapp, etc., to sell effectively.',
      },
      {
        icon: '/static-pages/images/money-transfer-2-4-201.avif',
        title: 'We make it easy by handling deliveries and cash collection',
        desc: 'Homemakers and students are busy with many things. We manage the delivery, cash on delivery processes, and guarantee quality-related returns and refunds.',
      },
    ];

    const features = [
      {
        icon: '/static-pages/images/web-20development-20_-20online-2c-20website-2c-20internet-2c-20www-2c-20keyboard-2c-20mouse-2c-20wheelbarrow.avif',
        title: '150,000+ products',
        desc: 'Our resellers access a curated list of diverse products: clothing, home goods, appliances, Islamic items, toys, and electronics, catering to various consumer needs.',
      },
      {
        icon: '/static-pages/images/rocket-boy-26-201.avif',
        title: 'Fastest Growing Community',
        desc: 'With 3 Million + downloads, we are the most significant and fastest-growing community of resellers in Pakistan.',
      },
      {
        icon: '/static-pages/images/dream-73-201.avif',
        title: '90% Cities Covered',
        desc: 'Most comprehensive doorstep delivery network. Our logistics partners Leopards, TCS and PostEx promise the quickest delivery time.',
      },
      {
        icon: '/static-pages/images/daenerys-targaryen-93-201.avif',
        title: 'Empowering Women',
        desc: 'Only 20% of women are part of the workforce in Pakistan. With 50% + resellers being women, we empower Pakistani women to become a part of the workforce and play a role in the economy.',
      },
      {
        icon: '/static-pages/images/bitcoin-46-201.avif',
        title: 'Highest Earning',
        desc: 'Our resellers earn as high as 50%, Empowering them to earn more and improve their lifestyle.',
      },
      {
        icon: '/static-pages/images/money-transfer-3-18-201.avif',
        title: 'Loved by customers',
        desc: '80%+ of our customers would be highly disappointed if Markaz stopped existing. Affirming our resolve to provide better services.',
      },
    ];

    const testimonials = [
      {
        quote:
          'Markaz has provided me with the tools I need to succeed in reselling. The fast delivery and quality products have helped me grow my customer base quickly. I\'m grateful for this opportunity!',
        name: 'Maham Rangoonwala',
      },
      {
        quote:
          'Joining Markaz has been a life-changing experience for me. I started with zero investment and now earn up to PKR 100,000 monthly! The product variety is impressive, and the app is super easy to use.',
        name: 'Sadia Malik',
      },
      {
        quote:
          'Markaz has allowed me to tap into the Pakistani market without any upfront costs. I love the quality of the products and the support from the community. It\'s a great platform for anyone looking to start reselling.',
        name: 'Maham Ali',
      },
      {
        quote:
          'I was looking for a way to earn extra income, and Markaz has exceeded my expectations. The delivery system is efficient, and I appreciate the flexibility of setting my own commissions. Highly recommended!',
        name: 'Umair Khan',
      },
      {
        quote:
          'Markaz is a fantastic platform for new entrepreneurs. I started selling from home, and the earnings have been substantial. The logistics support is excellent, making it easy to manage my sales.',
        name: 'Wali Ullah Shaikh',
      },
      {
        quote:
          'I love being part of the Markaz community! The app is user-friendly, and I can access over 150,000 products. It\'s empowering to earn money while working from home, and the support is always there when I need it.',
        name: 'Hina Raza',
      },
      {
        quote:
          'Markaz has revolutionized my approach to online selling. The potential to earn up to PKR 100,000 monthly is real! The variety of products ensures I can cater to my customers\' needs effectively.',
        name: 'Kumail Khan',
      },
      {
        quote:
          'I started my reselling journey with Markaz, and I couldn\'t be happier. The platform is designed for success, and I appreciate the quick payouts. It\'s a great way to earn while managing my own schedule.',
        name: 'Imran Syed',
      },
      {
        quote:
          'Markaz has made it easy for me to start my online business without any investment. The quality products and fast delivery options have helped me build trust with my customers. I highly recommend it!',
        name: 'Aniqa Mujtaba',
      },
    ];

    const resellerFaqs = [
      {
        q: 'What is reselling?',
        a: 'Reselling means selling products without keeping any stock. You pick products in the Markaz app, share them with your circle on WhatsApp, Facebook or Instagram, and add your own margin. When someone orders, Markaz delivers the parcel and collects the payment.',
      },
      {
        q: 'Can I really start with zero investment?',
        a: "Yes. You don't buy stock upfront — you only place an order on Markaz after your customer has confirmed theirs, so no starting capital is needed.",
      },
      {
        q: 'Is the Markaz app free?',
        a: 'Yes. The app is free to download and use — there is no signup or membership fee.',
      },
      {
        q: 'How do I get paid?',
        a: 'You set your own margin on top of the wholesale price. Markaz collects the payment from your customer on delivery, and your profit is paid out to you after the order is delivered.',
      },
      {
        q: 'Does Markaz deliver cash on delivery across Pakistan?',
        a: 'Yes. Orders are delivered with cash on delivery through logistics partners TCS, Leopards and PostEx, covering 90% of cities in Pakistan.',
      },
      {
        q: 'What products can I resell?',
        a: 'Over 150,000 products across 20+ categories — clothing, home goods, kitchenware, appliances, Islamic items, toys and electronics — all at wholesale prices.',
      },
    ];

    return (
      <main className="bg-white min-h-screen text-[#101828]">
        {/* 1. Reseller Hero */}
        <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_65%)] text-white py-14">
          <div className="mx-auto max-w-[1200px] px-5">
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1 text-[12px] font-semibold text-[#D7FFB0]">
                  ✦ Markaz Reseller App Pakistan
                </span>
                <h1 className="mt-4 text-[30px] md:text-[42px] font-extrabold leading-[1.15] tracking-tight">
                  Start your business with zero investment
                </h1>
                <p className="mt-4 text-[16px] leading-relaxed text-[#C7CCEA]">
                  Hundreds of thousands of resellers making up to PKR 100,000 monthly.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.markaz.app&pcampaignid=web_share"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#02BC87] px-7 py-3.5 text-[14.5px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
                  >
                    <Smartphone className="w-4 h-4" />
                    Download the App
                  </a>
                  <button
                    type="button"
                    onClick={() => navigate('/shop')}
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-[14px] font-bold text-white hover:bg-white/20 transition-colors"
                  >
                    Browse Products
                  </button>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="flex justify-center"
              >
                <motion.img
                  animate={{ y: [0, -8, 0] }}
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  src="/static-pages/images/phone_mockup.png"
                  alt="Markaz Reseller App"
                  className="max-h-[440px] w-auto object-contain drop-shadow-2xl cursor-pointer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/static-pages/images/globe_globe.png';
                  }}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. Unlock Your Potential */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[900px] px-5 text-center">
            <h2 className="text-[26px] md:text-[34px] font-extrabold leading-[1.25] tracking-tight text-[#070A56]">
              Unlock Your Potential with Markaz: Earn Up to PKR 100,000 Monthly!
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#475467]">
              Join the social commerce revolution in Pakistan with Markaz, where you can explore an extensive marketplace of in-demand products. Start your online business and sell from the comfort of your home. Our app is designed with user-friendliness in mind, utilizing advanced technology to ensure you have the best experience possible. Together, we aim to create over 1 million micro-entrepreneurs in Pakistan!
            </p>
            <div className="mt-7">
              <a
                href="https://play.google.com/store/apps/details?id=com.markaz.app&pcampaignid=web_share"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#92D951] px-8 py-3.5 text-[14.5px] font-extrabold text-[#070A56] hover:bg-[#AAE571] transition-colors"
              >
                Download the App
              </a>
            </div>
          </div>
        </section>

        {/* 3. Three Core Highlights (Quality Products, Doorstep Delivery, Higher Earnings) */}
        <section className="py-10 bg-white">
          <div className="mx-auto max-w-[1200px] px-5">
            <div className="grid gap-6 md:grid-cols-3">
              {highlightCards.map((card) => (
                <div
                  key={card.title}
                  className="group rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-[#02BC87] hover:bg-white hover:shadow-[0_14px_30px_rgba(7,10,86,0.09)]"
                >
                  <div className="bg-[#EEF4F0] p-6 flex items-center justify-center h-[210px] overflow-hidden">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="max-h-[175px] w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.08]"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="text-[18px] font-extrabold leading-snug text-[#070A56]">{card.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#475467]">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Benefits of becoming a Markaz reseller */}
        <section className="bg-[#F6FAF8] py-16">
          <div className="mx-auto max-w-[1200px] px-5">
            <div className="grid gap-10 md:grid-cols-2 items-center">
              <div>
                <h2 className="text-[26px] md:text-[32px] font-extrabold leading-[1.2] text-[#070A56]">
                  Benefits of becoming a Markaz reseller
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-[#475467]">
                  Markaz is revolutionizing eCommerce in Pakistan, empowering our resellers to earn up to PKR 100,000 each month by collaborating with the best suppliers and fostering a strong reseller network.
                </p>
                <div className="mt-6">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.markaz.app&pcampaignid=web_share"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#92D951] px-7 py-3 text-[14.5px] font-extrabold text-[#070A56] hover:bg-[#AAE571] transition-colors"
                  >
                    Download the App
                  </a>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src="/static-pages/images/man-20on-20a-20globe-203d-20illustration.avif"
                  alt="Global Reselling"
                  className="max-h-[340px] w-auto object-contain transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-105"
                />
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {benefitCards.map((item) => (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.09)]"
                >
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="h-14 w-14 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                  />
                  <h3 className="mt-4 text-[17px] font-extrabold leading-snug text-[#070A56]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#667085]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Our Features */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-[1200px] px-5">
            <h2 className="text-[26px] md:text-[32px] font-extrabold leading-[1.2] text-[#070A56] text-center mb-10">
              Our Features
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feat) => (
                <div
                  key={feat.title}
                  className="group rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#02BC87] hover:bg-white hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]"
                >
                  <img
                    src={feat.icon}
                    alt={feat.title}
                    className="h-14 w-14 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                  />
                  <h3 className="mt-4 text-[17px] font-extrabold leading-snug text-[#070A56]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#667085]">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Reselling apps in Pakistan: earning from home */}
        <section className="py-14 bg-[#F8FAFB] border-y border-[#EAECF0]">
          <div className="mx-auto max-w-[1000px] px-5">
            <h2 className="text-[24px] md:text-[28px] font-extrabold leading-[1.25] text-[#070A56] mb-4">
              Reselling apps in Pakistan: earning from home
            </h2>
            <div className="space-y-4 text-[15px] leading-relaxed text-[#475467]">
              <p>
                Reselling apps have made earning from home a normal job in Pakistan — homemakers, students and salaried people sell in their spare time without renting a shop or buying stock. The model is simple: pick products at wholesale price, share them with your circle on WhatsApp or Facebook, add your margin, and the app delivers the parcel and collects the cash. Start by browsing{' '}
                <a
                  href="/shop/categories"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/shop/categories');
                  }}
                  className="font-semibold text-[#02704D] underline hover:text-[#070A56]"
                >
                  all categories on Markaz
                </a>{' '}
                to see what sells in your circle —{' '}
                <a
                  href="/shop/home-page/Home%20Essentials"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/shop/home-page/Home%20Essentials');
                  }}
                  className="font-semibold text-[#02704D] underline hover:text-[#070A56]"
                >
                  Home Essentials
                </a>{' '}
                and{' '}
                <a
                  href="/shop/home-page/Kitchenware"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/shop/home-page/Kitchenware');
                  }}
                  className="font-semibold text-[#02704D] underline hover:text-[#070A56]"
                >
                  Kitchenware
                </a>{' '}
                are popular first picks because customers reorder them.
              </p>
              <p>
                If you would rather run a proper online store, the{' '}
                <a
                  href="/dropshipping-portal"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/dropshipping-portal');
                  }}
                  className="font-semibold text-[#02704D] underline hover:text-[#070A56]"
                >
                  Markaz dropshipping portal
                </a>{' '}
                connects the same catalogue to Shopify and WooCommerce stores. And before choosing an app, compare your options: our guides{' '}
                <a
                  href="/blog-post/best-local-dropshipping-apps-in-pakistan"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/blog-post/best-local-dropshipping-apps-in-pakistan');
                  }}
                  className="font-semibold text-[#02704D] underline hover:text-[#070A56]"
                >
                  reselling apps in Pakistan compared
                </a>{' '}
                and{' '}
                <a
                  href="/blog-post/how-to-start-dropshipping-in-pakistan-without-investment"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/blog-post/how-to-start-dropshipping-in-pakistan-without-investment');
                  }}
                  className="font-semibold text-[#02704D] underline hover:text-[#070A56]"
                >
                  how to start reselling with zero investment
                </a>{' '}
                break down products, payouts and cash on delivery in plain numbers.
              </p>
            </div>
          </div>
        </section>

        {/* 7. Mid-Page CTA Banner */}
        <section className="bg-[radial-gradient(120%_160%_at_50%_0%,#10206E_0%,#070A56_65%)] text-white py-14">
          <div className="mx-auto max-w-[900px] px-5 text-center">
            <h2 className="text-[26px] md:text-[32px] font-extrabold leading-[1.25]">
              Start your very own online reselling business with Markaz App.
            </h2>
            <div className="mt-6">
              <a
                href="https://play.google.com/store/apps/details?id=com.markaz.app&pcampaignid=web_share"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#02BC87] px-8 py-3.5 text-[15px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
              >
                <Smartphone className="w-4 h-4" />
                Download the App
              </a>
            </div>
          </div>
        </section>

        {/* 8. What Our Happy Customers Say */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-[1200px] px-5">
            <h2 className="text-[26px] md:text-[32px] font-extrabold leading-[1.2] text-[#070A56] text-center mb-10">
              What Our Happy Customers Say
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:bg-white hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]"
                >
                  <p className="text-[14px] leading-relaxed text-[#344054]">&quot;{t.quote}&quot;</p>
                  <p className="mt-4 font-extrabold text-[14px] text-[#070A56]">— {t.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Our World Class Backers */}
        <section className="py-12 bg-[#F6FAF8]">
          <div className="mx-auto max-w-[1100px] px-5">
            <div className="rounded-3xl bg-[#070A56] text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(7,10,86,0.22)]">
              <div className="flex flex-wrap items-center justify-center gap-8">
                <div className="group rounded-xl bg-white px-5 py-3 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <img
                    src="/static-pages/images/ycombinator-ar21-201.png"
                    alt="Y Combinator"
                    className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="group rounded-xl bg-white px-5 py-3 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <img
                    src="/static-pages/images/card-1.png"
                    alt="Markaz Investor"
                    className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
              <h2 className="text-[24px] md:text-[30px] font-extrabold leading-[1.2] text-center md:text-right">
                Our World Class Backers
              </h2>
            </div>
          </div>
        </section>

        {/* 10. Frequently asked questions */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-[1000px] px-5">
            <h2 className="text-[26px] font-extrabold leading-[1.2] text-[#070A56] mb-8">
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {resellerFaqs.map((faq, i) => (
                <details key={i} open={i === 0} className="rounded-xl border border-[#EAECF0] p-4 transition-all duration-200 hover:border-[#02BC87] hover:bg-[#FAFDFB] hover:shadow-sm">
                  <summary className="cursor-pointer font-bold text-[15px] text-[#070A56]">
                    {faq.q}
                  </summary>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#475467]">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Become a Markaz Reseller Now! Be Bold and Independent */}
        <section className="bg-[#F6FAF8] py-16 border-t border-[#EAECF0]">
          <div className="mx-auto max-w-[1150px] px-5">
            <div className="grid gap-10 md:grid-cols-2 items-center">
              <div>
                <h2 className="text-[26px] md:text-[34px] font-extrabold leading-[1.2] text-[#070A56]">
                  Become a Markaz Reseller Now! Be Bold and Independent
                </h2>
                <p className="mt-4 text-[15.5px] leading-relaxed text-[#475467]">
                  Markaz facilitates every Pakistani to earn online by starting their own business. We provide personally curated quality products at a wholesale price. Our members get the flexibility of working from home and spending more time with their families.
                </p>
                <div className="mt-7">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.markaz.app&pcampaignid=web_share"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#92D951] px-8 py-3.5 text-[15px] font-extrabold text-[#070A56] hover:bg-[#AAE571] transition-colors"
                  >
                    Download the App
                  </a>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src="/static-pages/images/marketing-5-46-201.png"
                  alt="Become a Markaz Reseller"
                  className="max-h-[340px] w-auto object-contain transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (route === '/sell-on-shopify') {
    const shopifyFaqs = [
      {
        q: 'Do I need to install a Shopify app?',
        a: "No. This is a CSV you import through Shopify's built-in importer. Nothing is installed in your store and there is no monthly app fee.",
      },
      {
        q: 'Will re-importing create duplicate products?',
        a: 'Not if you tick “Overwrite products with matching handles”. Shopify matches on the handle in the file and updates those products in place.',
      },
      {
        q: 'Do my customers see that products come from Markaz?',
        a: 'No. Supplier names are deliberately excluded from the file, and the Vendor field is yours — type your brand name at the download step and it applies to every product.',
      },
      {
        q: 'Does stock sync automatically?',
        a: "No. An export is a snapshot of that day's prices and stock. Re-export before campaigns and at least weekly — re-exports are free, so staying current costs only a few clicks.",
      },
      {
        q: 'Who delivers, and how do I get paid?',
        a: 'Markaz delivers anywhere in Pakistan. When your store sells, you place that order on Markaz using the SKU from the line item, and you keep the difference between your price and the Markaz price.',
      },
      {
        q: 'What if an image fails to import?',
        a: "Tell the Markaz team. Every exported image is served through our own normalising proxy specifically so Shopify's media validator accepts it, and we investigate anything it still rejects.",
      },
    ];

    return (
      <main className="bg-white min-h-screen text-[#101828]">
        {/* 1. Shopify Hero */}
        <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_55%)] text-white py-14 md:py-16">
          <div className="mx-auto w-full max-w-[1100px] px-5">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1 text-[12px] font-semibold text-[#D7FFB0]">
                  Free for every Markaz reseller
                </span>
                <h1 className="mt-4 text-[30px] md:text-[42px] font-extrabold leading-[1.15] tracking-tight">
                  Sell Markaz products on your Shopify store
                </h1>
                <p className="mt-4 text-[15.5px] leading-relaxed text-[#C7CCEA] max-w-[58ch]">
                  Download a Shopify-ready CSV of the products you choose, at the prices you set. Shopify&apos;s own importer does the rest — images, variants and descriptions arrive with it. No app to install, no monthly fee, nothing to sync.
                </p>
                <ul className="mt-6 space-y-2.5 text-[14px] text-white/90">
                  {[
                    "A real Shopify CSV — Products → Import and you're done",
                    'Products arrive as drafts, so nothing goes live unreviewed',
                    'Your prices, and your own brand in the Vendor field',
                    'Markaz delivers across Pakistan, prepaid or cash on delivery',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#02BC87] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      downloadCatalogCsv('shopify', exportMargin, vendorName);
                      setExportedDone(true);
                      setTimeout(() => setExportedDone(false), 3000);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#02BC87] px-6 py-3 text-[14px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    {exportedDone ? 'Shopify CSV Downloaded!' : 'Download Shopify CSV'}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/export-product-data')}
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[14px] font-bold text-white hover:bg-white/20 transition-colors"
                  >
                    Open the export tool
                  </button>
                </div>
              </div>

              {/* Interactive Quick Export Card */}
              <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm p-6 text-white transition-all duration-300 hover:border-[#02BC87]/70 hover:shadow-[0_18px_40px_rgba(2,6,40,0.4)]">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[13px] font-bold uppercase tracking-wide text-[#92D951]">
                    Quick Shopify CSV Builder
                  </span>
                  <img src="/static-pages/images/shhopify.png" alt="Shopify" className="h-6 w-auto object-contain bg-white rounded px-1.5 py-0.5 transition-transform duration-300 hover:scale-105" />
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#C7CCEA] mb-1">
                      Store Vendor / Brand Name
                    </label>
                    <input
                      type="text"
                      value={vendorName}
                      onChange={(e) => setVendorName(e.target.value)}
                      placeholder="e.g. Lahore Essentials"
                      className="w-full rounded-xl border border-white/20 bg-[#070A56]/70 px-3.5 py-2.5 text-[14px] text-white placeholder-white/40 outline-none focus:border-[#02BC87]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[12.5px] font-semibold text-[#C7CCEA] mb-1">
                      <span>Your Profit Margin per Product</span>
                      <span className="text-[#92D951] font-extrabold">PKR {exportMargin}</span>
                    </div>
                    <input
                      type="range"
                      min={150}
                      max={1500}
                      step={50}
                      value={exportMargin}
                      onChange={(e) => setExportMargin(Number(e.target.value))}
                      className="w-full accent-[#02BC87]"
                    />
                  </div>
                  <div className="rounded-xl bg-[#070A56]/70 border border-white/10 p-3 text-[12.5px] text-[#C7CCEA] space-y-1">
                    <div className="flex justify-between">
                      <span>Products included:</span>
                      <span className="font-bold text-white">50 curated items</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Initial status:</span>
                      <span className="font-bold text-white">Draft (ready to review)</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      downloadCatalogCsv('shopify', exportMargin, vendorName);
                      setExportedDone(true);
                      setTimeout(() => setExportedDone(false), 3000);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#92D951] px-5 py-3 text-[14px] font-extrabold text-[#070A56] hover:bg-[#AAE571] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    {exportedDone ? 'CSV Exported!' : 'Generate Shopify CSV'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Four Steps: From Markaz to your Shopify store */}
        <section className="mx-auto w-full max-w-[1100px] px-5 py-12 md:py-16">
          <h2 className="text-[26px] md:text-[32px] font-extrabold text-[#070A56]">
            From Markaz to your Shopify store
          </h2>
          <p className="mt-2 text-[15px] text-[#475467]">
            Four steps. Choosing the products is the longest part.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '1',
                title: 'Favourite what you want to sell',
                desc: 'Tap the heart on any Markaz product, Pakistan or China. Your favourites are the catalogue the export tool reads from.',
              },
              {
                step: '2',
                title: 'Set your prices',
                desc: 'Apply one margin across everything, or price products individually. You always see the full breakdown — Markaz price, delivery, COD fee, and your profit on each sale.',
              },
              {
                step: '3',
                title: 'Download the Shopify CSV',
                desc: "One file shaped for Shopify's importer: product type and tags filled from Markaz categories, variants on their own rows, images attached.",
              },
              {
                step: '4',
                title: 'Products → Import',
                desc: 'Upload it in your Shopify admin and tick “Overwrite products with matching handles”. Everything lands as drafts for you to review and publish.',
              },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:bg-white hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#070A56] text-[13px] font-extrabold text-white">
                  {s.step}
                </span>
                <h3 className="mt-4 text-[16px] font-extrabold text-[#070A56]">{s.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#475467]">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. What Shopify does with the file */}
        <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
          <div className="rounded-2xl border border-[#D1FADF] bg-[#F6FAF8] p-6 md:p-8 transition-all duration-300 hover:border-[#02BC87] hover:shadow-md">
            <h2 className="text-[22px] font-extrabold text-[#070A56]">
              What Shopify does with the file
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#344054]">
              Each product carries a handle built from its name and Markaz ID, and that handle is how Shopify recognises it. Import a fresh export later and Shopify updates those same products in place rather than creating duplicates — your published and unpublished choices survive while prices and stock refresh. Product type and tags arrive pre-filled from Markaz categories so collections and filters work immediately; for Shopify&apos;s own product-category field, accept the suggestion it offers from the title.
            </p>
          </div>
        </section>

        {/* 4. Set your Shopify store up like this */}
        <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
          <h2 className="text-[24px] font-extrabold text-[#070A56] mb-6">
            Set your Shopify store up like this
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                title: 'Store currency: PKR',
                desc: 'Export files carry plain rupee numbers, so a PKR 1,500 product would list as $1,500 in a USD store.',
              },
              {
                title: 'Payments: prepaid or COD',
                desc: 'Both work. You place every Markaz order manually, so match your Shopify checkout to how you intend to place it.',
              },
              {
                title: 'Flat-rate shipping',
                desc: 'COD products carry delivery plus a cash-handling fee, set per product — the export’s pricing step shows each product’s real figures. Set a flat rate to cover them, or build them into your prices. Never weight-based — exported products carry no weight.',
              },
              {
                title: 'China products stay prepaid',
                desc: 'China-sourced items cannot be sold cash on delivery and take 10–17 days door-to-door. That note is already written into their descriptions.',
              },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]">
                <h3 className="text-[16.5px] font-extrabold text-[#070A56]">{card.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#475467]">{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] p-6 transition-all duration-300 hover:border-[#02BC87] hover:bg-white hover:shadow-sm">
            <h3 className="text-[16px] font-extrabold text-[#070A56]">The limits</h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#475467]">
              Up to 50 products per export and 100 new products per day. Re-exporting products you have already exported is always free, so refreshing prices and stock costs you nothing. The tool is free for every Markaz reseller.
            </p>
          </div>
        </section>

        {/* 5. Shopify questions */}
        <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
          <h2 className="text-[24px] font-extrabold text-[#070A56] mb-6">Shopify questions</h2>
          <div className="space-y-3">
            {shopifyFaqs.map((faq, i) => (
              <details key={i} open={i === 0} className="rounded-xl border border-[#EAECF0] p-4 transition-all duration-200 hover:border-[#02BC87] hover:bg-[#FAFDFB] hover:shadow-sm">
                <summary className="cursor-pointer font-bold text-[15px] text-[#070A56]">
                  {faq.q}
                </summary>
                <p className="mt-2 text-[14px] leading-relaxed text-[#475467]">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 6. Not on Shopify? */}
        <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
          <h2 className="text-[22px] font-extrabold text-[#070A56] mb-5">Not on Shopify?</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href="/sell-on-woocommerce"
              onClick={(e) => {
                e.preventDefault();
                navigate('/sell-on-woocommerce');
              }}
              className="flex items-center justify-between rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:bg-white hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]"
            >
              <div>
                <h3 className="text-[16px] font-extrabold text-[#070A56]">
                  Selling on WooCommerce instead
                </h3>
                <p className="mt-1 text-[13.5px] text-[#475467]">
                  WordPress CSV guide with simple and variable product support
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#02704D] shrink-0" />
            </a>
            <a
              href="/export-product-data"
              onClick={(e) => {
                e.preventDefault();
                navigate('/export-product-data');
              }}
              className="flex items-center justify-between rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:bg-white hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]"
            >
              <div>
                <h3 className="text-[16px] font-extrabold text-[#070A56]">
                  See exactly what is inside the export file
                </h3>
                <p className="mt-1 text-[13.5px] text-[#475467]">
                  Inspect columns, SKUs, image links, and Excel format options
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#02704D] shrink-0" />
            </a>
          </div>
        </section>

        {/* 7. Bottom CTA */}
        <section className="mx-auto w-full max-w-[1100px] px-5 pb-16 md:pb-20">
          <div className="rounded-3xl bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_65%)] p-8 md:p-12 text-center text-white">
            <h2 className="text-[24px] md:text-[30px] font-extrabold">
              Ready to stock your Shopify store?
            </h2>
            <p className="mt-2 text-[15px] text-[#C7CCEA]">
              Favourite a few products on Markaz, then open the export tool and download your first CSV.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/export-product-data')}
                className="rounded-full bg-[#02BC87] px-7 py-3 text-[14.5px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
              >
                Open the export tool
              </button>
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="rounded-full border border-white/30 bg-white/10 px-7 py-3 text-[14.5px] font-bold text-white hover:bg-white/20 transition-colors"
              >
                Browse products first
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (route === '/sell-on-woocommerce') {
    const wooFaqs = [
      {
        q: 'Do I need a paid plugin?',
        a: 'No. WooCommerce ships with a CSV product importer and the export file is built for it. Nothing to buy, nothing to subscribe to.',
      },
      {
        q: 'My import skipped everything with “No matching product exists to update”.',
        a: 'That means “Update existing products” was ticked while those products were not yet in your store — update-only mode never creates anything. Re-run the same file with the box unchecked and they will all be created.',
      },
      {
        q: 'Products imported as out of stock with no price. Why?',
        a: 'That is the signature of an older export file, where single-variant products were written as variable parents. Delete those drafts and import a fresh export — single-option products now arrive as simple products carrying price and stock directly.',
      },
      {
        q: 'Why is my export split into several files?',
        a: 'Because WooCommerce downloads every product image while importing, and one large file exhausts the execution limit on shared hosting. Parts are sized to import comfortably; run them in order.',
      },
      {
        q: 'Do my customers see Markaz?',
        a: 'No. Supplier names are left out of the file entirely, and products carry your prices and your own branding.',
      },
      {
        q: 'Who handles delivery?',
        a: "Markaz, anywhere in Pakistan. Your store's order line carries a SKU identifying the exact Markaz product and variant; you place that order on Markaz and keep the margin.",
      },
    ];

    return (
      <main className="bg-white min-h-screen text-[#101828]">
        <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_55%)] text-white py-14 md:py-16">
          <div className="mx-auto w-full max-w-[1100px] px-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1 text-[12px] font-semibold text-[#D7FFB0]">
              Built for WordPress & WooCommerce
            </span>
            <h1 className="mt-4 text-[30px] md:text-[42px] font-extrabold leading-[1.15] max-w-[24ch]">
              Sync Markaz products with your WooCommerce store
            </h1>
            <p className="mt-4 max-w-[58ch] text-[15.5px] leading-relaxed text-[#C7CCEA]">
              Download a WooCommerce-ready CSV built for WordPress&apos;s native importer — simple and variable products, images, and descriptions included. No plugin to buy, no subscription.
            </p>
            <ul className="mt-6 space-y-2 text-[14px] text-white/90">
              {[
                "Built for WooCommerce's own importer — no plugin needed",
                'Simple and variable products handled correctly',
                'Large catalogues automatically split so shared hosting never times out',
                'Markaz delivers across Pakistan while you keep your profit margin',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#02BC87] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  downloadCatalogCsv('woocommerce', exportMargin, vendorName);
                  setExportedDone(true);
                  setTimeout(() => setExportedDone(false), 3000);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#02BC87] px-6 py-3 text-[14px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
              >
                <Download className="w-4 h-4" />
                {exportedDone ? 'WooCommerce CSV Downloaded!' : 'Download WooCommerce CSV'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/sell-on-shopify')}
                className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[14px] font-bold text-white hover:bg-white/20 transition-colors"
              >
                Selling on Shopify instead
              </button>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1100px] px-5 py-12 md:py-16">
          <h2 className="text-[26px] font-extrabold text-[#070A56]">
            From Markaz to your WooCommerce store
          </h2>
          <p className="mt-2 text-[15px] text-[#475467]">Four steps inside your WordPress admin.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '1',
                title: 'Favourite what you want to sell',
                desc: 'Tap the heart on any Markaz product, Pakistan or China. Your favourites become the catalogue the export tool reads from.',
              },
              {
                step: '2',
                title: 'Set your prices',
                desc: 'Apply one margin to everything, or price each product yourself. The door price is spelled out per product: Markaz price, delivery, COD fee, and your profit.',
              },
              {
                step: '3',
                title: 'Download the WooCommerce CSV',
                desc: 'Products with one option export as simple products with direct price and stock; multi-option items create variable parents automatically.',
              },
              {
                step: '4',
                title: 'Products → Import',
                desc: 'Upload in WordPress admin. Leave “Update existing products” UNCHECKED the first time so new products are created cleanly.',
              },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:bg-white hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#070A56] text-[13px] font-extrabold text-white">
                  {s.step}
                </span>
                <h3 className="mt-4 text-[16px] font-extrabold text-[#070A56]">{s.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#475467]">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1100px] px-5 pb-12">
          <div className="rounded-2xl border border-[#FEF0C7] bg-[#FFFAEB] p-6 md:p-8 transition-all duration-300 hover:border-[#F59E0B] hover:shadow-md">
            <h2 className="text-[21px] font-extrabold text-[#070A56]">
              The one checkbox that decides everything
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#344054]">
              WooCommerce&apos;s importer has an “Update existing products” checkbox, and it is unforgiving. Ticked, the importer becomes update-only: any product not already in your store is skipped with “No matching product exists to update”, so a first-time import appears to do nothing at all. Leave it UNCHECKED the first time, so products are created. Tick it later, when you re-import a fresh export to refresh prices and stock.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1100px] px-5 pb-14">
          <h2 className="text-[24px] font-extrabold text-[#070A56] mb-6">WooCommerce questions</h2>
          <div className="space-y-3">
            {wooFaqs.map((faq, i) => (
              <details key={i} open={i === 0} className="rounded-xl border border-[#EAECF0] p-4 transition-all duration-200 hover:border-[#02BC87] hover:bg-[#FAFDFB] hover:shadow-sm">
                <summary className="cursor-pointer font-bold text-[15px] text-[#070A56]">
                  {faq.q}
                </summary>
                <p className="mt-2 text-[14px] leading-relaxed text-[#475467]">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    );
  }

  if (route === '/export-product-data' || route === '/export-to-store') {
    const dataFaqs = [
      {
        q: 'Is there an API or an automatic feed?',
        a: 'Not today. The export is a file you generate and download when you want it — deliberately simple, with nothing to authenticate, host, or keep running.',
      },
      {
        q: 'Can I edit the file before importing?',
        a: 'Yes, and many resellers do — rewriting titles or descriptions in Excel is common. Keep the SKU column exactly as it is; that is how orders map back to Markaz products.',
      },
      {
        q: 'Does the data include supplier information?',
        a: 'No, by design. Supplier names are Markaz-internal, and several store themes display that field publicly, so it is excluded from every format.',
      },
      {
        q: 'What happens to a product that goes out of stock?',
        a: 'Out-of-stock products are left out of the file, and when you revisit the tool it reports what changed since your last export — price moves, stock-outs, and products no longer available.',
      },
      {
        q: 'Can I use the data on a platform you do not support?',
        a: 'Yes. Take the Excel export and map its columns to whatever your platform expects. The Shopify and WooCommerce formats are conveniences, not restrictions.',
      },
      {
        q: 'Does exporting cost anything?',
        a: 'No. The tool is free for every Markaz reseller; you earn the difference between your selling price and the Markaz price.',
      },
    ];

    return (
      <main className="bg-white min-h-screen text-[#101828]">
        <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_55%)] text-white py-14 md:py-16">
          <div className="mx-auto w-full max-w-[1100px] px-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1 text-[12px] font-semibold text-[#D7FFB0]">
              Product data for dropshippers
            </span>
            <h1 className="mt-4 text-[30px] md:text-[42px] font-extrabold leading-[1.15] max-w-[24ch]">
              Export Markaz product data for your dropshipping store
            </h1>
            <p className="mt-4 max-w-[58ch] text-[15.5px] leading-relaxed text-[#C7CCEA]">
              Get a clean product file — names, descriptions, images, variants, prices and SKUs — for the Markaz products you choose. Import it into Shopify or WooCommerce, or open it in Excel.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-3 max-w-[820px]">
              <button
                type="button"
                onClick={() => downloadCatalogCsv('shopify', exportMargin, vendorName)}
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#02BC87] px-5 py-3.5 text-[14px] font-extrabold text-[#070A56] hover:bg-[#02a779] transition-colors"
              >
                <Download className="w-4 h-4" /> Shopify CSV
              </button>
              <button
                type="button"
                onClick={() => downloadCatalogCsv('woocommerce', exportMargin, vendorName)}
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#92D951] px-5 py-3.5 text-[14px] font-extrabold text-[#070A56] hover:bg-[#AAE571] transition-colors"
              >
                <Store className="w-4 h-4" /> WooCommerce CSV
              </button>
              <button
                type="button"
                onClick={() => downloadCatalogCsv('plain', exportMargin, vendorName)}
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-5 py-3.5 text-[14px] font-bold text-white hover:bg-white/20 transition-colors"
              >
                <FileSpreadsheet className="w-4 h-4" /> Plain Excel / CSV
              </button>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1100px] px-5 py-12 md:py-16">
          <h2 className="text-[24px] font-extrabold text-[#070A56]">What is actually in the file</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475467]">
            Product name and description, every image URL, each variant on its own row with its own price, your selling price, and a SKU shaped <code className="rounded bg-[#F2F4F7] px-1.5 py-0.5 text-[13px] font-bold text-[#070A56]">MKZ-&#123;productId&#125;-&#123;variantId&#125;</code> that identifies the exact Markaz product and variant. Product type and tags are filled in from Markaz categories, while supplier names and internal identifiers are deliberately excluded.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              {
                title: 'Prices are in PKR',
                desc: 'Plain rupee numbers, no currency symbol and no conversion. Your store should be set to PKR.',
              },
              {
                title: 'It is a snapshot, not a feed',
                desc: 'The file reflects the day it was generated. Re-export anytime to refresh prices and stock for free.',
              },
              {
                title: 'No weights',
                desc: 'Markaz does not expose product weights, so exported rows carry none. Use flat-rate shipping rather than weight-based rules.',
              },
              {
                title: 'China rows are marked',
                desc: 'Products sourced from China include 10–17 day prepaid delivery notes directly in their descriptions.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:bg-white hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]">
                <h3 className="text-[16px] font-extrabold text-[#070A56]">{item.title}</h3>
                <p className="mt-1.5 text-[14px] text-[#475467]">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1100px] px-5 pb-16">
          <h2 className="text-[24px] font-extrabold text-[#070A56] mb-6">Data questions</h2>
          <div className="space-y-3">
            {dataFaqs.map((faq, i) => (
              <details key={i} open={i === 0} className="rounded-xl border border-[#EAECF0] p-4 transition-all duration-200 hover:border-[#02BC87] hover:bg-[#FAFDFB] hover:shadow-sm">
                <summary className="cursor-pointer font-bold text-[15px] text-[#070A56]">
                  {faq.q}
                </summary>
                <p className="mt-2 text-[14px] leading-relaxed text-[#475467]">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    );
  }

  if (route === '/affiliate/signup') {
    return (
      <main className="bg-[#F6FAF8] min-h-screen py-12 px-5 text-[#101828]">
        <div className="mx-auto max-w-[540px]">
          <button
            type="button"
            onClick={() => navigate('/affiliate')}
            className="mb-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#02704D] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Affiliate Program
          </button>

          <div className="rounded-3xl border-2 border-[#EAECF0] bg-white p-7 md:p-9 shadow-sm transition-all duration-300 hover:border-[#02BC87] hover:shadow-md">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8FF82E] px-3.5 py-1 text-[11.5px] font-black uppercase tracking-wide text-[#07241A]">
              ✦ Free Affiliate Application
            </span>
            <h1 className="mt-4 text-[26px] md:text-[32px] font-black tracking-tight text-[#070A56]">
              Join Markaz Affiliate Program
            </h1>
            <p className="mt-2 text-[14px] text-[#667085]">
              Apply in 60 seconds. Our team reviews applications within 2–3 business days and sends your unique discount code.
            </p>

            {affSubmitted ? (
              <div className="mt-6 rounded-2xl border-2 border-[#02BC87] bg-[#F0FBF6] p-6 text-center">
                <CheckCircle2 className="w-11 h-11 text-[#02BC87] mx-auto" />
                <h2 className="mt-3 text-[20px] font-black text-[#070A56]">Application Received!</h2>
                <p className="mt-1.5 text-[13.5px] text-[#475467]">
                  Thank you, <b>{affName || 'Creator'}</b>. Your {affPlatform} application ({affHandle || 'profile'}) is under review. Watch WhatsApp ({affPhone}) for your discount code within 2–3 business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setAffSubmitted(false);
                    navigate('/affiliate');
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#070A56] px-6 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#10206E]"
                >
                  Return to Affiliate Program
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAffSubmitted(true);
                }}
                className="mt-6 space-y-4"
              >
                <div>
                  <label className="block text-[13px] font-bold text-[#070A56] mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    value={affName}
                    onChange={(e) => setAffName(e.target.value)}
                    placeholder="e.g. Sara Ahmed"
                    className="w-full rounded-xl border-2 border-[#EAECF0] px-4 py-2.5 text-[14px] outline-none focus:border-[#02BC87]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold text-[#070A56] mb-1">Pakistani Mobile Number (WhatsApp)</label>
                  <input
                    required
                    type="tel"
                    value={affPhone}
                    onChange={(e) => setAffPhone(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="w-full rounded-xl border-2 border-[#EAECF0] px-4 py-2.5 text-[14px] outline-none focus:border-[#02BC87]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[13px] font-bold text-[#070A56] mb-1">Primary Platform</label>
                    <select
                      value={affPlatform}
                      onChange={(e) => setAffPlatform(e.target.value)}
                      className="w-full rounded-xl border-2 border-[#EAECF0] bg-white px-3 py-2.5 text-[14px] outline-none focus:border-[#02BC87]"
                    >
                      <option value="Instagram">Instagram</option>
                      <option value="TikTok">TikTok</option>
                      <option value="YouTube">YouTube</option>
                      <option value="Facebook">Facebook</option>
                      <option value="WhatsApp">WhatsApp</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-[#070A56] mb-1">Handle / Page Link</label>
                    <input
                      required
                      type="text"
                      value={affHandle}
                      onChange={(e) => setAffHandle(e.target.value)}
                      placeholder="@your_handle"
                      className="w-full rounded-xl border-2 border-[#EAECF0] px-3 py-2.5 text-[14px] outline-none focus:border-[#02BC87]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#8FF82E] py-3.5 text-[15px] font-black text-[#07241A] shadow-[0_8px_24px_rgba(143,248,46,0.45)] transition-transform hover:scale-[1.02]"
                >
                  Submit Application — It&apos;s Free
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    );
  }

  if (route === '/affiliate/login') {
    return (
      <main className="bg-[#F6FAF8] min-h-screen py-12 px-5 text-[#101828]">
        <div className="mx-auto max-w-[460px]">
          <button
            type="button"
            onClick={() => navigate('/affiliate')}
            className="mb-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#02704D] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Affiliate Program
          </button>

          <div className="rounded-3xl border-2 border-[#EAECF0] bg-white p-7 md:p-9 shadow-sm transition-all duration-300 hover:border-[#02BC87] hover:shadow-md">
            <h1 className="text-[26px] font-black tracking-tight text-[#070A56]">
              Affiliate Dashboard Sign In
            </h1>
            <p className="mt-2 text-[14px] text-[#667085]">
              Enter your registered mobile number or email to access tasks, your discount code, and payouts.
            </p>
            {affLoginSent ? (
              <div className="mt-6 rounded-2xl border-2 border-[#02BC87] bg-[#F0FBF6] p-5 text-center">
                <CheckCircle2 className="w-9 h-9 text-[#02BC87] mx-auto" />
                <p className="mt-2.5 text-[14px] font-bold text-[#070A56]">
                  Verification code sent to {affLoginPhone}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setAffLoginSent(false);
                    navigate('/affiliate');
                  }}
                  className="mt-4 rounded-full bg-[#070A56] px-5 py-2 text-[13px] font-bold text-white"
                >
                  Back to Affiliate Home
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAffLoginSent(true);
                }}
                className="mt-6 space-y-4"
              >
                <div>
                  <label className="block text-[13px] font-bold text-[#070A56] mb-1">Phone Number or Email</label>
                  <input
                    required
                    type="text"
                    value={affLoginPhone}
                    onChange={(e) => setAffLoginPhone(e.target.value)}
                    placeholder="03XX-XXXXXXX or email@example.com"
                    className="w-full rounded-xl border-2 border-[#EAECF0] px-4 py-2.5 text-[14px] outline-none focus:border-[#02BC87]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#070A56] py-3.5 text-[15px] font-black text-white transition-colors hover:bg-[#10206E]"
                >
                  Continue to Dashboard
                </button>
              </form>
            )}
            <p className="mt-5 text-center text-[13px] text-[#667085]">
              New here?{' '}
              <a
                href="/affiliate/signup"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/affiliate/signup');
                }}
                className="font-bold text-[#02704D] hover:underline"
              >
                Apply free →
              </a>
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (route === '/affiliate') {
    const marqueeItems = [
      '💸 Cash rewards',
      '🏷️ Commission on every order',
      '🎁 Free product vouchers',
      '📱 Earn from your phone',
      '🆓 Free to join',
      '🚫 No website needed',
      '💵 Paid in PKR',
    ];

    const whoItsFor = [
      {
        emoji: '🎥',
        bg: 'bg-[#FCE7F3]',
        hoverBorder: 'hover:border-[#FF5E9A]',
        title: 'Creators & influencers',
        desc: 'Turn followers into income with your code and content — no 100k following required.',
      },
      {
        emoji: '🛍️',
        bg: 'bg-[#E9F7F0]',
        hoverBorder: 'hover:border-[#02BC87]',
        title: 'Resellers & shopkeepers',
        desc: 'Already sell to customers? Earn extra by referring them to Markaz deals.',
      },
      {
        emoji: '🎓',
        bg: 'bg-[#EEF2FF]',
        hoverBorder: 'hover:border-[#6366F1]',
        title: 'Students & home earners',
        desc: 'Earn from your phone in your spare time — free to join, no investment.',
      },
      {
        emoji: '💬',
        bg: 'bg-[#FEF3C7]',
        hoverBorder: 'hover:border-[#FBBF24]',
        title: 'WhatsApp & Facebook sellers',
        desc: 'Share products in your groups and chats and earn on every order.',
      },
    ];

    const howItWorks = [
      {
        emoji: '✍️',
        step: '1',
        title: 'Apply',
        desc: 'Fill out the quick application form. Tell us about your platform and audience.',
      },
      {
        emoji: '✅',
        step: '2',
        title: 'Get approved',
        desc: 'Our team reviews within 2-3 business days and sends your unique discount code.',
      },
      {
        emoji: '🤑',
        step: '3',
        title: 'Start earning',
        desc: 'Complete tasks, share your code, earn cash and points — withdraw anytime.',
      },
    ];

    const threeWays = [
      {
        emoji: '💸',
        gradient: 'from-[#02BC87] to-[#0E9F6E]',
        title: 'Cash Rewards',
        desc: 'Earn cash for every approved content submission — unboxing videos, reviews, story shoutouts, and more.',
        pill: 'Up to Rs. 500 per task',
      },
      {
        emoji: '🏷️',
        gradient: 'from-[#A855F7] to-[#7C3AED]',
        title: 'Discount Code Commission',
        desc: 'Your personal discount code earns you a commission every time a customer uses it at checkout.',
        pill: 'Passive income on every order',
      },
      {
        emoji: '🎁',
        gradient: 'from-[#FF5E9A] to-[#E11D74]',
        title: 'Product Vouchers',
        desc: 'Accumulate points from approved posts and redeem them for free product vouchers on the Markaz app.',
        pill: '100 pts = Rs. 1,000 voucher',
      },
    ];

    const conversionDrivers = [
      {
        emoji: '💵',
        title: 'Cash on delivery',
        desc: 'Pay on arrival in PKR — the payment method Pakistan trusts most.',
      },
      {
        emoji: '🛡️',
        title: '7-day returns',
        desc: 'Buyer protection on every order builds instant confidence.',
      },
      {
        emoji: '🏭',
        title: 'Factory & best prices',
        desc: "Direct-from-source pricing your audience won't find cheaper.",
      },
      {
        emoji: '1️⃣',
        title: 'No minimum order',
        desc: 'Followers can buy a single product — no bulk needed.',
      },
      {
        emoji: '✅',
        title: 'Trusted Pakistani sellers',
        desc: 'A curated marketplace, not random shops.',
      },
      {
        emoji: '✈️',
        title: 'China, handled',
        desc: 'Factory-direct from China in ~10–17 days — freight & customs door-to-door.',
      },
    ];

    const reviews = [
      {
        stars: 5,
        quote: 'I made Rs. 8,000 in my first month just sharing products I already use. Super easy!',
        initial: 'S',
        avatarBg: 'from-[#FF5E9A] to-[#E11D74]',
        name: 'Sara A.',
        handle: '@sara_pk',
      },
      {
        stars: 5,
        quote: 'The discount code commission is amazing. My followers love the deals and I earn every time.',
        initial: 'A',
        avatarBg: 'from-[#02BC87] to-[#0E9F6E]',
        name: 'Ali K.',
        handle: '@alik_creates',
      },
      {
        stars: 5,
        quote: "Markaz affiliate is the most transparent program I've joined. Payments are always on time.",
        initial: 'H',
        avatarBg: 'from-[#A855F7] to-[#7C3AED]',
        name: 'Hira M.',
        handle: '@hira.lifestyle',
      },
      {
        stars: 4,
        quote: "Really good for micro-influencers. You don't need 100K followers to start earning.",
        initial: 'U',
        avatarBg: 'from-[#22D3EE] to-[#0891B2]',
        name: 'Usman T.',
        handle: '@usman_tech',
      },
      {
        stars: 5,
        quote: 'I love that I can submit an unboxing video and earn cash AND points. Double rewards!',
        initial: 'Z',
        avatarBg: 'from-[#FBBF24] to-[#D97706]',
        name: 'Zara B.',
        handle: '@zarab_beauty',
      },
      {
        stars: 5,
        quote: 'Claimed my first product voucher after just 2 weeks. The scratch card reveal was so fun!',
        initial: 'A',
        avatarBg: 'from-[#6366F1] to-[#4338CA]',
        name: 'Ahmed R.',
        handle: '@ahmedr_vlogs',
      },
    ];

    const getStartedSteps = [
      {
        step: '1',
        title: 'Create your account',
        desc: 'Sign up with your email and Pakistani mobile number.',
      },
      {
        step: '2',
        title: 'Fill out the application',
        desc: 'Tell us your platform, follower count, and content style.',
      },
      {
        step: '3',
        title: 'Wait for approval',
        desc: 'Our team reviews within 2-3 business days.',
      },
      {
        step: '4',
        title: 'Get your dashboard',
        desc: 'Access tasks, your discount code, and track earnings.',
      },
      {
        step: '5',
        title: 'Submit content and earn',
        desc: 'Post, submit the link, and get paid on approval.',
      },
    ];

    const affiliateFaqs = [
      {
        q: 'Is it free to join the Markaz Affiliate Program?',
        a: 'Yes — joining is completely free. There is no fee, no inventory to buy, and no investment required to start earning.',
      },
      {
        q: 'Do I need a website or a big following?',
        a: 'No. You can earn with a WhatsApp group, a Facebook page, or a small Instagram or TikTok following. If you can share a link, you can start.',
      },
      {
        q: 'How do I earn as a Markaz affiliate?',
        a: 'Three ways: cash rewards for approved content tasks, a commission whenever someone orders with your discount code, and points you can redeem for free product vouchers.',
      },
      {
        q: 'How and when do I get paid?',
        a: 'Your approved earnings are tracked in your affiliate dashboard and you can withdraw them. There is no inventory or delivery for you to manage — Markaz handles fulfilment and cash on delivery.',
      },
      {
        q: "What's the difference between the affiliate and reseller programs?",
        a: 'As an affiliate you earn by referring shoppers with your code and content. As a reseller you sell products at your own margin while Markaz handles delivery and COD. Both are free — do either, or both.',
      },
      {
        q: 'Why will my audience actually buy from Markaz?',
        a: 'Markaz offers cash on delivery in PKR, 7-day returns with buyer protection, factory-direct prices and no minimum order — so products are easy to trust and easy to buy across major Pakistani cities.',
      },
    ];

    const learnMoreLinks = [
      { label: 'How to start affiliate marketing in Pakistan', href: '/blog-post/how-to-start-affiliate-marketing-in-pakistan' },
      { label: 'Affiliate marketing without investment', href: '/blog-post/affiliate-marketing-without-investment-in-pakistan' },
      { label: 'Affiliate vs reselling in Pakistan', href: '/blog-post/affiliate-marketing-vs-reselling-in-pakistan' },
      { label: 'Shop Markaz', href: '/shop' },
      { label: 'Shop from China', href: '/china' },
      { label: 'Start reselling', href: '/reseller-pk' },
    ];

    const scrollReviews = (dir: number) => {
      affiliateReviewsRef.current?.scrollBy({ left: dir * 310, behavior: 'smooth' });
    };

    return (
      <main className="bg-white min-h-screen text-[#101828]">
        <div dir="ltr" className="bg-white">
          {/* 1. Hero Section + Marquee */}
          <section className="relative overflow-hidden bg-[#070A56] text-white">
            <span aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 h-80 w-80 rounded-full bg-[#8FF82E] opacity-30 blur-[90px]" />
            <span aria-hidden="true" className="pointer-events-none absolute right-[8%] -top-16 h-72 w-72 rounded-full bg-[#FF5E9A] opacity-40 blur-[90px]" />
            <span aria-hidden="true" className="pointer-events-none absolute left-[35%] top-10 h-72 w-72 rounded-full bg-[#A855F7] opacity-30 blur-[100px]" />
            <span aria-hidden="true" className="pointer-events-none absolute right-[2%] bottom-[-40px] h-80 w-80 rounded-full bg-[#02BC87] opacity-40 blur-[90px]" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Ccircle cx='2' cy='2' r='1.6' fill='%23ffffff'/%3E%3C/svg%3E")`,
              }}
            />

            <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-14 md:grid-cols-2 md:py-24">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="text-center md:text-start"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[#8FF82E] px-4 py-1.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#07241A]">
                  ✦ Markaz Affiliate Program
                </span>
                <h1 className="mt-5 text-[38px] font-black leading-[1.05] tracking-tight md:text-[62px]">
                  Earn in PKR by sharing{' '}
                  <span className="bg-gradient-to-r from-[#8FF82E] to-[#02BC87] bg-clip-text text-transparent">
                    products Pakistan loves
                  </span>{' '}
                  <span className="inline-block align-middle">💚</span>
                </h1>
                <p className="mx-auto mt-5 max-w-[48ch] text-[15px] leading-relaxed text-[#C7CCEA] md:mx-0 md:text-[17px]">
                  Pakistan&apos;s cash-on-delivery marketplace pays you to refer shoppers. Share your code and content, earn cash, commission and product vouchers — no website, no inventory, no investment.
                </p>

                <ul className="mt-7 flex flex-col gap-3.5 text-start md:max-w-[430px]">
                  <li className="flex items-start gap-3 text-[14.5px] font-medium leading-snug text-[#DCE0F5]">
                    <span className="mt-px w-6 shrink-0 text-[17px] leading-none">💵</span>
                    <span>Cash rewards for every approved task</span>
                  </li>
                  <li className="flex items-start gap-3 text-[14.5px] font-medium leading-snug text-[#DCE0F5]">
                    <span className="mt-px w-6 shrink-0 text-[17px] leading-none">🏷️</span>
                    <span>Commission on every order via your discount code</span>
                  </li>
                  <li className="flex items-start gap-3 text-[14.5px] font-medium leading-snug text-[#DCE0F5]">
                    <span className="mt-px w-6 shrink-0 text-[17px] leading-none">🎁</span>
                    <span>Redeem points for free product vouchers</span>
                  </li>
                  <li className="flex items-start gap-3 text-[14.5px] font-medium leading-snug text-[#DCE0F5]">
                    <span className="mt-px w-6 shrink-0 text-[17px] leading-none">📦</span>
                    <span>No inventory, no delivery hassle — Markaz handles it</span>
                  </li>
                </ul>

                <div className="mt-8 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
                  <a
                    href="/affiliate/signup"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/affiliate/signup');
                    }}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8FF82E] px-8 py-4 text-[16px] font-black text-[#07241A] shadow-[0_0_40px_rgba(143,248,46,0.45)] transition-transform hover:scale-[1.03] md:w-auto"
                  >
                    Start earning — it&apos;s free
                    <ArrowRight className="w-[18px] h-[18px] transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href="/affiliate/login"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/affiliate/login');
                    }}
                    className="inline-flex w-full items-center justify-center rounded-full border-2 border-white/25 px-7 py-4 text-[15px] font-bold text-white transition-colors hover:bg-white/10 md:w-auto"
                  >
                    Sign In
                  </a>
                </div>

                <dl className="mt-8 grid grid-cols-3 gap-2.5 md:flex md:flex-wrap">
                  {[
                    { dt: 'Free', dd: 'to join' },
                    { dt: 'COD', dd: 'in PKR' },
                    { dt: 'No website', dd: 'needed' },
                  ].map((s) => (
                    <div
                      key={s.dt}
                      className="rounded-2xl border border-white/15 bg-white/[0.06] px-2.5 py-2.5 text-center leading-tight backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8FF82E]/50 md:px-4 md:text-start"
                    >
                      <dt className="text-[15px] font-black text-[#8FF82E] md:text-[18px]">{s.dt}</dt>
                      <dd className="text-[11px] text-[#AEB4DC]">{s.dd}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative hidden justify-center md:flex md:justify-end"
              >
                <span
                  className="absolute hidden rounded-2xl border-2 border-black/5 px-3.5 py-2 text-[13px] font-extrabold shadow-[4px_4px_0_rgba(0,0,0,0.15)] md:inline-flex -left-2 top-2 z-10 bg-[#8FF82E] text-[#07241A] transition-transform duration-300 hover:scale-105"
                  style={{ transform: 'rotate(-8deg)' }}
                >
                  🆓 Free to join
                </span>
                <span
                  className="absolute hidden rounded-2xl border-2 border-black/5 px-3.5 py-2 text-[13px] font-extrabold shadow-[4px_4px_0_rgba(0,0,0,0.15)] md:inline-flex -right-1 top-1/3 z-10 bg-[#FF5E9A] text-white transition-transform duration-300 hover:scale-105"
                  style={{ transform: 'rotate(7deg)' }}
                >
                  💵 Paid in PKR
                </span>
                <span
                  className="absolute hidden rounded-2xl border-2 border-black/5 px-3.5 py-2 text-[13px] font-extrabold shadow-[4px_4px_0_rgba(0,0,0,0.15)] md:inline-flex bottom-6 left-4 z-10 bg-white text-[#070A56] transition-transform duration-300 hover:scale-105"
                  style={{ transform: 'rotate(-5deg)' }}
                >
                  📱 No website
                </span>
                <div className="group relative w-full max-w-[440px] rotate-[2deg] overflow-hidden rounded-[28px] border-4 border-white/15 shadow-2xl transition-all duration-300 hover:rotate-0 hover:border-[#8FF82E]/60 hover:shadow-[0_24px_48px_rgba(2,188,135,0.28)]">
                  <img
                    alt="Markaz Affiliate Program — earn in PKR"
                    loading="eager"
                    width={480}
                    height={400}
                    decoding="async"
                    className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    src="/affiliate-hero.webp"
                  />
                </div>
              </motion.div>
            </div>

            {/* Neon Lime Scrolling Marquee */}
            <div className="relative border-y-2 border-black/10 bg-[#8FF82E] py-3 overflow-hidden">
              <div className="mkz-marquee-track flex w-max gap-8 whitespace-nowrap">
                {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((txt, i) => (
                  <span key={i} className="text-[15px] font-black uppercase tracking-tight text-[#07241A]">
                    {txt} <span className="px-3 text-[#0E9F6E]">★</span>
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* 2. Who it's for 🙌 */}
          <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
            <div className="text-center">
              <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
                Who it&apos;s for 🙌
              </h2>
              <p className="mx-auto mt-3 max-w-[58ch] text-[15px] text-[#667085]">
                If you can share a link or make a post, you can earn with Markaz.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {whoItsFor.map((item) => (
                <div
                  key={item.title}
                  className={`group rounded-3xl border-2 border-[#EAECF0] bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)] ${item.hoverBorder}`}
                >
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl transition-transform duration-300 group-hover:scale-110 ${item.bg}`}>
                    {item.emoji}
                  </span>
                  <h3 className="mt-4 text-[17px] font-extrabold text-[#070A56]">{item.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#667085]">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. How it works ⚡ */}
          <section className="bg-[#F6FAF8] py-16 md:py-24">
            <div className="mx-auto max-w-[1200px] px-6">
              <div className="text-center">
                <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
                  How it works ⚡
                </h2>
                <p className="mt-3 text-[15px] text-[#667085]">Three simple steps to start earning</p>
              </div>
              <div className="mt-12 grid gap-5 sm:grid-cols-3">
                {howItWorks.map((step) => (
                  <div
                    key={step.step}
                    className="group relative rounded-3xl border-2 border-[#EAECF0] bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]"
                  >
                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-4xl transition-transform duration-300 group-hover:scale-110">
                      {step.emoji}
                    </span>
                    <div className="mx-auto mt-6 flex h-9 w-9 items-center justify-center rounded-full bg-[#070A56] text-sm font-black text-[#8FF82E]">
                      {step.step}
                    </div>
                    <h3 className="mt-3 text-[19px] font-extrabold text-[#070A56]">{step.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#667085]">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Three ways to earn 🤑 */}
          <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
            <div className="text-center">
              <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
                Three ways to earn 🤑
              </h2>
              <p className="mt-3 text-[15px] text-[#667085]">Stack your income with every post you make</p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-3">
              {threeWays.map((way) => (
                <div
                  key={way.title}
                  className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${way.gradient} p-8 text-white shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl`}
                >
                  <span aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/15 blur-xl" />
                  <div className="text-5xl transition-transform duration-300 group-hover:scale-110 inline-block">
                    {way.emoji}
                  </div>
                  <h3 className="mt-4 text-[20px] font-black">{way.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-white/85">{way.desc}</p>
                  <div className="mt-4 inline-flex rounded-full bg-white/20 px-3.5 py-1.5 text-[12.5px] font-extrabold backdrop-blur-sm">
                    {way.pill}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Why your referrals actually convert 🔥 */}
          <section className="bg-[#070A56] py-16 text-white md:py-24">
            <div className="mx-auto max-w-[1200px] px-6">
              <div className="text-center">
                <h2 className="text-[30px] font-black tracking-tight md:text-[42px]">
                  Why your referrals actually convert 🔥
                </h2>
                <p className="mx-auto mt-3 max-w-[62ch] text-[15px] text-[#C7CCEA]">
                  Markaz makes the sale easy — so the people you refer actually buy.
                </p>
              </div>
              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {conversionDrivers.map((c) => (
                  <div
                    key={c.title}
                    className="group flex items-start gap-3 rounded-3xl border border-white/12 bg-white/[0.06] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#8FF82E]/50 hover:bg-white/[0.11] hover:shadow-lg"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#8FF82E]/15 text-xl transition-transform duration-300 group-hover:scale-110">
                      {c.emoji}
                    </span>
                    <div>
                      <h3 className="text-[15.5px] font-extrabold text-white">{c.title}</h3>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-[#C7CCEA]">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mx-auto mt-9 max-w-[70ch] rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-3 text-center text-[13.5px] font-semibold text-[#E6E9FF] transition-colors hover:border-[#8FF82E]/40">
                📦 Cash on delivery across Karachi, Lahore, Faisalabad, Islamabad, Rawalpindi, Peshawar — and beyond.
              </p>
            </div>
          </section>

          {/* 6. What affiliates say 💚 */}
          <section className="bg-[#F6FAF8] py-14 md:py-24">
            <div className="mx-auto max-w-[1200px] px-6">
              <div className="flex items-center justify-between">
                <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
                  What affiliates say 💚
                </h2>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => scrollReviews(-1)}
                    aria-label="Scroll left"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] bg-white text-[#475467] shadow-sm transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollReviews(1)}
                    aria-label="Scroll right"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] bg-white text-[#475467] shadow-sm transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div
                ref={affiliateReviewsRef}
                className="mt-8 flex gap-4 overflow-x-auto pb-4 no-scrollbar"
              >
                {reviews.map((rev) => (
                  <div
                    key={rev.handle}
                    className="min-w-[290px] max-w-[290px] rounded-3xl border-2 border-[#EAECF0] bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]"
                  >
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < rev.stars
                              ? 'fill-[#F59E0B] text-[#F59E0B]'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#344054]">{rev.quote}</p>
                    <div className="mt-4 flex items-center gap-2.5">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${rev.avatarBg} text-sm font-black text-white`}>
                        {rev.initial}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#101828]">{rev.name}</p>
                        <p className="text-xs text-[#98A2B3]">{rev.handle}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Affiliate or reseller — which is for you? 🤔 */}
          <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
            <div className="text-center">
              <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
                Affiliate or reseller — which is for you? 🤔
              </h2>
              <p className="mt-3 text-[15px] text-[#667085]">
                Two free ways to earn from home with Markaz. Pick one, or do both.
              </p>
            </div>
            <div className="mx-auto mt-12 grid max-w-[900px] gap-5 md:grid-cols-2">
              <div className="rounded-3xl border-2 p-7 border-[#02BC87] bg-gradient-to-br from-[#F0FBF6] to-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(2,188,135,0.14)]">
                <span className="inline-flex rounded-full px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wide bg-[#02BC87] text-[#070A56]">
                  You&apos;re here
                </span>
                <h3 className="mt-3 text-[24px] font-black text-[#070A56]">Affiliate</h3>
                <ul className="mt-4 space-y-2.5">
                  <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                    <span className="mt-0.5 text-[#02BC87]">✅</span>
                    <span>Share your code &amp; content</span>
                  </li>
                  <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                    <span className="mt-0.5 text-[#02BC87]">✅</span>
                    <span>Earn cash + commission on orders</span>
                  </li>
                  <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                    <span className="mt-0.5 text-[#02BC87]">✅</span>
                    <span>Best if you already have an audience</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border-2 p-7 border-[#EAECF0] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]">
                <span className="inline-flex rounded-full px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wide bg-[#EEF2FF] text-[#4338CA]">
                  Sibling program
                </span>
                <h3 className="mt-3 text-[24px] font-black text-[#070A56]">Reseller / Dropshipping</h3>
                <ul className="mt-4 space-y-2.5">
                  <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                    <span className="mt-0.5 text-[#02BC87]">✅</span>
                    <span>Sell products at your own margin</span>
                  </li>
                  <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                    <span className="mt-0.5 text-[#02BC87]">✅</span>
                    <span>Markaz handles delivery &amp; COD</span>
                  </li>
                  <li className="flex items-start gap-2 text-[14px] text-[#344054]">
                    <span className="mt-0.5 text-[#02BC87]">✅</span>
                    <span>Best if you want your own store</span>
                  </li>
                </ul>
                <a
                  href="/reseller-pk"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/reseller-pk');
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#070A56] px-5 py-2.5 text-[13.5px] font-bold text-white transition-transform hover:scale-[1.03]"
                >
                  Explore reselling <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <p className="mt-6 text-center text-[14px] text-[#667085]">
              <a
                href="/dropshipping-portal"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/dropshipping-portal');
                }}
                className="font-bold text-[#02704D] hover:underline"
              >
                Want your own online store with no stock? Start with the dropshipping portal →
              </a>
            </p>
          </section>

          {/* 8. How to get started 🚀 */}
          <section className="bg-[#F6FAF8] py-16 md:py-24">
            <div className="mx-auto max-w-[1200px] px-6">
              <div className="mx-auto max-w-2xl">
                <h2 className="text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
                  How to get started 🚀
                </h2>
                <p className="mt-3 text-[15px] text-[#667085]">
                  Your path from application to first payout
                </p>
                <div className="relative mt-10">
                  <div className="absolute bottom-3 left-[19px] top-3 w-1 rounded bg-[#C9E8DA]" />
                  <ol className="space-y-7 ps-14">
                    {getStartedSteps.map((s) => (
                      <li key={s.step} className="relative group">
                        <div className="absolute -start-9 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#02BC87] text-sm font-black text-[#070A56] shadow-md transition-transform duration-200 group-hover:scale-110">
                          {s.step}
                        </div>
                        <h3 className="text-[16px] font-extrabold text-[#070A56]">{s.title}</h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#667085]">{s.desc}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </section>

          {/* 9. Frequently asked questions 💬 */}
          <section className="mx-auto max-w-[820px] px-6 py-16 md:py-24">
            <h2 className="text-center text-[30px] font-black tracking-tight text-[#070A56] md:text-[42px]">
              Frequently asked questions 💬
            </h2>
            <div className="mt-9 space-y-3">
              {affiliateFaqs.map((faq, i) => (
                <details
                  key={faq.q}
                  open={i === 0}
                  className="group rounded-2xl border-2 border-[#EAECF0] bg-white p-5 open:border-[#02BC87] transition-all duration-200 hover:border-[#02BC87] hover:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-extrabold text-[#070A56] [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#02BC87] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#475467]">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* 10. Learn more 🔗 */}
          <section className="mx-auto max-w-[1200px] px-6 pb-16">
            <h2 className="text-[14px] font-black uppercase tracking-wide text-[#070A56]">
              🔗 Learn more
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {learnMoreLinks.map((lnk) => (
                <a
                  key={lnk.label}
                  href={lnk.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(lnk.href);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#E4E7EC] bg-white px-4 py-2 text-[13px] font-semibold text-[#475467] transition-all hover:-translate-y-0.5 hover:border-[#02BC87] hover:text-[#02704D] hover:shadow-sm"
                >
                  {lnk.label}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </section>

          {/* 11. Bottom Gradient CTA */}
          <section className="mx-auto max-w-[1200px] px-6 pb-16">
            <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#02BC87] via-[#0E9F6E] to-[#070A56] p-10 text-center text-white shadow-2xl md:p-16 transition-shadow duration-300 hover:shadow-[0_24px_48px_rgba(7,10,86,0.28)]">
              <span aria-hidden="true" className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-[#8FF82E] opacity-30 blur-2xl" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 right-0 h-56 w-56 rounded-full bg-[#FF5E9A] opacity-30 blur-2xl" />
              <h2 className="relative text-[30px] font-black tracking-tight md:text-[44px]">
                Ready to start earning? 💸
              </h2>
              <p className="relative mx-auto mt-3 max-w-[56ch] text-[16px] text-white/90">
                Join the Markaz Affiliate Program today. Free to join, no inventory required.
              </p>
              <div className="relative mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="/affiliate/signup"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/affiliate/signup');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#8FF82E] px-9 py-4 text-[16px] font-black text-[#07241A] shadow-[0_0_40px_rgba(143,248,46,0.5)] transition-transform hover:scale-[1.03]"
                >
                  Start earning — it&apos;s free
                  <ArrowRight className="w-[18px] h-[18px]" />
                </a>
                <a
                  href="/affiliate/login"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/affiliate/login');
                  }}
                  className="inline-flex items-center rounded-full border-2 border-white/40 px-8 py-4 text-[15px] font-bold text-white transition-colors hover:bg-white/10"
                >
                  Already a member? Sign In
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
    );
  }

  if (route === '/markaz-app-for-pc') {
    return (
      <main className="bg-white min-h-screen text-[#101828]">
        <section className="bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_65%)] text-white py-14">
          <div className="mx-auto max-w-[1000px] px-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1 text-[12px] font-semibold text-[#D7FFB0]">
              Official Desktop & Browser Experience
            </span>
            <h1 className="mt-4 text-[30px] md:text-[40px] font-extrabold leading-[1.15]">
              Use Markaz on PC &amp; Laptop
            </h1>
            <p className="mt-3 max-w-[58ch] text-[15.5px] leading-relaxed text-[#C7CCEA]">
              Markaz doesn&apos;t need a separate PC download or heavy emulator. The official app runs directly in Chrome or Edge in its own desktop window — same account, same orders, same Cash on Delivery.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[1000px] px-5 py-12 space-y-10">
          <div className="rounded-2xl border border-[#02BC87]/30 bg-[#F6FAF8] p-6 transition-all duration-300 hover:border-[#02BC87] hover:shadow-md">
            <h2 className="text-[20px] font-extrabold text-[#070A56]">Install Markaz in 4 quick steps</h2>
            <ol className="mt-4 space-y-2.5 text-[14.5px] text-[#344054] list-decimal pl-5">
              <li>Open Markaz in Google Chrome or Microsoft Edge.</li>
              <li>Click the install icon at the right end of the address bar (or menu ⋮ → &quot;Install Markaz…&quot;).</li>
              <li>Click Install so Markaz opens in its own dedicated window.</li>
              <li>Pin the Markaz icon to your Windows taskbar or Mac dock for one-click access.</li>
            </ol>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              { title: 'It’s official', desc: 'Installed directly from Markaz — no risky third-party .exe or APK sites.' },
              { title: 'No emulator needed', desc: 'Skip slow BlueStacks-style Android emulators; browse faster natively.' },
              { title: 'Big-screen browsing', desc: 'Copy product details, export store CSVs, and work alongside WhatsApp Web.' },
              { title: 'Full COD & China support', desc: 'Browse local Pakistani sellers and factory-direct China products seamlessly.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#EAECF0] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#02BC87] hover:shadow-[0_12px_28px_rgba(7,10,86,0.08)]">
                <h3 className="text-[16px] font-extrabold text-[#070A56]">{item.title}</h3>
                <p className="mt-1.5 text-[14px] text-[#475467]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  // '/about' page — 1:1 match with https://www.markaz.app/about
  const aboutValues = [
    {
      title: 'Push boundaries',
      text: 'We strive to be the best at everything we do and aim for the stars with humility. We never back down and strive to improve upon even the best possible outcomes.',
      image: '/static-pages/about/value-1.jpg',
      reverse: false,
      checks: [
        'We are fearless',
        'We challenge the status quo and ask why',
        "We don't hesitate to experiment and encourage people to try, fail fast and learn",
      ],
    },
    {
      title: 'Have Bias for Action',
      text: "Action is the key to removing inertia and changing outcomes. We don't shy away from making tough decisions, believe in empowering each other, and differentiate between one-way and two-way door decisions.",
      image: '/static-pages/about/value-2.jpg',
      reverse: true,
      checks: [
        'We think big but start small',
        'We believe in making the wrong decisions and learning along the way rather than being indecisive',
        'We end every meeting with concrete actions and leave no space for ambiguity',
      ],
    },
    {
      title: 'Be Curious',
      text: 'Curiosity is essential to problem-solving; we encourage questioning everything from a first-principles perspective to understand the depth of a problem.',
      image: '/static-pages/about/value-3.jpg',
      reverse: false,
      checks: [
        'There are no stupid questions',
        'Always ask questions, even if you ask yourselves',
        'Always look at the what, how, and why of things to improve your thought process and build a path of logic towards a conclusion',
      ],
    },
    {
      title: 'Empathy Above All',
      text: "We are working in a space where building trust is essential. It's important to understand the plight of our customers from their perspective to understand their core problems and present the most optimal solution.",
      image: '/static-pages/about/value-4.jpg',
      reverse: true,
      checks: [
        'We bring the voice of our customers into every discussion',
        'We listen more and speak less',
        'We prioritize patience and curiosity before our own opinions',
      ],
    },
    {
      title: 'Communicate Candidly',
      text: 'All of us bring diverse perspectives and experiences to the table. We believe in over-communicating for effective collaboration to highlight our strengths as a collective.',
      image: '/static-pages/about/value-5.jpg',
      reverse: false,
      checks: [
        'We receive and give feedback with humility',
        'We are documentation obsessed — we document discussions, experiments, and decisions to exercise transparency',
        'We over-communicate when others depend on us',
        'In moments of doubt, we waste no time and connect immediately for clarity',
      ],
    },
    {
      title: 'Improve Every Day',
      text: 'We believe that perfection in execution is achievable but at the same time extremely difficult. The most important aspect of achieving thirst for perfection is to value continuous improvement. We become analytical in every aspect of the operations of the company, build knowledge pools and improve every day.',
      image: '/static-pages/about/value-6.jpg',
      reverse: true,
      checks: [
        'We strive to become the best',
        'We look at data honestly to comprehend',
        'We build best practices and frameworks to implement them across the board',
        'We know that 1% improvement every day leads to world-changing impact',
      ],
    },
  ];

  const culturePhotos = [
    '/static-pages/about/culture-1.jpg',
    '/static-pages/about/culture-2.jpg',
    '/static-pages/about/culture-3.jpg',
    '/static-pages/about/culture-4.jpg',
    '/static-pages/about/culture-5.jpg',
    '/static-pages/about/culture-6.jpg',
    '/static-pages/about/culture-7.jpg',
    '/static-pages/about/culture-8.jpg',
  ];

  return (
    <main className="bg-white min-h-screen text-[#1E1E1E]">
      {/* 1. About Hero */}
      <section className="about-hero">
        <div className="about-hero__inner">
          <div className="about-hero__text">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="about-hero__heading"
            >
              Supercharging rails of E-commerce
            </motion.h1>
            <div className="about-hero__cards">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="about-hero__card"
              >
                <motion.img
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.12, rotate: -4 }}
                  transition={{ duration: 0.45, delay: 0.22 }}
                  src="/static-pages/about/mission-icon.svg"
                  alt=""
                  width={50}
                  height={50}
                  className="about-hero__card-icon"
                />
                <h2 className="about-hero__card-title">Mission</h2>
                <p>To enable every Pakistani to start an online business with zero investment.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="about-hero__card"
              >
                <motion.img
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.12, rotate: -4 }}
                  transition={{ duration: 0.45, delay: 0.34 }}
                  src="/static-pages/about/vision-icon.svg"
                  alt=""
                  width={50}
                  height={50}
                  className="about-hero__card-icon"
                />
                <h2 className="about-hero__card-title">Vision</h2>
                <p>To build a Pakistan where entrepreneurship is easy and e-commerce is accessible to the masses.</p>
              </motion.div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 28, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="w-full overflow-hidden rounded-[20px]"
          >
            <motion.img
              animate={{ y: [0, -8, 0] }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              src="/static-pages/about/about-hero.png"
              alt="Supercharging rails of E-commerce"
              className="about-hero__image cursor-pointer"
              loading="eager"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. Our Values */}
      <section className="about-values">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="about-values__heading"
        >
          Our Values
        </motion.h2>
        {aboutValues.map((val) => (
          <motion.div
            key={val.title}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={`about-value__grid ${val.reverse ? 'about-value__grid--reverse' : ''}`}
          >
            <motion.div
              initial={{ opacity: 0, x: val.reverse ? 28 : -28, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="about-value__image-wrap"
            >
              <img src={val.image} alt={val.title} loading="lazy" className="about-value__image" />
              <div className="about-value__image-blur" />
            </motion.div>
            <div className="about-value__content">
              <motion.h3
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="about-value__title"
              >
                {val.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="about-value__text"
              >
                {val.text}
              </motion.p>
              <div className="about-check__list">
                {val.checks.map((chk, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.22 + idx * 0.08 }}
                    className="about-check__item"
                  >
                    <img
                      src="/static-pages/about/check-icon.svg"
                      alt=""
                      loading="lazy"
                      className="about-check__icon"
                    />
                    <div>{chk}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* 3. Contact Markaz */}
      <section className="about-contact">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="about-contact__heading"
        >
          Contact Markaz
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="about-contact__intro"
        >
          Questions about an order, reselling, or working with Markaz? Call the helpline, email us, or find quick answers in the help center.
        </motion.p>
        <div className="about-contact__cards">
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            href="tel:+923022222277"
            className="about-contact__card"
          >
            <span className="about-contact__label">Helpline</span>
            <span className="about-contact__value" dir="ltr">
              +92 302 2222277
            </span>
          </motion.a>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            href="mailto:hello@markaz.app"
            className="about-contact__card"
          >
            <span className="about-contact__label">Email</span>
            <span className="about-contact__value" dir="ltr">
              hello@markaz.app
            </span>
          </motion.a>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            href="/blog-post"
            onClick={(e) => {
              e.preventDefault();
              navigate('/blog-post');
            }}
            className="about-contact__card"
          >
            <span className="about-contact__label">Help center</span>
            <span className="about-contact__value">Browse common questions</span>
          </motion.a>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="about-contact__explore"
        >
          New to Markaz? Start{' '}
          <a
            className="about-contact__link"
            href="/reseller-pk"
            onClick={(e) => {
              e.preventDefault();
              navigate('/reseller-pk');
            }}
          >
            reselling in Pakistan
          </a>
          , try the{' '}
          <a
            className="about-contact__link"
            href="/dropshipping-portal"
            onClick={(e) => {
              e.preventDefault();
              navigate('/dropshipping-portal');
            }}
          >
            dropshipping portal
          </a>
          , browse 150,000+ products on the{' '}
          <a
            className="about-contact__link"
            href="/shop"
            onClick={(e) => {
              e.preventDefault();
              navigate('/shop');
            }}
          >
            Markaz store
          </a>
          , or read practical guides on the{' '}
          <a
            className="about-contact__link"
            href="/blog-post"
            onClick={(e) => {
              e.preventDefault();
              navigate('/blog-post');
            }}
          >
            Markaz blog
          </a>
          .
        </motion.p>
      </section>

      {/* 4. Culture Gallery */}
      <section className="about-culture">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="about-culture__heading"
        >
          Culture
        </motion.h2>
        <div className="about-culture__gallery">
          {culturePhotos.map((src, idx) => (
            <motion.img
              key={src}
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -6, scale: 1.04 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              src={src}
              alt={`Markaz team culture ${idx + 1}`}
              loading={idx < 3 ? 'eager' : 'lazy'}
              className="about-culture__image cursor-pointer"
            />
          ))}
        </div>
      </section>
    </main>
  );
}
