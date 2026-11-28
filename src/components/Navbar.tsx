import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Navbar({ isUrdu }: { isUrdu: boolean }) {
  const { navigate, cartCount, setIsCartOpen } = useStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleLink = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate(to);
  };

  return (
    <nav className="static-navbar" role="banner">
      <div className="nav_container">
        <a
          className="brand on_mobile"
          href={isUrdu ? '/ur' : '/'}
          onClick={(e) => handleLink(e, isUrdu ? '/ur' : '/')}
        >
          <img
            alt="Markaz"
            width={120}
            height={32}
            decoding="async"
            className="markaz_logo"
            src="/static-pages/images/logo.png"
          />
        </a>

        <div className="nav_wrapper">
          <a
            className="brand"
            href={isUrdu ? '/ur' : '/'}
            onClick={(e) => handleLink(e, isUrdu ? '/ur' : '/')}
          >
            <img
              alt="Markaz"
              width={151}
              height={40}
              decoding="async"
              className="markaz_logo"
              src="/static-pages/images/logo.png"
            />
          </a>

          <div className={`nav-menu ${mobileMenuOpen ? 'nav-menu--open' : ''}`}>
            <div className="dropdown" ref={dropdownRef}>
              <button
                type="button"
                className="dropdown_toggle"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((o) => !o)}
              >
                <span className="text_label_md">Products</span>
                <svg
                  className={`dropdown_icon ${dropdownOpen ? 'dropdown_icon--open' : ''}`}
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.5 5.25L7 8.75L10.5 5.25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div className={`dropdown_list ${dropdownOpen ? '' : 'dropdown_list--closed'}`}>
                <a
                  className="nav_link dropdown_link"
                  href="/dropshipping-portal"
                  onClick={(e) => handleLink(e, '/dropshipping-portal')}
                >
                  Dropshipping Portal
                </a>
                <a
                  className="nav_link dropdown_link"
                  href="/reseller-pk"
                  onClick={(e) => handleLink(e, '/reseller-pk')}
                >
                  Reseller App
                </a>
                <a
                  className="nav_link dropdown_link"
                  href="/sell-on-shopify"
                  onClick={(e) => handleLink(e, '/sell-on-shopify')}
                >
                  Sell on Shopify
                </a>
                <a
                  className="nav_link dropdown_link"
                  href="/sell-on-woocommerce"
                  onClick={(e) => handleLink(e, '/sell-on-woocommerce')}
                >
                  Sell on WooCommerce
                </a>
                <a
                  className="nav_link dropdown_link"
                  href="/export-product-data"
                  onClick={(e) => handleLink(e, '/export-product-data')}
                >
                  Export product data
                </a>
              </div>
            </div>

            <a className="nav_link" href="/about" onClick={(e) => handleLink(e, '/about')}>
              About Us
            </a>
            <a className="nav_link" href="/blog-post" onClick={(e) => handleLink(e, '/blog-post')}>
              Blog
            </a>
            <a
              href="https://main.d3r609ax10f8t0.amplifyapp.com/signup"
              className="nav_link"
              target="_blank"
              rel="nofollow noopener noreferrer"
            >
              Become a Supplier
            </a>
            <a className="nav_link" href="/affiliate" onClick={(e) => handleLink(e, '/affiliate')}>
              Affiliate
            </a>
            <a className="nav_link" href="/shop" onClick={(e) => handleLink(e, '/shop')}>
              Shop Now
            </a>

            <div className="spacing_mobile" />

            <a
              aria-label={isUrdu ? 'View website in English' : 'ویب سائٹ اردو میں دیکھیں'}
              className="items-center gap-1.5 rounded-full border border-[#E4E7EC] px-3 py-1.5 text-[13px] font-semibold text-[#070A56] transition-colors hover:border-[#02BC87] hover:text-[#02704D] mt-2 inline-flex min-[992px]:hidden"
              href={isUrdu ? '/' : '/ur'}
              onClick={(e) => handleLink(e, isUrdu ? '/' : '/ur')}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
              {isUrdu ? 'English' : 'اردو'}
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=com.markaz.app&hl=en"
              target="_blank"
              rel="nofollow noopener noreferrer"
              aria-label="Download Markaz on Google Play Store"
              className="markaz_primay_button on_mobile"
            >
              Download the App
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {cartCount > 0 && (
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping cart"
              className="relative inline-flex items-center gap-1.5 rounded-full border border-[#E4E7EC] bg-white px-3 py-1.5 text-[13px] font-bold text-[#070A56] hover:border-[#02BC87] transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-[#02704D]" />
              <span className="tabular-nums">{cartCount}</span>
            </button>
          )}

          <a
            aria-label={isUrdu ? 'View website in English' : 'ویب سائٹ اردو میں دیکھیں'}
            className="items-center gap-1.5 rounded-full border border-[#E4E7EC] px-3 py-1.5 text-[13px] font-semibold text-[#070A56] transition-colors hover:border-[#02BC87] hover:text-[#02704D] hidden min-[992px]:inline-flex whitespace-nowrap shrink-0"
            href={isUrdu ? '/' : '/ur'}
            onClick={(e) => handleLink(e, isUrdu ? '/' : '/ur')}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
            </svg>
            {isUrdu ? 'English' : 'اردو'}
          </a>

          <a
            href="https://play.google.com/store/apps/details?id=com.markaz.app&hl=en"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label="Download Markaz on Google Play Store"
            className="markaz_primay_button on_destop"
          >
            Download the App
          </a>

          <button
            type="button"
            className="hamburger_wrapper"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((o) => !o)}
          >
            <div className="hamburger_line up" />
            <div className="line_wrapper">
              <div className="hamburger_line" />
            </div>
            <div className="hamburger_line lower" />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-[990] min-[992px]:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </nav>
  );
}
