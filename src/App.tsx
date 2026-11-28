/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { ShopPage } from './components/ShopPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { EcosystemPages } from './components/EcosystemPages';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ArrowUp } from 'lucide-react';

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#070A56] text-white shadow-[0_8px_24px_rgba(7,10,86,0.25)] transition-all duration-300 hover:bg-[#02BC87] hover:text-[#070A56] hover:scale-110 active:scale-95 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5" strokeWidth={2.5} />
    </button>
  );
}

function AppRouter() {
  const { path } = useStore();
  const pathname = path.split('?')[0].replace(/\/+$/, '') || '/';
  const isUrdu = pathname === '/ur';

  useEffect(() => {
    document.documentElement.lang = isUrdu ? 'ur' : 'en';
    document.title = isUrdu
      ? 'پاکستان میں آن لائن شاپنگ — کیش آن ڈیلیوری | Markaz'
      : 'Online Shopping in Pakistan — Cash on Delivery | Markaz';
  }, [isUrdu]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '120px 0px 120px 0px' }
    );

    const timer = setTimeout(() => {
      const elements = document.querySelectorAll('section, article, .reveal-on-scroll');
      const vh = window.innerHeight || 900;
      elements.forEach((el) => {
        el.classList.add('reveal-on-scroll');
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 120) {
          el.classList.add('revealed');
        } else {
          observer.observe(el);
        }
      });
    }, 30);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [path]);

  let content;
  if (pathname === '/' || pathname === '/ur') {
    content = <HomePage isUrdu={isUrdu} />;
  } else if (pathname === '/shop') {
    content = <ShopPage mode="shop" />;
  } else if (pathname === '/china') {
    content = <ShopPage mode="china" />;
  } else if (pathname === '/shop/categories') {
    content = <ShopPage mode="categories" />;
  } else if (pathname === '/shop/deals') {
    content = <ShopPage mode="deals" />;
  } else if (pathname === '/shop/search') {
    content = <ShopPage mode="search" />;
  } else if (pathname.startsWith('/shop/deck/')) {
    const deckKey = pathname.replace('/shop/deck/', '');
    content = <ShopPage mode="deck" param={deckKey} />;
  } else if (pathname.startsWith('/shop/collections/')) {
    const col = pathname.replace('/shop/collections/', '');
    content = <ShopPage mode="category" param={col === 'makeup' ? 'Cosmetics' : col} />;
  } else if (pathname.startsWith('/shop/home-page/')) {
    const cat = pathname.replace('/shop/home-page/', '').split('/')[0];
    content = <ShopPage mode="category" param={cat} />;
  } else if (pathname.startsWith('/shop/product/') || (pathname.startsWith('/china/') && pathname.split('/').length >= 4)) {
    const id = pathname.split('/').pop() || '';
    content = <ProductDetailPage productId={id} />;
  } else if (pathname.startsWith('/china/categories/')) {
    content = <ShopPage mode="china" />;
  } else if (pathname.startsWith('/blog-post/')) {
    const slug = pathname.replace('/blog-post/', '');
    content = <EcosystemPages route="/blog-post/" slug={slug} />;
  } else {
    content = <EcosystemPages route={pathname} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101828]">
      <Navbar isUrdu={isUrdu} />
      <div className="flex-1">{content}</div>
      <Footer isUrdu={isUrdu} />
      <CartDrawer />
      <ScrollToTopButton />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}
