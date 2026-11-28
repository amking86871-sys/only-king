export interface MarkazProduct {
  id: string;
  href: string;
  img: string;
  title: string;
  price: number;
  rating: number | null;
  sold?: number | null;
  topPick?: boolean;
  origin: 'pakistan' | 'china';
  category: string;
  images?: string[];
  description?: string;
  sku?: string;
  brand?: string;
}

export interface HomeSection {
  heading: string;
  headingUr: string;
  sub: string;
  seeAll: string;
  items: MarkazProduct[];
}

export interface CategoryItem {
  name: string;
  nameUr?: string;
  href: string;
  img: string;
}

export const HOME_CATEGORIES: CategoryItem[] = [
  { name: "Cosmetics", nameUr: "کاسمیٹکس", href: "/shop/home-page/Cosmetics", img: "/categoryIcons/7.webp" },
  { name: "Women's Unstitched", nameUr: "زنانہ اَن سٹچ", href: "/shop/home-page/Women's%20Unstitched", img: "/categoryIcons/1.webp" },
  { name: "Women's Stitched", nameUr: "زنانہ سلے ہوئے", href: "/shop/home-page/Women's%20Stitched", img: "/categoryIcons/10.webp" },
  { name: "Kids Clothing", nameUr: "بچوں کے کپڑے", href: "/shop/home-page/Kids%20Clothing", img: "/categoryIcons/3.webp" },
  { name: "Jewellery", nameUr: "جیولری", href: "/shop/home-page/Jewellery", img: "/categoryIcons/13.webp" },
  { name: "Electronics", nameUr: "الیکٹرانکس", href: "/shop/home-page/Electronics", img: "/categoryIcons/22.webp" },
  { name: "Women's Handbags", nameUr: "زنانہ ہینڈ بیگز", href: "/shop/home-page/Women's%20Handbags", img: "/categoryIcons/8.webp" },
  { name: "Shoes", nameUr: "جوتے", href: "/shop/home-page/Shoes", img: "/categoryIcons/27.webp" },
  { name: "Perfumes", nameUr: "پرفیومز", href: "/shop/home-page/Perfumes", img: "/categoryIcons/32.webp" }
];

export const HOME_OCCASIONS = [
  { label: "Eid edit", labelUr: "عید ایڈٹ", href: "/shop/home-page/Women's%20Unstitched", cls: "bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]" },
  { label: "Wedding ready", labelUr: "شادی کی تیاری", href: "/shop/home-page/Women's%20Stitched", cls: "bg-[#FCE7F3] text-[#9D174D] border-[#FBCFE8]" },
  { label: "Office looks", labelUr: "آفس لُکس", href: "/shop/home-page/Women's%20Stitched", cls: "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]" },
  { label: "Daily wear", labelUr: "روزمرہ پہناوا", href: "/shop/home-page/Women's%20Unstitched", cls: "bg-[#EEF2FF] text-[#3730A3] border-[#C7D2FE]" },
  { label: "Glow-up", labelUr: "گلو اَپ", href: "/shop/home-page/Cosmetics", cls: "bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]" },
  { label: "Gift mode", labelUr: "گفٹ موڈ", href: "/shop/deals", cls: "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]" }
];

export const ALL_CATEGORIES: CategoryItem[] = [
  {
    "name": "Cosmetics",
    "href": "/shop/home-page/Cosmetics",
    "img": "/categoryIcons/7.webp"
  },
  {
    "name": "Women's Unstitched",
    "href": "/shop/home-page/Women's%20Unstitched",
    "img": "/categoryIcons/1.webp"
  },
  {
    "name": "Women's Stitched",
    "href": "/shop/home-page/Women's%20Stitched",
    "img": "/categoryIcons/10.webp"
  },
  {
    "name": "Men's Unstitched",
    "href": "/shop/home-page/Men's%20Unstitched",
    "img": "/categoryIcons/6.webp"
  },
  {
    "name": "Kids Clothing",
    "href": "/shop/home-page/Kids%20Clothing",
    "img": "/categoryIcons/3.webp"
  },
  {
    "name": "Women's Handbags",
    "href": "/shop/home-page/Women's%20Handbags",
    "img": "/categoryIcons/8.webp"
  },
  {
    "name": "Men's Stitched",
    "href": "/shop/home-page/Men's%20Stitched",
    "img": "/categoryIcons/11.webp"
  },
  {
    "name": "Kids Accessories",
    "href": "/shop/home-page/Kids%20Accessories",
    "img": "/categoryIcons/42.webp"
  },
  {
    "name": "Jewellery",
    "href": "/shop/home-page/Jewellery",
    "img": "/categoryIcons/13.webp"
  },
  {
    "name": "Kitchenware",
    "href": "/shop/home-page/Kitchenware",
    "img": "/categoryIcons/43.webp"
  },
  {
    "name": "Fashion Accessories",
    "href": "/shop/home-page/Fashion%20Accessories",
    "img": "/categoryIcons/26.webp"
  },
  {
    "name": "Home Essentials",
    "href": "/shop/home-page/Home%20Essentials",
    "img": "/categoryIcons/17.webp"
  },
  {
    "name": "Bedding",
    "href": "/shop/home-page/Bedding",
    "img": "/categoryIcons/4.webp"
  },
  {
    "name": "Shoes",
    "href": "/shop/home-page/Shoes",
    "img": "/categoryIcons/27.webp"
  },
  {
    "name": "Festive Collection",
    "href": "/shop/home-page/Festive%20Collection",
    "img": "/categoryIcons/29.webp"
  },
  {
    "name": "Home Decor",
    "href": "/shop/home-page/Home%20Decor",
    "img": "/categoryIcons/23.webp"
  },
  {
    "name": "Islamic Accessories",
    "href": "/shop/home-page/Islamic%20Accessories",
    "img": "/categoryIcons/21.webp"
  },
  {
    "name": "Mother & Baby",
    "href": "/shop/home-page/Mother%20%26%20Baby",
    "img": "/categoryIcons/34.webp"
  },
  {
    "name": "Women Undergarments",
    "href": "/shop/home-page/Women%20Undergarments",
    "img": "/categoryIcons/16.webp"
  },
  {
    "name": "Men's Undergarments",
    "href": "/shop/home-page/Men's%20Undergarments",
    "img": "/categoryIcons/28.webp"
  },
  {
    "name": "Books & Stationery",
    "href": "/shop/home-page/Books%20%26%20Stationery",
    "img": "/categoryIcons/37.webp"
  },
  {
    "name": "Electronic Accessories",
    "href": "/shop/home-page/Electronic%20Accessories",
    "img": "/categoryIcons/41.webp"
  },
  {
    "name": "Perfumes",
    "href": "/shop/home-page/Perfumes",
    "img": "/categoryIcons/32.webp"
  },
  {
    "name": "Men's Shawls",
    "href": "/shop/home-page/Men's%20Shawls",
    "img": "/categoryIcons/14.webp"
  },
  {
    "name": "Women's Shawls",
    "href": "/shop/home-page/Women's%20Shawls",
    "img": "/categoryIcons/5.webp"
  },
  {
    "name": "Bags",
    "href": "/shop/home-page/Bags",
    "img": "/categoryIcons/24.webp"
  },
  {
    "name": "Home Linen",
    "href": "/shop/home-page/Home%20Linen",
    "img": "/categoryIcons/15.webp"
  },
  {
    "name": "Auto & Bike Accessories",
    "href": "/shop/home-page/Auto%20%26%20Bike%20Accessories",
    "img": "/categoryIcons/30.webp"
  },
  {
    "name": "Fitness",
    "href": "/shop/home-page/Fitness",
    "img": "/categoryIcons/40.webp"
  },
  {
    "name": "Electronics",
    "href": "/shop/home-page/Electronics",
    "img": "/categoryIcons/22.webp"
  },
  {
    "name": "Other",
    "href": "/shop/home-page/Other",
    "img": "/categoryIcons/20.webp"
  }
];

export const CHINA_CATEGORIES: CategoryItem[] = [
  {
    "name": "Jewellery & Accessories",
    "href": "/china/categories/jewellery-accessories-54",
    "img": "/static-cdn/category/china/54.webp"
  },
  {
    "name": "Women's Clothing",
    "href": "/china/categories/womens-clothing-10166",
    "img": "/static-cdn/category/china/10166.webp"
  },
  {
    "name": "Bags & Wallets",
    "href": "/china/categories/bags-wallets-1042954",
    "img": "/static-cdn/category/china/1042954.webp"
  },
  {
    "name": "Shoes",
    "href": "/china/categories/shoes-1038378",
    "img": "/static-cdn/category/china/1038378.webp"
  },
  {
    "name": "Kids Clothing",
    "href": "/china/categories/kids-clothing-311",
    "img": "/static-cdn/category/china/311.webp"
  },
  {
    "name": "Menswear",
    "href": "/china/categories/menswear-10165",
    "img": "/static-cdn/category/china/10165.webp"
  },
  {
    "name": "Electronics",
    "href": "/china/categories/electronics-7",
    "img": "/static-cdn/category/china/7.webp"
  },
  {
    "name": "Undergarments & Nightwear",
    "href": "/china/categories/undergarments-nightwear-312",
    "img": "/static-cdn/category/china/312.webp"
  },
  {
    "name": "Cosmetics",
    "href": "/china/categories/cosmetics-97",
    "img": "/static-cdn/category/china/97.webp"
  },
  {
    "name": "Office & Stationery",
    "href": "/china/categories/office-stationery-67",
    "img": "/static-cdn/category/china/67.webp"
  },
  {
    "name": "Toys",
    "href": "/china/categories/toys-1813",
    "img": "/static-cdn/category/china/1813.webp"
  },
  {
    "name": "Sports Outdoor",
    "href": "/china/categories/sports-outdoor-18",
    "img": "/static-cdn/category/china/18.webp"
  }
];

export const HOME_SECTIONS: HomeSection[] = [
  {
    "heading": "Markaz Mela Sponsored",
    "headingUr": "Markaz Mela Sponsored",
    "sub": "Adjustable Silver Ring for Women Modern Design Elegant Daily Wear",
    "seeAll": "/shop",
    "items": [
      {
        "id": "697800",
        "href": "/shop/product/adjustable-silver-ring-for-women-modern-design-elegant-daily-wear/697800",
        "img": "/static-cdn/pakistan/thumbnails/products/1905-44-697800-product-1.webp",
        "title": "Adjustable Silver Ring for Women Modern Design Elegant Daily Wear",
        "price": 741,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Jewellery"
      },
      {
        "id": "718906",
        "href": "/shop/product/adjustable-wave-charm-ring-925-sterling-silver-women/718906",
        "img": "/static-cdn/pakistan/thumbnails/products/1905-44-718906-product-1.webp",
        "title": "Adjustable Wave Charm Ring 925 Sterling Silver Women",
        "price": 741,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Jewellery"
      },
      {
        "id": "758297",
        "href": "/shop/product/portable-rechargeable-fan-1-pc-easy-to-use-and-efficient-cooling-solution/758297",
        "img": "/static-cdn/pakistan/thumbnails/products/1905-121-758297-product-1.webp",
        "title": "Portable Rechargeable Fan - 1 Pc, Easy to Use and Efficient Cooling Solution",
        "price": 9999,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Electronics"
      },
      {
        "id": "100000006",
        "href": "/shop/product/dark-blue-s05-central-storage-box-for-cars/100000006",
        "img": "/static-cdn/thumbnails/863379217178_Image.webp",
        "title": "Dark Blue S05 Central Storage Box for Cars",
        "price": 3348,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Auto & Bike Accessories"
      },
      {
        "id": "100000011",
        "href": "/shop/product/luxury-cotton-embroidered-pillow-cover-elegant-button-closure/100000011",
        "img": "/static-cdn/appContentImages/770035602550/MainImageimage_5.webp",
        "title": "Luxury Cotton Embroidered Pillow Cover – Elegant Button Closure",
        "price": 1314,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Bedding"
      },
      {
        "id": "100000018",
        "href": "/shop/product/foreign-trade-waterproof-bed-hat-cross-border-padded-urine-proof-non-slip-all-inclusive-simmons-mattress-protection-set-bedspread-single-wholesale/100000018",
        "img": "/static-cdn/thumbnails/919183813945_Image.webp",
        "title": "Foreign trade waterproof bed hat cross-border padded urine proof non-slip all-inclusive Simmons mattress protection set bedspread single wholesale",
        "price": 3256,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Cosmetics"
      },
      {
        "id": "100000066",
        "href": "/shop/product/mens-anti-violet-sunglasses-with-zoom-progressive-focus/100000066",
        "img": "/static-cdn/thumbnails/680313640958_Image.webp",
        "title": "Men's Anti-Violet Sunglasses with Zoom & Progressive Focus",
        "price": 2180,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Jewellery"
      },
      {
        "id": "100000073",
        "href": "/shop/product/black-retro-crossbody-bag-for-women-2024/100000073",
        "img": "/static-cdn/thumbnails/858609208037_Image.webp",
        "title": "Black Retro Crossbody Bag for Women 2024",
        "price": 2612,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Women's Handbags"
      },
      {
        "id": "100000093",
        "href": "/shop/product/women-pink-graphic-t-shirt-2025-summer-loose-fit/100000093",
        "img": "/static-cdn/thumbnails/590790237633_Image.webp",
        "title": "Women Pink Graphic T-Shirt 2025 Summer Loose Fit",
        "price": 1423,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Women's Stitched"
      },
      {
        "id": "100000118",
        "href": "/shop/product/cross-border-hot-selling-high-quality-yoga-resistance-bands-for-sports-and-fitness-resistance-bands-for-yoga-and-dance-digital-resistance-bands/100000118",
        "img": "/static-cdn/thumbnails/1000682022755_Image.webp",
        "title": "Cross-Border Hot-Selling High-Quality Yoga Resistance Bands for Sports and Fitness, Resistance Bands for Yoga and Dance, Digital Resistance Bands",
        "price": 1109,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Fitness"
      }
    ]
  },
  {
    "heading": "Trending Products — direct from China",
    "headingUr": "Trending Products — چین سے براہِ راست",
    "sub": "2025 New Winter Unisex Solid Color Jacquard Flannel Warm Suit Thickened Thermal Couple Loungewear",
    "seeAll": "/china",
    "items": [
      {
        "id": "732252682536",
        "href": "/china/new-winter-unisex-solid-color-jacquard-flannel-warm-suit/732252682536",
        "img": "/static-cdn/thumbnails/732252682536_Image.webp",
        "title": "2025 New Winter Unisex Solid Color Jacquard Flannel Warm Suit Thickened Thermal Couple Loungewear",
        "price": 2532,
        "rating": 4.9,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Women's Unstitched"
      },
      {
        "id": "524761489776",
        "href": "/china/womens-adjustable-mesh-waist-cincher-25-cm-6-row-hooks/524761489776",
        "img": "/static-cdn/thumbnails/524761489776_Image_en.webp",
        "title": "Women's Adjustable Mesh Waist Cincher, 25 cm, 6-Row Hooks",
        "price": 1081,
        "rating": 4.9,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Women's Stitched"
      },
      {
        "id": "954426705680",
        "href": "/china/baby-flannel-set-kidsrens-winter-warm-pajamas-for-boys/954426705680",
        "img": "/static-cdn/thumbnails/appContentImages/954426705680/MainImageimage_1.webp",
        "title": "Baby Flannel Set, Kidsren's Winter Warm Pajamas for Boys and Girls, Thickeneded Home Clothes Two-Piece Set",
        "price": 2368,
        "rating": 4.9,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Women's Stitched"
      },
      {
        "id": "974449768177",
        "href": "/china/stainless-steel-card-holder-8-slots-4-colours/974449768177",
        "img": "/static-cdn/thumbnails/974449768177_Image.webp",
        "title": "Stainless Steel Card Holder – 8 Slots, 4 Colours",
        "price": 906,
        "rating": 4.9,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Women's Handbags"
      },
      {
        "id": "709452596277",
        "href": "/china/rechargeable-electric-hair-clipper-for-shaving/709452596277",
        "img": "/static-cdn/thumbnails/709452596277_Image.webp",
        "title": "Rechargeable Electric Hair Clipper for Shaving",
        "price": 1653,
        "rating": 4.9,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Electronics"
      },
      {
        "id": "762982958664",
        "href": "/china/retro-style-han-dynasty-shoes-old-beijing-cloth-shoes/762982958664",
        "img": "/static-cdn/thumbnails/762982958664_Image.webp",
        "title": "Retro Style Han Dynasty Shoes, Old Beijing Cloth Shoes for Women, Shallow Mouth, Comfortable and Breathable Ethnic Style Women's Shoes, Flat Heel, Soft Sole Embroidered Shoes",
        "price": 2406,
        "rating": 4.9,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Shoes"
      },
      {
        "id": "893206476604",
        "href": "/china/popular-hy300-portable-smart-projector-720p-h713-android-11/893206476604",
        "img": "/static-cdn/thumbnails/appContentImages/893206476604/MainImageimage_1.webp",
        "title": "Popular Hy300 Portable Smart Projector 720P H713 Android 11 Lcd Projector Supports High-Definition for Dormitories",
        "price": 5288,
        "rating": 4.9,
        "sold": null,
        "topPick": false,
        "origin": "china",
        "category": "Electronics"
      }
    ]
  },
  {
    "heading": "Markaz Featured",
    "headingUr": "Markaz Featured",
    "sub": "Premium Wool Shawl White Gold Border 3 Yards",
    "seeAll": "/shop",
    "items": [
      {
        "id": "649661",
        "href": "/shop/product/premium-wool-shawl-white-gold-border-3-yards/649661",
        "img": "/static-cdn/pakistan/thumbnails/products/1492-29-649661-product-1.webp",
        "title": "Premium Wool Shawl White Gold Border 3 Yards",
        "price": 1599,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Women's Unstitched"
      },
      {
        "id": "680781",
        "href": "/shop/product/men-s-unstitched-wool-plain-suit/680781",
        "img": "/static-cdn/pakistan/thumbnails/products/1492-20-680781-product-1.webp",
        "title": "Men’s Unstitched Wool Plain Suit",
        "price": 1769,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Women's Unstitched"
      },
      {
        "id": "758809",
        "href": "/shop/product/gender-watch/758809",
        "img": "/static-cdn/pakistan/thumbnails/products/1609-133-758649-product-3.webp",
        "title": "<Gender> Watch",
        "price": 2589,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Jewellery"
      },
      {
        "id": "761997",
        "href": "/shop/product/luxury-iced-out-diamond-watches/761997",
        "img": "/static-cdn/pakistan/thumbnails/products/1609-132-MZ1609201012ASCN-761997001-product-1.webp",
        "title": "Luxury Iced Out Diamond Watches",
        "price": 3589,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Jewellery"
      },
      {
        "id": "783352",
        "href": "/shop/product/mobile-phone-holder-10-grey/783352",
        "img": "/static-cdn/pakistan/thumbnails/products/2429-97-MZ2429200019MEBR-783352001-product-1.webp",
        "title": "Mobile Phone Holder 10 Grey",
        "price": 1670,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Electronics"
      },
      {
        "id": "783480",
        "href": "/shop/product/zalvion-rolex-watch/783480",
        "img": "/static-cdn/pakistan/thumbnails/products/1609-132-MZ1609201015ASCN-783480001-product-1.webp",
        "title": "Zalvion Rolex watch",
        "price": 3069,
        "rating": 5,
        "sold": 142,
        "topPick": true,
        "origin": "pakistan",
        "category": "Men's Watches",
        "brand": "Zalvion",
        "sku": "MZ1609201015ASCN"
      },
      {
        "id": "783482",
        "href": "/shop/product/zalvion-crystal-time-watch/783482",
        "img": "/static-cdn/pakistan/thumbnails/products/1609-132-MZ1609201016ASCN-783482001-product-1.webp",
        "title": "Zalvion Crystal time watch",
        "price": 3069,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Jewellery"
      },
      {
        "id": "783530",
        "href": "/shop/product/crystal-time-couple-watch-black-golden/783530",
        "img": "/static-cdn/pakistan/thumbnails/products/1609-284-MZ1609201021ASCN-783530001-product-1.webp",
        "title": "Crystal time couple watch ( Black &golden )",
        "price": 3569,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Jewellery"
      },
      {
        "id": "783531",
        "href": "/shop/product/zalvion-bracelet-watch/783531",
        "img": "/static-cdn/pakistan/thumbnails/products/1609-133-MZ1609201022ASCN-783531001-product-1.webp",
        "title": "Zalvion Bracelet watch",
        "price": 669,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Women's Stitched"
      },
      {
        "id": "783540",
        "href": "/shop/product/comely-two-tone-watch/783540",
        "img": "/static-cdn/pakistan/thumbnails/products/1609-284-MZ1609201029ASCN-783540001-product-1.webp",
        "title": "Comely two tone watch",
        "price": 3569,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Jewellery"
      },
      {
        "id": "783548",
        "href": "/shop/product/golden-rounded-with-blue-felted-glass-gold-dial/783548",
        "img": "/static-cdn/pakistan/thumbnails/products/1609-133-MZ1609201036ASCN-783548001-product-1.webp",
        "title": "Golden rounded with blue felted glass ( gold Dial )",
        "price": 1569,
        "rating": 5,
        "sold": null,
        "topPick": false,
        "origin": "pakistan",
        "category": "Women's Unstitched"
      }
    ]
  }
];

export const ALL_PRODUCTS: MarkazProduct[] = [
  {
    "id": "100000117",
    "href": "/shop/product/women-casual-sports-suit-yellow-white-ghost-step-dance-set/100000117",
    "img": "/static-cdn/thumbnails/598917134531_Image.webp",
    "title": "Women Casual Sports Suit Yellow White Ghost Step Dance Set",
    "price": 2087,
    "rating": 5,
    "sold": 96,
    "topPick": true,
    "origin": "china",
    "category": "Women's Stitched",
    "brand": "red note finds",
    "sku": "RN00117",
    "images": [
      "/static-cdn/appContentImages/598917134531/MainImageimage_1.webp",
      "/static-cdn/appContentImages/598917134531/MainImageimage_2.webp",
      "/static-cdn/appContentImages/598917134531/MainImageimage_3.webp",
      "/static-cdn/appContentImages/598917134531/MainImageimage_4.webp",
      "/static-cdn/appContentImages/598917134531/MainImageimage_5.webp"
    ],
    "description": "Stylish 2-piece women's casual sports suit in vibrant yellow & white contrast design, ideal for dance, workouts, lounging, and everyday streetwear.\n\n- Soft, breathable fabric for all-day movement and comfort\n- Relaxed trendy fit suitable for sports, dance practice, and casual outings\n- Durable stitching with vibrant colorfast print\n- Cash on delivery across Pakistan with 7-day returns\n\nProduct Code: RN00117"
  },
  {
    "id": "100000070",
    "href": "/shop/product/gold-plated-heart-clasp-hollow-love-necklace-for-women/100000070",
    "img": "/static-cdn/thumbnails/891163892637_Image.webp",
    "title": "Gold Plated Heart Clasp Hollow Love Necklace for Women",
    "price": 1040,
    "rating": 5,
    "sold": 128,
    "topPick": true,
    "origin": "china",
    "category": "Jewellery",
    "brand": "red note finds",
    "sku": "RN00070",
    "images": [
      "/static-cdn/appContentImages/891163892637/MainImageimage_1.webp",
      "/static-cdn/appContentImages/891163892637/MainImageimage_2.webp",
      "/static-cdn/appContentImages/891163892637/MainImageimage_3.webp",
      "/static-cdn/appContentImages/891163892637/MainImageimage_4.webp",
      "/static-cdn/appContentImages/891163892637/MainImageimage_5.webp"
    ],
    "description": "This elegant gold-plated necklace is perfect for any occasion, from weddings to office events, offering a timeless look that complements both traditional and modern outfits.\n\n- Gold-plated finish for a luxurious look\n- Heart-shaped clasp for a romantic touch\n- Made from durable titanium steel\n- Non-fading and long-lasting design\n- Perfect for weddings, parties, or daily wear\n\nProduct Code: RN00070"
  },
  {
    "id": "10000002",
    "href": "/shop/product/summer-new-solar-charging-fan-hat-adult-breathable-mesh-hat-sun-protection-outdoor-leisure-baseball-cap/10000002",
    "img": "/static-cdn/pakistan/thumbnails/products/1905-121-758297-product-1.webp",
    "title": "Summer New Solar Charging Fan Hat Adult Breathable Mesh Hat Sun Protection Outdoor Leisure Baseball Cap",
    "price": 1499,
    "rating": 5,
    "sold": 112,
    "topPick": true,
    "origin": "china",
    "category": "Electronics",
    "brand": "red note finds",
    "sku": "RN00002",
    "images": [
      "/static-cdn/pakistan/thumbnails/products/1905-121-758297-product-1.webp"
    ],
    "description": "Stay cool under the sun with our innovative Solar Charging Fan Hat. Designed with a built-in solar-powered fan on the brim, breathable mesh fabric, and UV sun protection, it's the ultimate outdoor companion for summer, sports, and leisure.\n\n- Built-in mini fan powered by solar charging and USB backup\n- Breathable mesh construction for maximum airflow and comfort\n- Adjustable baseball cap strap for a secure fit\n- Excellent sun protection for outdoor activities, hiking, and travel\n\nProduct Code: RN00002"
  },
  {
    "id": "100000028",
    "href": "/shop/product/xiaomi-17-13-15-9-pro-silicone-anti-drop-case/100000028",
    "img": "/static-cdn/thumbnails/666954807302_Image.webp",
    "title": "Xiaomi 17 13 15 9 Pro Silicone Anti-Drop Case",
    "price": 1071,
    "rating": 5,
    "sold": 84,
    "topPick": true,
    "origin": "china",
    "category": "Electronics",
    "brand": "red note finds",
    "sku": "RN00028",
    "images": [
      "/static-cdn/appContentImages/666954807302/MainImageimage_1.webp",
      "/static-cdn/appContentImages/666954807302/MainImageimage_2.webp",
      "/static-cdn/appContentImages/666954807302/MainImageimage_3.webp",
      "/static-cdn/appContentImages/666954807302/MainImageimage_4.webp",
      "/static-cdn/appContentImages/666954807302/MainImageimage_5.webp"
    ],
    "description": "Premium quality phone case designed to protect your device from scratches, drops, and dust while keeping your phone safe and stylish. Made with durable silicone, it’s lightweight yet strong enough to handle daily wear and tear.\n\n- Made with high-grade silicone for long-lasting protection\n- Transparent lens design for clear visibility\n- Anti-drop protection to prevent scratches and impacts\n- Soft shell material for gentle contact with your phone\n\nProduct Code: RN00028"
  },
  {
    "id": "718888",
    "href": "/shop/product/rgb-gaming-mouse-multicolor-portable-abs-50ml/718888",
    "img": "/static-cdn/pakistan/thumbnails/products/1905-105-718888-product-1.webp",
    "title": "RGB Gaming Mouse Multicolor Portable ABS 50ml",
    "price": 707,
    "rating": 5,
    "sold": 164,
    "topPick": true,
    "origin": "pakistan",
    "category": "Electronics",
    "brand": "red note finds",
    "sku": "MZ1905200053RDNEFS",
    "images": [
      "/static-cdn/pakistan/products/1905-105-718888-product-1.webp",
      "/static-cdn/pakistan/products/1905-105-718888-product-2.webp"
    ],
    "description": "Experience gaming like never before with our Portable RGB Gaming Mouse. Crafted from durable ABS plastic, this multicolor mouse not only looks stunning but also enhances your gaming performance.\n\n- Portable and lightweight design for gaming on the go\n- Vibrant multi-color RGB LED lighting effects\n- Ergonomic shape for all-day comfort and high precision\n- Durable ABS construction for long-term use\n- Best price in Pakistan for gamers\n\nProduct Code: MZ1905200053RDNEFS"
  },
  {
    "id": "680869",
    "href": "/shop/product/peach-nude-lip-balm-glossy-hydrating-for-all-skin-tones/680869",
    "img": "/static-cdn/pakistan/thumbnails/products/1905-72-680869-product-1.webp",
    "title": "Peach Nude Lip Balm Glossy Hydrating for All Skin Tones",
    "price": 1129,
    "rating": 5,
    "sold": 118,
    "topPick": true,
    "origin": "pakistan",
    "category": "Cosmetics",
    "brand": "red note finds",
    "sku": "MZ1905200006RDNEFS",
    "images": [
      "/static-cdn/pakistan/products/1905-72-680869-product-1.webp"
    ],
    "description": "Keep your lips soft, smooth, and glowing all day long with this premium lip balm—perfect for Pakistan’s hot, dry climate and ideal for office, school, or casual outings.\n\n- Hydrating formula with nourishing cream for soft, supple lips\n- Glossy finish that adds shine without stickiness\n- Peach nude shade—perfect for everyday wear and special occasions\n- Lightweight, non-sticky texture that absorbs quickly\n- Durable and long-lasting, ideal for Pakistani weather\n\nProduct Code: MZ1905200006RDNEFS"
  },
  {
    "id": "100000057",
    "href": "/shop/product/black-rhomboid-chain-crossbody-bag-for-women/100000057",
    "img": "/static-cdn/thumbnails/608694610572_Image.webp",
    "title": "Black Rhomboid Chain Crossbody Bag for Women",
    "price": 3401,
    "rating": 5,
    "sold": 92,
    "topPick": true,
    "origin": "china",
    "category": "Women's Handbags",
    "brand": "red note finds",
    "sku": "RN00057",
    "images": [
      "/static-cdn/appContentImages/608694610572/MainImageimage_1.webp",
      "/static-cdn/appContentImages/608694610572/MainImageimage_2.webp",
      "/static-cdn/appContentImages/608694610572/MainImageimage_3.webp",
      "/static-cdn/appContentImages/608694610572/MainImageimage_4.webp",
      "/static-cdn/appContentImages/608694610572/MainImageimage_5.webp"
    ],
    "description": "This elegant black crossbody bag is perfect for any occasion, from office to evening outings. Its stylish rhomboid design and gold-tone hardware make it a standout accessory that complements both casual and formal outfits.\n\n- Rhomboid design with gold-tone clasp for a chic look\n- Premium quality black leather with quilted texture\n- Adjustable chain strap for comfortable shoulder or crossbody wear\n- Compact size perfect for daily use and travel\n- Stylish and durable, ideal for modern women\n\nProduct Code: RN00057"
  },
  {
    "id": "100000061",
    "href": "/shop/product/couple-slippers-womens-summer-new-couple-home-indoor-50-non-slip-bathroom-bath-48-plus-size-slippers-for-men/100000061",
    "img": "/static-cdn/thumbnails/861783687745_Image.webp",
    "title": "Couple Slippers Women's Summer New Couple Home Indoor 50 Non-slip Bathroom Bath 48 plus size Slippers for Men",
    "price": 1322,
    "rating": 5,
    "sold": 76,
    "topPick": true,
    "origin": "china",
    "category": "Shoes",
    "brand": "red note finds",
    "sku": "RN00061",
    "images": [
      "/static-cdn/appContentImages/861783687745/MainImageimage_1.webp",
      "/static-cdn/appContentImages/861783687745/MainImageimage_2.webp",
      "/static-cdn/appContentImages/861783687745/MainImageimage_3.webp",
      "/static-cdn/appContentImages/861783687745/MainImageimage_4.webp",
      "/static-cdn/appContentImages/861783687745/MainImageimage_5.webp"
    ],
    "description": "High-quality summer couple indoor slippers designed with non-slip sole, ultra-soft cushioned footbed, and quick-drying bathroom bath grip. Suitable for men and women up to plus size 48–50.\n\n- Ultra-comfortable lightweight EVA material\n- Anti-slip textured waterproof sole for bathroom and indoor use\n- Ergonomic footbed support for all-day comfort\n- Factory-direct price with COD delivery across Pakistan\n\nProduct Code: RN00061"
  },
  {
    "id": "649726",
    "href": "/shop/product/kids-smiley-eva-slippers-summer-comfort-non-slip/649726",
    "img": "/static-cdn/pakistan/thumbnails/products/1257-203-649726-product-1.webp",
    "title": "Kids Smiley EVA Slippers Summer Comfort Non-slip",
    "price": 999,
    "rating": 5,
    "sold": 41,
    "topPick": false,
    "origin": "pakistan",
    "category": "Shoes",
    "sku": "MZ1257200001SMIL"
  },
  {
    "id": "195792",
    "href": "/shop/product/black-camel-boo-slippers-with-bow-for-men-pakistan/195792",
    "img": "/static-cdn/pakistan/thumbnails/products/499-35707-195792-product-1.jpg",
    "title": "Black Camel Boo Slippers with Bow for Men Pakistan",
    "price": 1299,
    "rating": 4.9,
    "sold": 60,
    "topPick": false,
    "origin": "pakistan",
    "category": "Shoes"
  },
  {
    "id": "645982",
    "href": "/shop/product/kids-flip-flops-purple-non-slip-sandals/645982",
    "img": "/static-cdn/pakistan/thumbnails/products/1257-203-645982-product-1.webp",
    "title": "Kids Flip Flops Purple Non-slip Sandals",
    "price": 850,
    "rating": 5,
    "sold": 33,
    "topPick": false,
    "origin": "pakistan",
    "category": "Shoes"
  },
  {
    "id": "649728",
    "href": "/shop/product/kids-cartoon-sandals-for-hot-summer-home-wear/649728",
    "img": "/static-cdn/pakistan/thumbnails/products/1257-203-649728-product-1.webp",
    "title": "Kids Cartoon Sandals for Hot Summer Home Wear",
    "price": 899,
    "rating": 5,
    "sold": 28,
    "topPick": false,
    "origin": "pakistan",
    "category": "Shoes"
  },
  {
    "id": "646012",
    "href": "/shop/product/kids-cartoon-slippers-pvc-soft-comfort-school-home-wear/646012",
    "img": "/static-cdn/pakistan/thumbnails/products/1257-203-646012-product-1.webp",
    "title": "Kids Cartoon Slippers PVC Soft Comfort School Home Wear",
    "price": 950,
    "rating": 5,
    "sold": 45,
    "topPick": false,
    "origin": "pakistan",
    "category": "Shoes"
  },
  {
    "id": "666361",
    "href": "/shop/product/premium-silk-face-mask-for-girls-silk-blue-adjustable/666361",
    "img": "/static-cdn/pakistan/thumbnails/products/1771-223-666361-product-1.webp",
    "title": "Premium Silk Face Mask for Girls Silk Blue Adjustable",
    "price": 669,
    "rating": 5,
    "sold": 38,
    "topPick": true,
    "origin": "pakistan",
    "category": "Cosmetics",
    "brand": "leema store",
    "sku": "MZ1771200001LASE",
    "images": [
      "/static-cdn/pakistan/products/1771-223-666361-product-1.webp",
      "/static-cdn/pakistan/products/1771-223-666361-product-2.webp",
      "/static-cdn/pakistan/products/1771-223-666361-product-3.webp",
      "/static-cdn/pakistan/products/1771-223-666361-product-4.webp"
    ],
    "description": "Stay protected and look effortlessly chic with our Premium Silk Face Mask for Girls. Perfect for Pakistani weather and daily use, this mask blends safety with style, making it ideal for school, work, travel, or special events.\n\n- Made from premium silk for softness and breathability\n- Durable design for long-term use\n- Elastic adjustable ear loops for a secure fit\n- Stylish and versatile for any occasion\n- Ideal for hijabi girls and daily wear\n- New arrival with best price in Pakistan\n\nProduct Code: MZ1771200001LASE"
  },
  {
    "id": "666654",
    "href": "/shop/product/silky-silk-face-mask-scrunchie-set-pink-magenta-red/666654",
    "img": "/static-cdn/pakistan/thumbnails/products/1771-287-666654-product-1.webp",
    "title": "Silky Silk Face Mask & Scrunchie Set Pink Magenta Red",
    "price": 769,
    "rating": 5,
    "sold": 49,
    "topPick": true,
    "origin": "pakistan",
    "category": "Cosmetics",
    "brand": "leema store",
    "sku": "MZ1771200002LASE",
    "images": [
      "/static-cdn/pakistan/products/1771-287-666654-product-1.webp",
      "/static-cdn/pakistan/products/1771-287-666654-product-2.webp",
      "/static-cdn/pakistan/products/1771-287-666654-product-3.webp",
      "/static-cdn/pakistan/products/1771-287-666654-product-4.webp",
      "/static-cdn/pakistan/products/1771-287-666654-product-5.webp"
    ],
    "description": "Perfect for Pakistani women who love to match their hair accessories with their daily wear, this 2 in 1 set combines a silky face mask with a scrunchie in the same vibrant shade.\n\n- Stylish silk face mask and matching scrunchie in one set\n- Premium quality synthetic material for durability and comfort\n- Lightweight and breathable design perfect for Pakistani weather\n- Reusable and washable for long-term use\n- Comes in three vibrant shades: pink, magenta, and red\n- Ideal for gifting, office, travel, or daily wear\n\nProduct Code: MZ1771200002LASE"
  },
  {
    "id": "783480",
    "href": "/shop/product/zalvion-rolex-watch/783480",
    "img": "/static-cdn/pakistan/thumbnails/products/1609-132-MZ1609201015ASCN-783480001-product-1.webp",
    "title": "Zalvion Rolex watch",
    "price": 3069,
    "rating": 5,
    "sold": 142,
    "topPick": true,
    "origin": "pakistan",
    "category": "Men's Watches",
    "brand": "Zalvion",
    "sku": "MZ1609201015ASCN",
    "images": [
      "/static-cdn/pakistan/products/1609-132-MZ1609201015ASCN-783480001-product-1.webp",
      "/static-cdn/pakistan/products/1609-132-MZ1609201015ASCN-783480001-product-2.webp",
      "/static-cdn/pakistan/products/1609-132-MZ1609201015ASCN-783480001-product-3.webp",
      "/static-cdn/pakistan/products/1609-132-MZ1609201015ASCN-783480001-product-5.webp",
      "/static-cdn/pakistan/products/1609-132-MZ1609201015ASCN-783480001-product-6.webp"
    ],
    "description": "Material: Stainless Steel\nNumber Of Pieces: 1 Pc\nColor: Silver\nPackage Includes: 1 x Chain Watch\n\nNote: There might be slight color differences as a result of varying lighting and monitor effects.\n\nProduct Code: MZ1609201015ASCN"
  },
  {
    "id": "717990",
    "href": "/shop/product/mens-rolex-submariner-gold-black-water-resistant-watch/717990",
    "img": "/static-cdn/pakistan/thumbnails/products/1156-132-717990-product-1.webp",
    "title": "Men's Rolex Submariner Gold Black Water Resistant Watch",
    "price": 2582,
    "rating": 4.9,
    "sold": 89,
    "topPick": true,
    "origin": "pakistan",
    "category": "Men's Watches",
    "brand": "Rolex Submariner",
    "sku": "MZ1156200021GLBK"
  },
  {
    "id": "682891",
    "href": "/shop/product/men-rolex-datejust-watch-gold-steel-black-dial/682891",
    "img": "/static-cdn/pakistan/thumbnails/products/146-132-682891-product-1.webp",
    "title": "Men Rolex Datejust Watch Gold Steel Black Dial",
    "price": 4570,
    "rating": 5,
    "sold": 64,
    "topPick": true,
    "origin": "pakistan",
    "category": "Men's Watches",
    "brand": "Rolex Datejust",
    "sku": "MZ1462000031GLBK"
  },
  {
    "id": "688911",
    "href": "/shop/product/mens-stainless-steel-watch-rose-gold-dial-24mm/688911",
    "img": "/static-cdn/pakistan/thumbnails/products/1936-132-688911-product-1.webp",
    "title": "Men's Stainless Steel Watch Rose Gold Dial 24mm",
    "price": 1589,
    "rating": 4.8,
    "sold": 45,
    "topPick": false,
    "origin": "pakistan",
    "category": "Men's Watches"
  },
  {
    "id": "784564",
    "href": "/shop/product/mens-comfortable-daily-wear-watch/784564",
    "img": "/static-cdn/pakistan/thumbnails/products/3439-132-MZ3439200008FLTR-784564001-product-1.webp",
    "title": "Men's Comfortable Daily Wear Watch",
    "price": 4069,
    "rating": 5,
    "sold": 110,
    "topPick": false,
    "origin": "pakistan",
    "category": "Men's Watches"
  },
  {
    "id": "785621",
    "href": "/shop/product/mens-premium-metal-chain-watch/785621",
    "img": "/static-cdn/pakistan/thumbnails/products/2429-132-MZ2429200072MEBR-785621001-product-1.webp",
    "title": "Men's Premium Metal Chain Watch",
    "price": 800,
    "rating": 4.7,
    "sold": 230,
    "topPick": false,
    "origin": "pakistan",
    "category": "Men's Watches"
  },
  {
    "id": "684956",
    "href": "/shop/product/mens-luxury-watch-gold-silver-chain-strap-12-hour-dial/684956",
    "img": "/static-cdn/pakistan/thumbnails/products/1855-132-684956-product-1.webp",
    "title": "Men's Luxury Watch Gold Silver Chain Strap 12-Hour Dial",
    "price": 1349,
    "rating": 4.9,
    "sold": 78,
    "topPick": false,
    "origin": "pakistan",
    "category": "Men's Watches"
  },
  {
    "id": "783356",
    "href": "/shop/product/mens-imported-quality-watch/783356",
    "img": "/static-cdn/pakistan/thumbnails/products/3642-132-MZ3642200003LSGRSO-783356001-product-1.webp",
    "title": "Men's Imported Quality Watch",
    "price": 4069,
    "rating": 5,
    "sold": 52,
    "topPick": false,
    "origin": "pakistan",
    "category": "Men's Watches"
  },
  {
    "id": "783137",
    "href": "/shop/product/mens-imported-quality-watch/783137",
    "img": "/static-cdn/pakistan/thumbnails/products/3007-132-MZ3007200007WHBR-783137001-product-1.webp",
    "title": "Men's Imported Quality Watch",
    "price": 5069,
    "rating": 5,
    "sold": 38,
    "topPick": false,
    "origin": "pakistan",
    "category": "Men's Watches"
  },
  {
    "id": "785610",
    "href": "/shop/product/mens-lightweight-comfortable-daily-watch/785610",
    "img": "/static-cdn/pakistan/thumbnails/products/2429-132-MZ2429200071MEBR-785610001-product-1.webp",
    "title": "Men's Lightweight Comfortable Daily Watch",
    "price": 1950,
    "rating": 4.8,
    "sold": 125,
    "topPick": false,
    "origin": "pakistan",
    "category": "Men's Watches"
  },
  {
    "id": "757786",
    "href": "/shop/product/mens-comfortable-daily-wear-watch/757786",
    "img": "/static-cdn/pakistan/thumbnails/products/3080-132-757786-product-1.webp",
    "title": "Men's Comfortable Daily Wear Watch",
    "price": 2369,
    "rating": 5,
    "sold": 94,
    "topPick": false,
    "origin": "pakistan",
    "category": "Men's Watches"
  },
  {
    "id": "748658",
    "href": "/shop/product/mens-imported-quality-watch/748658",
    "img": "/static-cdn/pakistan/thumbnails/products/2444-132-748658-product-1.webp",
    "title": "Men's Imported Quality Watch",
    "price": 6289,
    "rating": 4.9,
    "sold": 33,
    "topPick": false,
    "origin": "pakistan",
    "category": "Men's Watches"
  },
  {
    "id": "697800",
    "href": "/shop/product/adjustable-silver-ring-for-women-modern-design-elegant-daily-wear/697800",
    "img": "/static-cdn/pakistan/thumbnails/products/1905-44-697800-product-1.webp",
    "title": "Adjustable Silver Ring for Women Modern Design Elegant Daily Wear",
    "price": 741,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Jewellery"
  },
  {
    "id": "718906",
    "href": "/shop/product/adjustable-wave-charm-ring-925-sterling-silver-women/718906",
    "img": "/static-cdn/pakistan/thumbnails/products/1905-44-718906-product-1.webp",
    "title": "Adjustable Wave Charm Ring 925 Sterling Silver Women",
    "price": 741,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Jewellery"
  },
  {
    "id": "758297",
    "href": "/shop/product/portable-rechargeable-fan-1-pc-easy-to-use-and-efficient-cooling-solution/758297",
    "img": "/static-cdn/pakistan/thumbnails/products/1905-121-758297-product-1.webp",
    "title": "Portable Rechargeable Fan - 1 Pc, Easy to Use and Efficient Cooling Solution",
    "price": 9999,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Electronics"
  },
  {
    "id": "100000006",
    "href": "/shop/product/dark-blue-s05-central-storage-box-for-cars/100000006",
    "img": "/static-cdn/thumbnails/863379217178_Image.webp",
    "title": "Dark Blue S05 Central Storage Box for Cars",
    "price": 3348,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Auto & Bike Accessories"
  },
  {
    "id": "100000011",
    "href": "/shop/product/luxury-cotton-embroidered-pillow-cover-elegant-button-closure/100000011",
    "img": "/static-cdn/appContentImages/770035602550/MainImageimage_5.webp",
    "title": "Luxury Cotton Embroidered Pillow Cover – Elegant Button Closure",
    "price": 1314,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Bedding"
  },
  {
    "id": "100000018",
    "href": "/shop/product/foreign-trade-waterproof-bed-hat-cross-border-padded-urine-proof-non-slip-all-inclusive-simmons-mattress-protection-set-bedspread-single-wholesale/100000018",
    "img": "/static-cdn/thumbnails/919183813945_Image.webp",
    "title": "Foreign trade waterproof bed hat cross-border padded urine proof non-slip all-inclusive Simmons mattress protection set bedspread single wholesale",
    "price": 3256,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Cosmetics"
  },
  {
    "id": "100000066",
    "href": "/shop/product/mens-anti-violet-sunglasses-with-zoom-progressive-focus/100000066",
    "img": "/static-cdn/thumbnails/680313640958_Image.webp",
    "title": "Men's Anti-Violet Sunglasses with Zoom & Progressive Focus",
    "price": 2180,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Jewellery"
  },
  {
    "id": "100000073",
    "href": "/shop/product/black-retro-crossbody-bag-for-women-2024/100000073",
    "img": "/static-cdn/thumbnails/858609208037_Image.webp",
    "title": "Black Retro Crossbody Bag for Women 2024",
    "price": 2612,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Handbags"
  },
  {
    "id": "100000093",
    "href": "/shop/product/women-pink-graphic-t-shirt-2025-summer-loose-fit/100000093",
    "img": "/static-cdn/thumbnails/590790237633_Image.webp",
    "title": "Women Pink Graphic T-Shirt 2025 Summer Loose Fit",
    "price": 1423,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Stitched"
  },
  {
    "id": "100000118",
    "href": "/shop/product/cross-border-hot-selling-high-quality-yoga-resistance-bands-for-sports-and-fitness-resistance-bands-for-yoga-and-dance-digital-resistance-bands/100000118",
    "img": "/static-cdn/thumbnails/1000682022755_Image.webp",
    "title": "Cross-Border Hot-Selling High-Quality Yoga Resistance Bands for Sports and Fitness, Resistance Bands for Yoga and Dance, Digital Resistance Bands",
    "price": 1109,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Fitness"
  },
  {
    "id": "732252682536",
    "href": "/china/new-winter-unisex-solid-color-jacquard-flannel-warm-suit/732252682536",
    "img": "/static-cdn/thumbnails/732252682536_Image.webp",
    "title": "2025 New Winter Unisex Solid Color Jacquard Flannel Warm Suit Thickened Thermal Couple Loungewear",
    "price": 2532,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Unstitched"
  },
  {
    "id": "524761489776",
    "href": "/china/womens-adjustable-mesh-waist-cincher-25-cm-6-row-hooks/524761489776",
    "img": "/static-cdn/thumbnails/524761489776_Image_en.webp",
    "title": "Women's Adjustable Mesh Waist Cincher, 25 cm, 6-Row Hooks",
    "price": 1081,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Stitched"
  },
  {
    "id": "954426705680",
    "href": "/china/baby-flannel-set-kidsrens-winter-warm-pajamas-for-boys/954426705680",
    "img": "/static-cdn/thumbnails/appContentImages/954426705680/MainImageimage_1.webp",
    "title": "Baby Flannel Set, Kidsren's Winter Warm Pajamas for Boys and Girls, Thickeneded Home Clothes Two-Piece Set",
    "price": 2368,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Stitched"
  },
  {
    "id": "974449768177",
    "href": "/china/stainless-steel-card-holder-8-slots-4-colours/974449768177",
    "img": "/static-cdn/thumbnails/974449768177_Image.webp",
    "title": "Stainless Steel Card Holder – 8 Slots, 4 Colours",
    "price": 906,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Handbags"
  },
  {
    "id": "709452596277",
    "href": "/china/rechargeable-electric-hair-clipper-for-shaving/709452596277",
    "img": "/static-cdn/thumbnails/709452596277_Image.webp",
    "title": "Rechargeable Electric Hair Clipper for Shaving",
    "price": 1653,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Electronics"
  },
  {
    "id": "762982958664",
    "href": "/china/retro-style-han-dynasty-shoes-old-beijing-cloth-shoes/762982958664",
    "img": "/static-cdn/thumbnails/762982958664_Image.webp",
    "title": "Retro Style Han Dynasty Shoes, Old Beijing Cloth Shoes for Women, Shallow Mouth, Comfortable and Breathable Ethnic Style Women's Shoes, Flat Heel, Soft Sole Embroidered Shoes",
    "price": 2406,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Shoes"
  },
  {
    "id": "893206476604",
    "href": "/china/popular-hy300-portable-smart-projector-720p-h713-android-11/893206476604",
    "img": "/static-cdn/thumbnails/appContentImages/893206476604/MainImageimage_1.webp",
    "title": "Popular Hy300 Portable Smart Projector 720P H713 Android 11 Lcd Projector Supports High-Definition for Dormitories",
    "price": 5288,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Electronics"
  },
  {
    "id": "649661",
    "href": "/shop/product/premium-wool-shawl-white-gold-border-3-yards/649661",
    "img": "/static-cdn/pakistan/thumbnails/products/1492-29-649661-product-1.webp",
    "title": "Premium Wool Shawl White Gold Border 3 Yards",
    "price": 1599,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "680781",
    "href": "/shop/product/men-s-unstitched-wool-plain-suit/680781",
    "img": "/static-cdn/pakistan/thumbnails/products/1492-20-680781-product-1.webp",
    "title": "Men’s Unstitched Wool Plain Suit",
    "price": 1769,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "758809",
    "href": "/shop/product/gender-watch/758809",
    "img": "/static-cdn/pakistan/thumbnails/products/1609-133-758649-product-3.webp",
    "title": "<Gender> Watch",
    "price": 2589,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Jewellery"
  },
  {
    "id": "761997",
    "href": "/shop/product/luxury-iced-out-diamond-watches/761997",
    "img": "/static-cdn/pakistan/thumbnails/products/1609-132-MZ1609201012ASCN-761997001-product-1.webp",
    "title": "Luxury Iced Out Diamond Watches",
    "price": 3589,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Jewellery"
  },
  {
    "id": "783352",
    "href": "/shop/product/mobile-phone-holder-10-grey/783352",
    "img": "/static-cdn/pakistan/thumbnails/products/2429-97-MZ2429200019MEBR-783352001-product-1.webp",
    "title": "Mobile Phone Holder 10 Grey",
    "price": 1670,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Electronics"
  },
  {
    "id": "783482",
    "href": "/shop/product/zalvion-crystal-time-watch/783482",
    "img": "/static-cdn/pakistan/thumbnails/products/1609-132-MZ1609201016ASCN-783482001-product-1.webp",
    "title": "Zalvion Crystal time watch",
    "price": 3069,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Jewellery"
  },
  {
    "id": "783530",
    "href": "/shop/product/crystal-time-couple-watch-black-golden/783530",
    "img": "/static-cdn/pakistan/thumbnails/products/1609-284-MZ1609201021ASCN-783530001-product-1.webp",
    "title": "Crystal time couple watch ( Black &golden )",
    "price": 3569,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Jewellery"
  },
  {
    "id": "783531",
    "href": "/shop/product/zalvion-bracelet-watch/783531",
    "img": "/static-cdn/pakistan/thumbnails/products/1609-133-MZ1609201022ASCN-783531001-product-1.webp",
    "title": "Zalvion Bracelet watch",
    "price": 669,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Stitched"
  },
  {
    "id": "783540",
    "href": "/shop/product/comely-two-tone-watch/783540",
    "img": "/static-cdn/pakistan/thumbnails/products/1609-284-MZ1609201029ASCN-783540001-product-1.webp",
    "title": "Comely two tone watch",
    "price": 3569,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Jewellery"
  },
  {
    "id": "783548",
    "href": "/shop/product/golden-rounded-with-blue-felted-glass-gold-dial/783548",
    "img": "/static-cdn/pakistan/thumbnails/products/1609-133-MZ1609201036ASCN-783548001-product-1.webp",
    "title": "Golden rounded with blue felted glass ( gold Dial )",
    "price": 1569,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "733729",
    "href": "/shop/product/wasl-u6a-embroidered-lawn-suit-3-pcs-set-for-women/733729",
    "img": "/static-cdn/pakistan/thumbnails/products/2587-10-733729-product-1.webp",
    "title": "Wasl - U6A Embroidered Lawn Suit - 3 Pcs Set for Women",
    "price": 12019,
    "rating": 5,
    "sold": null,
    "topPick": true,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "733732",
    "href": "/shop/product/rukh-u2b-lawn-embroidered-womens-stitched-suit-4-pcs-set/733732",
    "img": "/static-cdn/pakistan/thumbnails/products/2587-10-733732-product-1.webp",
    "title": "Rukh - U2B Lawn Embroidered Women's Stitched Suit - 4 Pcs Set",
    "price": 14019,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "733735",
    "href": "/shop/product/zarar-u1b-womens-stitched-embroidered-lawn-suit-4-pcs/733735",
    "img": "/static-cdn/pakistan/thumbnails/products/2587-10-733735-product-1.webp",
    "title": "Zarar - U1B Women's Stitched Embroidered Lawn Suit - 4 Pcs",
    "price": 13019,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "754842",
    "href": "/shop/product/3-pcs-womens-stitched-linen-embroidered-suit/754842",
    "img": "/static-cdn/pakistan/thumbnails/products/599-10-754632-product-1.webp",
    "title": "3 Pcs Women's Stitched Linen Embroidered Suit",
    "price": 4470,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "757480",
    "href": "/shop/product/stunning-embroidered-raw-silk-suit-set-3-pcs/757480",
    "img": "/static-cdn/pakistan/thumbnails/products/230-10-757480-product-1.webp",
    "title": "Stunning Embroidered Raw Silk Suit Set - 3 Pcs",
    "price": 3910,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "757702",
    "href": "/shop/product/elegant-maroon-3-pcs-womens-stitched-linen-suit-with-embroidered-detail/757702",
    "img": "/static-cdn/pakistan/thumbnails/products/230-10-757702-product-1.webp",
    "title": "Elegant Maroon 3 Pcs Women's Stitched Linen Suit with Embroidered Detail",
    "price": 4145,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "758365",
    "href": "/shop/product/stunning-embroidered-cotton-suit-set-3-pcs-in-maroon/758365",
    "img": "/static-cdn/pakistan/thumbnails/products/230-10-758365-product-1.webp",
    "title": "Stunning Embroidered Cotton Suit Set - 3 Pcs in Maroon",
    "price": 4895,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "758374",
    "href": "/shop/product/stylish-black-cotton-embroidered-shirt-and-trouser-set-2-pcs/758374",
    "img": "/static-cdn/pakistan/thumbnails/products/230-11-758374-product-1.webp",
    "title": "Stylish Black Cotton Embroidered Shirt And Trouser Set - 2 Pcs",
    "price": 3660,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Stitched"
  },
  {
    "id": "555838",
    "href": "/shop/product/4-in-1-makeup-kit-for-pakistani-brides-daily-wear/555838",
    "img": "/static-cdn/pakistan/thumbnails/products/1304-287-555838-product-1.jpeg",
    "title": "4-in-1 Makeup Kit for Pakistani Brides Daily Wear",
    "price": 2000,
    "rating": 5,
    "sold": null,
    "topPick": true,
    "origin": "pakistan",
    "category": "Cosmetics"
  },
  {
    "id": "555835",
    "href": "/shop/product/4-in-1-makeup-set-for-pakistani-weather/555835",
    "img": "/static-cdn/pakistan/thumbnails/products/1408-287-555835-product-1.jpeg",
    "title": "4-in-1 Makeup Set for Pakistani Weather",
    "price": 1890,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Cosmetics"
  },
  {
    "id": "555836",
    "href": "/shop/product/kashes-4-in-1-makeup-set-for-pakistani-skin/555836",
    "img": "/static-cdn/pakistan/thumbnails/products/1347-287-555836-product-1.jpeg",
    "title": "Kashe's 4-in-1 Makeup Set for Pakistani Skin",
    "price": 2000,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Cosmetics"
  },
  {
    "id": "751509",
    "href": "/shop/product/19-in-1-makeup-deal/751509",
    "img": "/static-cdn/pakistan/thumbnails/products/1016-287-751509-product-1.webp",
    "title": "19 in 1 Makeup Deal",
    "price": 2369,
    "rating": 4.6,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Cosmetics"
  },
  {
    "id": "445524",
    "href": "/shop/product/14-in-1-makeup-set-for-pakistani-skin-weather/445524",
    "img": "/static-cdn/pakistan/thumbnails/products/1281-287-445524-product-1.jpeg",
    "title": "14-in-1 Makeup Set for Pakistani Skin & Weather",
    "price": 1950,
    "rating": 4.1,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Cosmetics"
  },
  {
    "id": "752339",
    "href": "/shop/product/5-in-1-skincare-bundle/752339",
    "img": "/static-cdn/pakistan/thumbnails/products/1598-287-752339-product-1.webp",
    "title": "5 in 1 Skincare Bundle",
    "price": 1969,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Auto & Bike Accessories"
  },
  {
    "id": "445525",
    "href": "/shop/product/14-in-1-makeup-set-for-flawless-look-in-pakistan/445525",
    "img": "/static-cdn/pakistan/thumbnails/products/1281-287-445525-product-1.jpeg",
    "title": "14 in 1 Makeup Set for Flawless Look in Pakistan",
    "price": 1580,
    "rating": 4.4,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Cosmetics"
  },
  {
    "id": "447873",
    "href": "/shop/product/10-in-1-makeup-set-for-pakistani-skin-weather/447873",
    "img": "/static-cdn/pakistan/thumbnails/products/1281-287-447873-product-1.jpeg",
    "title": "10 in 1 Makeup Set for Pakistani Skin & Weather",
    "price": 1320,
    "rating": 3.9,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Cosmetics"
  },
  {
    "id": "773364",
    "href": "/shop/product/4-pcs-net-comfortable-lingerie-set-transparent-nighty/773364",
    "img": "/static-cdn/pakistan/thumbnails/products/2238-67-MZ2238200360MMTS-773364001-product-1.webp",
    "title": "4 Pcs Net Comfortable Lingerie Set / Transparent Nighty",
    "price": 1870,
    "rating": 5,
    "sold": null,
    "topPick": true,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "733650",
    "href": "/shop/product/baby-head-support-pillow/733650",
    "img": "/static-cdn/pakistan/thumbnails/products/2275-259-733650-product-1.webp",
    "title": "Baby Head Support Pillow",
    "price": 660,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Kids Clothing"
  },
  {
    "id": "652138",
    "href": "/shop/product/resistance-band-set-for-home-workout-pakistan/652138",
    "img": "/static-cdn/pakistan/thumbnails/products/594-395-652138-product-1.webp",
    "title": "Resistance Band Set for Home Workout Pakistan",
    "price": 1369,
    "rating": 4.6,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Fitness"
  },
  {
    "id": "668828",
    "href": "/shop/product/black-striped-3-piece-kurta-set-for-women/668828",
    "img": "/static-cdn/pakistan/thumbnails/products/1176-2-668828-product-1.webp",
    "title": "Black Striped 3-Piece Kurta Set for Women",
    "price": 1520,
    "rating": 4.4,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "725259",
    "href": "/shop/product/men-printed-micro-interlock-track-suit-white/725259",
    "img": "/static-cdn/pakistan/thumbnails/products/1069-167-725259-product-1.webp",
    "title": "Men Printed Micro Interlock Track Suit White",
    "price": 933,
    "rating": 4.5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "489124",
    "href": "/shop/product/boy-fleece-printed-tracksuit-blue-1-12-years/489124",
    "img": "/static-cdn/pakistan/thumbnails/products/1425-207-489124-product-1.jpg",
    "title": "Boy Fleece Printed Tracksuit Blue 1-12 Years",
    "price": 1270,
    "rating": 5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "478478",
    "href": "/shop/product/men-wool-shawl-white-decorative-border-winter-warm/478478",
    "img": "/static-cdn/pakistan/thumbnails/products/245-29-478478-product-1.jpg",
    "title": "Men Wool Shawl White Decorative Border Winter Warm",
    "price": 1270,
    "rating": 4.5,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "464059",
    "href": "/shop/product/3d-islamic-wooden-wall-clock-black-modern-design/464059",
    "img": "/static-cdn/pakistan/thumbnails/products/1261-119-464059-product-1.jpg",
    "title": "3D Islamic Wooden Wall Clock Black Modern Design",
    "price": 769,
    "rating": 4.6,
    "sold": null,
    "topPick": false,
    "origin": "pakistan",
    "category": "Women's Unstitched"
  },
  {
    "id": "1085509580030",
    "href": "/china/european-and-american-style-featuring-diamond-studded/1085509580030",
    "img": "/static-cdn/thumbnails/appContentImages/1085509580030/MainImageimage_1.webp",
    "title": "European and American style, featuring diamond-studded teardrop and geometric earrings and a necklace set, with a retro, courtly aesthetic, making it a fashionable and versatile accessory for women",
    "price": 1089,
    "rating": 4.9,
    "sold": 327,
    "topPick": true,
    "origin": "china",
    "category": "Jewellery"
  },
  {
    "id": "1081350782748",
    "href": "/china/green-black-and-blue-rolex-submariner-solid-steel-band/1081350782748",
    "img": "/static-cdn/thumbnails/appContentImages/1081350782748/MainImageimage_1.webp",
    "title": "Green, black, and blue foreign trade Rolex Submariner solid steel band luminous waterproof quartz watch with Japanese imported movement",
    "price": 1833,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Jewellery"
  },
  {
    "id": "680436448849",
    "href": "/china/usb-charging-cigarette-box-20-pcs-integrated-lighter/680436448849",
    "img": "/static-cdn/thumbnails/680436448849_Image.webp",
    "title": "USB Charging Cigarette Box 20 Pcs Integrated Lighter",
    "price": 1363,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Electronics"
  },
  {
    "id": "680958932083",
    "href": "/china/black-waterproof-anti-scratch-stretch-chair-cover/680958932083",
    "img": "/static-cdn/thumbnails/680958932083_Image.webp",
    "title": "Black Waterproof Anti-Scratch Stretch Chair Cover",
    "price": 3995,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Cosmetics"
  },
  {
    "id": "851251013939",
    "href": "/china/mens-perfume-with-long-lasting-fragrance-fresh-woody-cologne/851251013939",
    "img": "/static-cdn/thumbnails/851251013939_Image.webp",
    "title": "Men's Perfume with Long-Lasting Fragrance, Fresh Woody Cologne Scent, Cross-Border Wholesale",
    "price": 2650,
    "rating": 4.9,
    "sold": 397,
    "topPick": false,
    "origin": "china",
    "category": "Perfumes"
  },
  {
    "id": "786027391068",
    "href": "/china/men-v-neck-corduroy-t-shirt-black-slim-fit/786027391068",
    "img": "/static-cdn/thumbnails/786027391068_Image.webp",
    "title": "Men V-neck Corduroy T-Shirt Black Slim Fit Summer",
    "price": 2967,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Stitched"
  },
  {
    "id": "585571627242",
    "href": "/china/women-slim-fit-blue-cotton-t-shirt-mid-sleeve-semi-high/585571627242",
    "img": "/static-cdn/thumbnails/585571627242_Image.webp",
    "title": "Women Slim Fit Blue Cotton T-Shirt Mid Sleeve Semi High Collar",
    "price": 2347,
    "rating": 4.9,
    "sold": 226,
    "topPick": false,
    "origin": "china",
    "category": "Women's Stitched"
  },
  {
    "id": "635318819951",
    "href": "/china/women-pink-cat-print-sweatshirt-round-neck/635318819951",
    "img": "/static-cdn/thumbnails/635318819951_Image.webp",
    "title": "Women Pink Cat Print Sweatshirt Round Neck",
    "price": 3290,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Stitched"
  },
  {
    "id": "808892080856",
    "href": "/china/digital-display-car-charger-4usb-66w-fast-charging/808892080856",
    "img": "/static-cdn/thumbnails/808892080856_Image.webp",
    "title": "Digital Display Car Charger 4USB 66W Fast Charging",
    "price": 1001,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Electronics"
  },
  {
    "id": "892921217281",
    "href": "/china/womens-duck-tongue-bow-hat-spring-summer-fashion/892921217281",
    "img": "/static-cdn/thumbnails/892921217281_Image.webp",
    "title": "Women's Duck Tongue Bow Hat Spring Summer Fashion",
    "price": 2143,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Jewellery"
  },
  {
    "id": "797606871176",
    "href": "/china/electric-eyebrow-trimmer-usb-rechargeable-pink-black/797606871176",
    "img": "/static-cdn/thumbnails/797606871176_Image.webp",
    "title": "Electric Eyebrow Trimmer USB Rechargeable Pink Black",
    "price": 1217,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Electronics"
  },
  {
    "id": "645553259207",
    "href": "/china/korean-women-fruit-print-loose-t-shirt-casual-wear/645553259207",
    "img": "/static-cdn/thumbnails/645553259207_Image.webp",
    "title": "Korean Women Fruit Print Loose T-Shirt Casual Wear",
    "price": 1966,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Stitched"
  },
  {
    "id": "668295988695",
    "href": "/china/korean-style-floral-chiffon-dress-long-sleeve-waist-display/668295988695",
    "img": "/static-cdn/thumbnails/668295988695_Image.webp",
    "title": "Korean Style Floral Chiffon Dress Long Sleeve Waist Display",
    "price": 2229,
    "rating": 4.9,
    "sold": 307,
    "topPick": false,
    "origin": "china",
    "category": "Women's Stitched"
  },
  {
    "id": "930428745394",
    "href": "/china/new-korean-style-letter-embroidered-baseball-cap-for-men/930428745394",
    "img": "/static-cdn/thumbnails/930428745394_Image.webp",
    "title": "New Korean Style Letter Embroidered Baseball Cap for Men Women",
    "price": 2093,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Electronics"
  },
  {
    "id": "681658244235",
    "href": "/china/apple-iphone16-promax-leather-wallet-case-brown-black-red/681658244235",
    "img": "/static-cdn/thumbnails/681658244235_Image.webp",
    "title": "Apple iPhone16 Promax Leather Wallet Case Brown Black Red Pink",
    "price": 3386,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Handbags"
  },
  {
    "id": "727714778876",
    "href": "/china/mens-canvas-military-tactical-belt-gold-snap-buckle/727714778876",
    "img": "/static-cdn/thumbnails/727714778876_Image.webp",
    "title": "Men's Canvas Military Tactical Belt Gold Snap Buckle",
    "price": 2519,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Electronics"
  },
  {
    "id": "892499843723",
    "href": "/china/boys-short-sleeve-cartoon-shorts-set/892499843723",
    "img": "/static-cdn/thumbnails/892499843723_Image.webp",
    "title": "Boys Short Sleeve Cartoon Shorts Set Summer",
    "price": 2102,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Kids Clothing"
  },
  {
    "id": "827938121997",
    "href": "/china/pink-butterfly-handheld-tote-bag-for-women/827938121997",
    "img": "/static-cdn/thumbnails/827938121997_Image.webp",
    "title": "Pink Butterfly Handheld Tote Bag for Women",
    "price": 2383,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Handbags"
  },
  {
    "id": "713970115271",
    "href": "/china/womens-green-slimming-high-waist-pants/713970115271",
    "img": "/static-cdn/thumbnails/713970115271_Image.webp",
    "title": "Women's Green Slimming High Waist Pants",
    "price": 2133,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Electronics"
  },
  {
    "id": "653059375011",
    "href": "/china/women-grey-v-neck-long-sleeve-t-shirt-slimming/653059375011",
    "img": "/static-cdn/thumbnails/653059375011_Image.webp",
    "title": "Women Grey V Neck Long Sleeve T-Shirt Slimming",
    "price": 3229,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Stitched"
  },
  {
    "id": "900094774506",
    "href": "/china/pink-miss-my-dog-baseball-cap-for-women/900094774506",
    "img": "/static-cdn/thumbnails/900094774506_Image.webp",
    "title": "Pink Miss My Dog Baseball Cap for Women",
    "price": 2586,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Electronics"
  },
  {
    "id": "893988773290",
    "href": "/china/rechargeable-electric-hair-clipper-with-4-accessories/893988773290",
    "img": "/static-cdn/thumbnails/893988773290_Image.webp",
    "title": "Rechargeable Electric Hair Clipper with 4 Accessories",
    "price": 2615,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Electronics"
  },
  {
    "id": "533095435165",
    "href": "/china/water-boquanya-dark-chrysanthemum-moisturizing-cream-291ml/533095435165",
    "img": "/static-cdn/thumbnails/533095435165_Image.webp",
    "title": "Water Boquanya Dark Chrysanthemum Moisturizing Cream 291ml",
    "price": 965,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Cosmetics"
  },
  {
    "id": "45704768675",
    "href": "/china/new-summer-sequin-slippers-wedge-flip-flops-women-home/45704768675",
    "img": "/static-cdn/thumbnails/45704768675_Image.webp",
    "title": "New Summer Sequin Slippers Wedge Flip Flops Women Home Slippers Wholesale Sandals Slippers Beach Slippers",
    "price": 1273,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Shoes"
  },
  {
    "id": "708211998189",
    "href": "/china/new-f1-mercedes-team-short-sleeve-quick-drying-lapel-polo/708211998189",
    "img": "/static-cdn/thumbnails/708211998189_Image.webp",
    "title": "New F1 Mercedes team short sleeve quick-drying lapel polo shirt men's summer sports racing team uniform",
    "price": 3446,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Stitched"
  },
  {
    "id": "1039620499463",
    "href": "/china/portable-small-silent-usb-fan-rechargeable-waist-hanging/1039620499463",
    "img": "/static-cdn/thumbnails/appContentImages/1039620499463/MainImageimage_1.webp",
    "title": "Portable Small Silent USB Fan, Rechargeable, Waist-Hanging, Neck-Hanging, Strong Wind, Student Dormitory Desktop Fan",
    "price": 1541,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Electronics"
  },
  {
    "id": "674839358703",
    "href": "/china/vintage-cowhide-phone-bag-for-men-brown-crossbody/674839358703",
    "img": "/static-cdn/thumbnails/674839358703_Image.webp",
    "title": "Vintage Cowhide Phone Bag for Men Brown Crossbody",
    "price": 1325,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Women's Handbags"
  },
  {
    "id": "924248528982",
    "href": "/china/japanese-high-end-cute-hairpins-multi-color-radiant-wave-dot/924248528982",
    "img": "/static-cdn/thumbnails/924248528982_Image.webp",
    "title": "Japanese High-end Cute Hairpins Multi-Color Radiant Wave Dot Back of Head Design",
    "price": 835,
    "rating": 4.9,
    "sold": null,
    "topPick": false,
    "origin": "china",
    "category": "Cosmetics"
  }
];

export const POPULAR_SEARCHES = [
  { label: "Lawn suits", labelUr: "لان سوٹ", href: "/shop/home-page/Women's%20Unstitched" },
  { label: "Wireless earbuds", labelUr: "وائرلیس ائیربڈز", href: "/shop/home-page/Electronics" },
  { label: "Men's watches", labelUr: "مردانہ گھڑیاں", href: "/shop/home-page/Jewellery" },
  { label: "Kitchen gadgets", labelUr: "کچن گیجٹس", href: "/shop/home-page/Kitchenware" },
  { label: "Skincare", labelUr: "اسکن کیئر", href: "/shop/home-page/Cosmetics" },
  { label: "Kids toys", labelUr: "بچوں کے کھلونے", href: "/shop/home-page/Kids%20Clothing" },
  { label: "Bedsheets", labelUr: "بیڈ شیٹس", href: "/shop/home-page/Bedding" },
  { label: "Abaya", labelUr: "عبایا", href: "/shop/home-page/Women's%20Stitched" },
  { label: "Smart watches", labelUr: "اسمارٹ واچز", href: "/shop/home-page/Electronics" },
  { label: "Phone accessories", labelUr: "فون ایکسیسریز", href: "/shop/home-page/Electronics" },
  { label: "Perfumes", labelUr: "پرفیومز", href: "/shop/home-page/Perfumes" },
  { label: "Shoes", labelUr: "جوتے", href: "/shop/home-page/Shoes" }
];

export const FAQ_ITEMS = [
  {
    q: "Is Markaz safe to shop on?",
    a: "Yes — pay cash on delivery and inspect on arrival, and every order has a 7-day return window with buyer protection.",
    qUr: "کیا مرکز پر خریداری محفوظ ہے؟",
    aUr: "جی ہاں — کیش آن ڈیلیوری پر ادائیگی کریں اور پہنچنے پر چیک کریں، اور ہر آرڈر پر 7 دن میں واپسی اور خریدار کا تحفظ موجود ہے۔"
  },
  {
    q: "Does Markaz offer cash on delivery?",
    a: "Yes, across major cities including Karachi, Lahore, Islamabad, Faisalabad, Rawalpindi and Peshawar — for both local and China-sourced orders.",
    qUr: "کیا مرکز کیش آن ڈیلیوری دیتا ہے؟",
    aUr: "جی ہاں، کراچی، لاہور، اسلام آباد، فیصل آباد، راولپنڈی اور پشاور سمیت بڑے شہروں میں — مقامی اور چین دونوں سے آرڈرز پر۔"
  },
  {
    q: "How long does delivery take?",
    a: "Local orders arrive in about 3–5 days. China factory-direct orders take roughly 10–17 days, and Markaz handles freight and customs to your door.",
    qUr: "ڈیلیوری میں کتنا وقت لگتا ہے؟",
    aUr: "مقامی آرڈرز تقریباً 3–5 دن میں پہنچ جاتے ہیں۔ چین سے فیکٹری ڈائریکٹ آرڈرز میں تقریباً 10–17 دن لگتے ہیں، اور فریٹ و کسٹمز کی ذمہ داری مرکز آپ کے دروازے تک اٹھاتا ہے۔"
  },
  {
    q: "Is there a minimum order?",
    a: "No — you can buy a single product. There's no minimum and no upfront cost.",
    qUr: "کیا کوئی کم از کم آرڈر ہے؟",
    aUr: "نہیں — آپ صرف ایک پروڈکٹ بھی خرید سکتے ہیں۔ کوئی کم از کم حد نہیں اور نہ کوئی پیشگی لاگت۔"
  },
  {
    q: "Can I earn by reselling or dropshipping on Markaz?",
    a: "Yes. Share products, set your own margin and earn from home with no investment — through the Markaz reselling app or the dropshipping portal.",
    qUr: "کیا میں مرکز پر ری سیلنگ یا ڈراپ شپنگ سے کما سکتا ہوں؟",
    aUr: "جی ہاں۔ پروڈکٹس شیئر کریں، اپنا منافع خود طے کریں اور بغیر سرمایہ کاری کے گھر بیٹھے کمائیں — مرکز ری سیلنگ ایپ یا ڈراپ شپنگ پورٹل کے ذریعے۔"
  },
  {
    q: "Can I shop products directly from China?",
    a: "Yes — browse Markaz China for factory-direct prices with cash on delivery; Markaz manages shipping and customs to your door.",
    qUr: "کیا میں چین سے براہِ راست پروڈکٹس خرید سکتا ہوں؟",
    aUr: "جی ہاں — فیکٹری ڈائریکٹ قیمتوں کے لیے مرکز چین دیکھیں، کیش آن ڈیلیوری کے ساتھ؛ شپنگ اور کسٹمز کی ذمہ داری مرکز آپ کے دروازے تک اٹھاتا ہے۔"
  }
];

export const HERO_PARTICLES = [
  { top: "12%", left: "54%", size: 6, dur: "10.0s", delay: "0s", op: "0.95", glow: "18px", spread: "4px", dx: "50px", dy: "0px", blink: "4.80s", blinkDelay: "0.00s", floor: "0.08", color: "rgba(224,255,158,0.97)" },
  { top: "26%", left: "50%", size: 6, dur: "11.5s", delay: "2.5s", op: "0.95", glow: "16px", spread: "4px", dx: "-47px", dy: "43px", blink: "5.50s", blinkDelay: "-1.30s", floor: "0.13", color: "rgba(180,255,100,1)" },
  { top: "47%", left: "58%", size: 7, dur: "13.0s", delay: "5s", op: "1", glow: "20px", spread: "5px", dx: "7px", dy: "-78px", blink: "6.20s", blinkDelay: "-2.60s", floor: "0.18", color: "rgba(255,221,120,1)" },
  { top: "62%", left: "51%", size: 5, dur: "14.5s", delay: "1.5s", op: "0.85", glow: "14px", spread: "3px", dx: "56px", dy: "73px", blink: "6.90s", blinkDelay: "-3.90s", floor: "0.08", color: "rgba(224,255,158,0.97)" },
  { top: "76%", left: "56%", size: 7, dur: "16.0s", delay: "6s", op: "0.95", glow: "20px", spread: "5px", dx: "-49px", dy: "-9px", blink: "7.60s", blinkDelay: "-5.20s", floor: "0.13", color: "rgba(206,255,128,1)" },
  { top: "16%", left: "4%", size: 5, dur: "10.0s", delay: "3s", op: "0.95", glow: "16px", spread: "4px", dx: "54px", dy: "-34px", blink: "4.80s", blinkDelay: "0.00s", floor: "0.18", color: "rgba(224,255,158,0.97)" },
  { top: "40%", left: "3%", size: 8, dur: "11.5s", delay: "1s", op: "1", glow: "22px", spread: "5px", dx: "-20px", dy: "75px", blink: "5.50s", blinkDelay: "-1.30s", floor: "0.08", color: "rgba(224,255,158,0.97)" },
  { top: "66%", left: "6%", size: 6, dur: "13.0s", delay: "4.5s", op: "0.95", glow: "16px", spread: "4px", dx: "-42px", dy: "-82px", blink: "6.20s", blinkDelay: "-2.60s", floor: "0.13", color: "rgba(255,221,120,1)" },
  { top: "86%", left: "9%", size: 5, dur: "14.5s", delay: "7s", op: "0.9", glow: "15px", spread: "3px", dx: "47px", dy: "17px", blink: "6.90s", blinkDelay: "-3.90s", floor: "0.18", color: "rgba(224,255,158,0.97)" },
  { top: "5%", left: "30%", size: 5, dur: "16.0s", delay: "5.5s", op: "0.9", glow: "15px", spread: "3px", dx: "-59px", dy: "24px", blink: "7.60s", blinkDelay: "-5.20s", floor: "0.08", color: "rgba(224,255,158,0.97)" },
  { top: "7%", left: "63%", size: 6, dur: "10.0s", delay: "2s", op: "0.95", glow: "16px", spread: "4px", dx: "33px", dy: "-71px", blink: "4.80s", blinkDelay: "0.00s", floor: "0.13", color: "rgba(180,255,100,1)" },
  { top: "4%", left: "14%", size: 4, dur: "11.5s", delay: "8.5s", op: "0.85", glow: "13px", spread: "3px", dx: "28px", dy: "88px", blink: "5.50s", blinkDelay: "-1.30s", floor: "0.18", color: "rgba(224,255,158,0.97)" },
  { top: "9%", left: "45%", size: 5, dur: "13.0s", delay: "3s", op: "0.9", glow: "15px", spread: "3px", dx: "-43px", dy: "-25px", blink: "6.20s", blinkDelay: "-2.60s", floor: "0.08", color: "rgba(255,221,120,1)" },
  { top: "84%", left: "34%", size: 5, dur: "14.5s", delay: "8s", op: "0.9", glow: "15px", spread: "3px", dx: "62px", dy: "-14px", blink: "6.90s", blinkDelay: "-3.90s", floor: "0.13", color: "rgba(224,255,158,0.97)" },
  { top: "90%", left: "22%", size: 6, dur: "16.0s", delay: "3.5s", op: "0.9", glow: "16px", spread: "4px", dx: "-45px", dy: "64px", blink: "7.60s", blinkDelay: "-5.20s", floor: "0.18", color: "rgba(206,255,128,1)" },
  { top: "88%", left: "47%", size: 5, dur: "10.0s", delay: "5s", op: "0.85", glow: "14px", spread: "3px", dx: "-12px", dy: "-91px", blink: "4.80s", blinkDelay: "0.00s", floor: "0.08", color: "rgba(224,255,158,0.97)" },
  { top: "9%", left: "78%", size: 6, dur: "11.5s", delay: "1s", op: "0.95", glow: "16px", spread: "4px", dx: "38px", dy: "32px", blink: "5.50s", blinkDelay: "-1.30s", floor: "0.13", color: "rgba(255,221,120,1)" },
  { top: "23%", left: "93%", size: 5, dur: "13.0s", delay: "4s", op: "0.9", glow: "15px", spread: "3px", dx: "-64px", dy: "3px", blink: "6.20s", blinkDelay: "-2.60s", floor: "0.18", color: "rgba(224,255,158,0.97)" },
  { top: "50%", left: "89%", size: 7, dur: "14.5s", delay: "6.5s", op: "0.95", glow: "20px", spread: "5px", dx: "55px", dy: "-55px", blink: "6.90s", blinkDelay: "-3.90s", floor: "0.08", color: "rgba(180,255,100,1)" },
  { top: "72%", left: "95%", size: 5, dur: "16.0s", delay: "2.5s", op: "0.9", glow: "14px", spread: "3px", dx: "-4px", dy: "92px", blink: "7.60s", blinkDelay: "-5.20s", floor: "0.13", color: "rgba(224,255,158,0.97)" },
  { top: "85%", left: "81%", size: 6, dur: "10.0s", delay: "7.5s", op: "0.9", glow: "16px", spread: "4px", dx: "-32px", dy: "-38px", blink: "4.80s", blinkDelay: "0.00s", floor: "0.18", color: "rgba(206,255,128,1)" },
  { top: "38%", left: "73%", size: 5, dur: "11.5s", delay: "9s", op: "0.85", glow: "14px", spread: "3px", dx: "63px", dy: "8px", blink: "5.50s", blinkDelay: "-1.30s", floor: "0.08", color: "rgba(224,255,158,0.97)" },
  { top: "10%", left: "22%", size: 4, dur: "13.0s", delay: "3.5s", op: "0.85", glow: "13px", spread: "3px", dx: "-64px", dy: "45px", blink: "6.20s", blinkDelay: "-2.60s", floor: "0.13", color: "rgba(224,255,158,0.97)" },
  { top: "16%", left: "40%", size: 4, dur: "14.5s", delay: "6.5s", op: "0.85", glow: "13px", spread: "3px", dx: "20px", dy: "-90px", blink: "6.90s", blinkDelay: "-3.90s", floor: "0.18", color: "rgba(224,255,158,0.97)" },
  { top: "74%", left: "16%", size: 5, dur: "16.0s", delay: "7s", op: "0.9", glow: "15px", spread: "3px", dx: "25px", dy: "43px", blink: "7.60s", blinkDelay: "-5.20s", floor: "0.08", color: "rgba(224,255,158,0.97)" },
  { top: "80%", left: "40%", size: 4, dur: "10.0s", delay: "4s", op: "0.85", glow: "13px", spread: "3px", dx: "-61px", dy: "-19px", blink: "4.80s", blinkDelay: "0.00s", floor: "0.13", color: "rgba(180,255,100,1)" }
];
