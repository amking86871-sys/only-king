import React from 'react';
import { POPULAR_SEARCHES } from '../data/markazData';
import { useStore } from '../context/StoreContext';

export function Footer({ isUrdu }: { isUrdu: boolean }) {
  const { navigate } = useStore();

  const onNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <footer dir={isUrdu ? 'rtl' : 'ltr'} className="border-t border-[#EAECF0] bg-[#F8FAFB] text-[#475467]">
      <div className="mx-auto max-w-[1200px] px-5 py-12">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] md:gap-9">
          <div className="col-span-2 md:col-span-1">
            <a aria-label="Markaz home" className="inline-block" href="/" onClick={(e) => onNav(e, isUrdu ? '/ur' : '/')}>
              <img
                alt="Markaz"
                width={140}
                height={37}
                decoding="async"
                src="/static-pages/images/logo.png"
                className="transition-transform duration-300 hover:scale-105"
              />
            </a>
            <p className="mt-4 max-w-[34ch] text-[13.5px] leading-relaxed text-[#667085]">
              {isUrdu
                ? 'پاکستان کا آن لائن بازار — بہترین قیمتوں پر لاکھوں پروڈکٹس، کیش آن ڈیلیوری اور 7 دن میں واپسی کے ساتھ۔ خریداری کریں یا گھر بیٹھے ری سیل کر کے کمائیں۔'
                : "Pakistan's online marketplace — millions of products at the best prices, with cash on delivery and 7-day returns. Shop, or resell and earn from home."}
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                aria-label="Markaz on Facebook"
                href="https://www.facebook.com/Markazappnow"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] text-[#475467] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#02BC87] hover:text-[#02704D] hover:shadow-sm"
              >
                <svg width="18" height="18" viewBox="0 0 22 23" fill="currentColor">
                  <path d="M13.1169 21.4044C17.623 20.4332 21 16.4254 21 11.6289C21 6.10605 16.5228 1.62891 11 1.62891C5.47715 1.62891 1 6.10605 1 11.6289C1 16.5745 4.59016 20.6816 9.30645 21.4861V15.1773H6.76613V11.7902H9.30645V9.24987C9.30645 7.37921 10.8229 5.86278 12.6935 5.86278H16.5645V8.4031H13.7621C13.4058 8.4031 13.1169 8.69197 13.1169 9.04826V11.7902H16.5645L15.6774 15.1773H13.1169V21.4044Z" />
                </svg>
              </a>
              <a
                aria-label="Markaz on Instagram"
                href="https://www.instagram.com/markaz_app"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] text-[#475467] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#02BC87] hover:text-[#02704D] hover:shadow-sm"
              >
                <svg width="18" height="18" viewBox="0 0 22 23" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.26168 12C7.26168 14.0646 8.93538 15.7383 11 15.7383C13.0646 15.7383 14.7383 14.0646 14.7383 12C14.7383 9.93538 13.0646 8.26168 11 8.26168C8.93538 8.26168 7.26168 9.93538 7.26168 12ZM11 6.76636C8.10954 6.76636 5.76636 9.10954 5.76636 12C5.76636 14.8905 8.10954 17.2336 11 17.2336C13.8905 17.2336 16.2336 14.8905 16.2336 12C16.2336 9.10954 13.8905 6.76636 11 6.76636Z"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M6.60748 2C3.51055 2 1 4.51055 1 7.60748V16.3925C1 19.4894 3.51055 22 6.60748 22H15.3925C18.4894 22 21 19.4894 21 16.3925V7.60748C21 4.51055 18.4894 2 15.3925 2H6.60748ZM11 15.7383C8.93538 15.7383 7.26168 14.0646 7.26168 12C7.26168 9.93538 8.93538 8.26168 11 8.26168C13.0646 8.26168 14.7383 9.93538 14.7383 12C14.7383 14.0646 13.0646 15.7383 11 15.7383ZM15.1121 6.71963C15.1121 7.3132 15.5933 7.79439 16.1869 7.79439C16.7805 7.79439 17.2617 7.3132 17.2617 6.71963C17.2617 6.12605 16.7805 5.64486 16.1869 5.64486C15.5933 5.64486 15.1121 6.12605 15.1121 6.71963Z"
                  />
                </svg>
              </a>
              <a
                aria-label="Markaz on LinkedIn"
                href="https://www.linkedin.com/company/markaz-tech"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] text-[#475467] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#02BC87] hover:text-[#02704D] hover:shadow-sm"
              >
                <svg width="18" height="18" viewBox="0 0 22 23" fill="currentColor">
                  <path d="M5.54013 22.0016V8.50656H1.25294V22.0016H5.54013ZM3.39709 6.66293C4.89211 6.66293 5.82269 5.62667 5.82269 4.33169C5.79484 3.0075 4.89217 2 3.42546 2C1.95899 2 1 3.00752 1 4.33169C1 5.62673 1.93035 6.66293 3.36911 6.66293H3.39709ZM7.91308 22.0016H12.2003V14.4653C12.2003 14.062 12.2281 13.6591 12.3413 13.3707C12.6513 12.5649 13.3567 11.7303 14.541 11.7303C16.0923 11.7303 16.713 12.9678 16.713 14.782V22.0015H20.9999V14.2636C20.9999 10.1184 18.8848 8.18973 16.0641 8.18973C13.7513 8.18973 12.7359 9.54228 12.1718 10.4635H12.2004V8.50628H7.91318C7.96944 9.77258 7.91308 22.0016 7.91308 22.0016Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">
              {isUrdu ? 'خریداری' : 'Shop'}
            </h3>
            {[
              { label: isUrdu ? 'زنانہ اَن سٹچ' : "Women's Unstitched", href: "/shop/home-page/Women's%20Unstitched" },
              { label: isUrdu ? 'زنانہ سلے ہوئے' : "Women's Stitched", href: "/shop/home-page/Women's%20Stitched" },
              { label: isUrdu ? 'مردانہ سلے ہوئے' : "Men's Stitched", href: "/shop/home-page/Men's%20Stitched" },
              { label: isUrdu ? 'کاسمیٹکس' : 'Cosmetics', href: '/shop/home-page/Cosmetics' },
              { label: isUrdu ? 'الیکٹرانکس' : 'Electronics', href: '/shop/home-page/Electronics' },
              { label: isUrdu ? 'جیولری' : 'Jewellery', href: '/shop/home-page/Jewellery' },
              { label: isUrdu ? 'بچوں کے کپڑے' : 'Kids Clothing', href: '/shop/home-page/Kids%20Clothing' },
              { label: isUrdu ? 'آج کی ڈیلز' : "Today's deals", href: '/shop/deals' },
              { label: isUrdu ? 'تمام کیٹیگریز' : 'All categories', href: '/shop/categories' },
            ].map((item) => (
              <a
                key={item.label}
                className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
                href={item.href}
                onClick={(e) => onNav(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">
              {isUrdu ? 'چین سے خریداری' : 'Shop from China'}
            </h3>
            {[
              { label: isUrdu ? 'مرکز چین دیکھیں' : 'Browse Markaz China', href: '/china' },
              { label: isUrdu ? 'چین سے کیش آن ڈیلیوری' : 'Order from China (COD)', href: '/blog-post/order-from-china-to-pakistan-cash-on-delivery' },
              { label: isUrdu ? 'چین ڈیلیوری ٹائم' : 'China delivery time', href: '/blog-post/china-to-pakistan-delivery-time' },
              { label: isUrdu ? 'کیا آرڈر محفوظ ہے؟' : 'Is it safe to order?', href: '/blog-post/is-it-safe-to-order-from-china-pakistan' },
              { label: isUrdu ? 'فیکٹریوں سے براہِ راست' : 'Buy direct from factories', href: '/blog-post/buy-direct-from-china-factories-pakistan' },
            ].map((item) => (
              <a
                key={item.label}
                className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
                href={item.href}
                onClick={(e) => onNav(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">
              {isUrdu ? 'مرکز سے کمائیں' : 'Earn with Markaz'}
            </h3>
            {[
              { label: isUrdu ? 'ری سیلنگ ایپ' : 'Reselling app', href: '/reseller-pk' },
              { label: isUrdu ? 'ڈراپ شپنگ پورٹل' : 'Dropshipping portal', href: '/dropshipping-portal' },
              { label: isUrdu ? 'اسٹور پر ایکسپورٹ' : 'Export to my store', href: '/export-to-store' },
              { label: isUrdu ? 'شاپ فائی ایکسپورٹ' : 'Export to Shopify', href: '/sell-on-shopify' },
              { label: isUrdu ? 'وو کامرس ایکسپورٹ' : 'Export to WooCommerce', href: '/sell-on-woocommerce' },
              { label: isUrdu ? 'پروڈکٹ ڈیٹا ایکسپورٹ' : 'Export product data', href: '/export-product-data' },
              { label: isUrdu ? 'پاکستان میں ڈراپ شپنگ' : 'Dropshipping in Pakistan', href: '/blog-post/dropshipping-business-in-pakistan' },
              { label: isUrdu ? 'بہترین ڈراپ شپنگ ایپس' : 'Best dropshipping apps', href: '/blog-post/best-local-dropshipping-apps-in-pakistan' },
              { label: isUrdu ? 'بغیر سرمایہ کاری شروع کریں' : 'Start with no investment', href: '/blog-post/how-to-start-dropshipping-in-pakistan-without-investment' },
            ].map((item) => (
              <a
                key={item.label}
                className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
                href={item.href}
                onClick={(e) => onNav(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">
              {isUrdu ? 'کمپنی' : 'Company'}
            </h3>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/about" onClick={(e) => onNav(e, '/about')}>
              {isUrdu ? 'مرکز کے بارے میں' : 'About Markaz'}
            </a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/markaz-app-for-pc" onClick={(e) => onNav(e, '/markaz-app-for-pc')}>
              {isUrdu ? 'پی سی کے لیے مرکز ایپ' : 'Markaz app for PC'}
            </a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/blog-post" onClick={(e) => onNav(e, '/blog-post')}>
              {isUrdu ? 'بلاگ' : 'Blog'}
            </a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/affiliate" onClick={(e) => onNav(e, '/affiliate')}>
              {isUrdu ? 'ایفیلی ایٹ پروگرام' : 'Affiliate program'}
            </a>
            <a
              href="https://main.d3r609ax10f8t0.amplifyapp.com/signup"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]"
            >
              {isUrdu ? 'سپلائر بنیں' : 'Become a supplier'}
            </a>
          </div>
        </div>

        <div className="mt-9 border-t border-[#EAECF0] pt-6">
          <h3 className="mb-3 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">
            {isUrdu ? 'مقبول تلاش' : 'Popular searches'}
          </h3>
          <div className="flex flex-wrap gap-2">
            {POPULAR_SEARCHES.map((ps) => (
              <a
                key={ps.label}
                className="rounded-full border border-[#E4E7EC] bg-white px-3 py-1.5 text-[12.5px] text-[#475467] transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
                href={ps.href}
                onClick={(e) => onNav(e, ps.href)}
              >
                {isUrdu ? ps.labelUr : ps.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-t border-[#EAECF0] pt-6 text-[13px] text-[#667085] sm:grid-cols-2">
          <div>
            <p className="mb-1 font-semibold text-[#101828]">{isUrdu ? 'پاکستان آفس' : 'Pakistan office'}</p>
            <p>Street No. 34, Sector G-9/1, Islamabad, Pakistan</p>
            <p dir="ltr">+92 302 2222277 · hello@markaz.app</p>
          </div>
          <div>
            <p className="mb-1 font-semibold text-[#101828]">{isUrdu ? 'امریکہ آفس' : 'US office'}</p>
            <p>2810 North Church Street, Wilmington, DE, 19802</p>
            <p dir="ltr">+1 302 8303060 · hello@markaz.app</p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#EAECF0] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-5 py-5 sm:flex-row">
          <p className="text-[12.5px] text-[#667085]">
            © 2026 Markaz Inc. · {isUrdu ? 'پاکستان کا آن لائن بازار' : "Pakistan's online marketplace"}
          </p>
          <div className="flex items-center gap-5 text-[12.5px]">
            <a
              className="text-[#667085] hover:text-[#02704D]"
              href="/terms-and-conditions"
              onClick={(e) => onNav(e, '/terms-and-conditions')}
            >
              {isUrdu ? 'شرائط و ضوابط' : 'Terms & Conditions'}
            </a>
            <a
              className="text-[#667085] hover:text-[#02704D]"
              href="/privacy-and-confidentiality"
              onClick={(e) => onNav(e, '/privacy-and-confidentiality')}
            >
              {isUrdu ? 'پرائیویسی' : 'Privacy'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
