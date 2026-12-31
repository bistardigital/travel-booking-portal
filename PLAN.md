# Travel Booking Portal — Research-Backed White-Label Demo Plan

> **প্রজেক্ট:** `travel-booking-portal` (ক্লোন করা হয়েছে `shariatpur-tour-s-travel-agency` থেকে; মূল প্রজেক্টটি সম্পূর্ণ অপরিবর্তিত রাখা হয়েছে)
> **লক্ষ্য:** SMS / WhatsApp আউটরিচে বিভিন্ন ট্রাভেল এজেন্সিকে দেখানোর জন্য একটি **ওয়ান-লিংক হোয়াইট-লেবেল, ইন্টারেক্টিভ ট্রাভেল বুকিং পোর্টাল ডেমো** তৈরি করা (`bistar.digital` শোকেস ও সেলস কনভার্সনের জন্য)।

---

## ১. অনলাইন রিসার্চ থেকে প্রাপ্ত মূল ইনসাইট (Bangladesh & Global OTA Benchmark)

**ShareTrip**, **GoZayaan**, **Flight Expert** এবং গ্লোবাল **White-Label B2C/B2B Travel Portal** ডেমোগুলো বিশ্লেষণ করে নিচের প্যাটার্নগুলো যুক্ত করা হয়েছে:

| উৎস / বেঞ্চমার্ক | যে প্যাটার্নটি সবচেয়ে ভালো কাজ করে | আমাদের ডেমোতে যেভাবে যুক্ত হবে |
| :--- | :--- | :--- |
| **ShareTrip** | অল-ইন-ওয়ান ইকোসিস্টেম (Flight, Hotel, Visa, Umrah, Holiday), স্মার্ট ফিল্টার (`Cheapest`, `Fastest`, `Non-Stop`), ও রি-ইস্যু/ডেট-চেঞ্জ সাপোর্ট | Hero-তে মাল্টি-ট্যাব সার্চ ইঞ্জিন + ইনস্ট্যান্ট ডেমো ফ্লাইট/প্যাকেজ ফিল্টার |
| **GoZayaan** | ক্লিন ও মিনিমাল UI, সম্পূর্ণ প্রাইস ট্রান্সপারেন্সি (Base Fare + Tax, Baggage, Refundable ট্যাগ), ও কার্ড/MFS ডিসকাউন্ট ব্যাজ | প্রতিটা ফ্লাইট/প্যাকেজ কার্ডে স্বচ্ছ ভাড়ার ব্রেকডাউন, `30kg + 7kg` ব্যাগেজ ও `bKash / Card Demo Offer` ব্যাজ |
| **Flight Expert** | পাওয়ার-ইউজার ফ্রেন্ডলি ফ্লাইট তুলনা এবং ধাপে ধাপে সহজ বুকিং ফানেল (`Search → Select → Passenger → Voucher`) | ওয়ান-ওয়ে / রাউন্ড-ট্রিপ সিলেক্টর, দ্রুত তুলনা ও সহজ বুকিং ফ্লো |
| **White-Label B2C/B2B OTA Demos** | এজেন্সি মালিকরা প্রথমেই দেখেন: **(ক)** ব্র্যান্ডেড ই-টিকিট/ভাউচার কেমন দেখায় এবং **(খ)** B2B এজেন্ট মার্কআপ/ওয়ালেট কীভাবে কাজ করে | **Branded Demo E-Ticket / Voucher Modal** (প্রিন্টেবল + কপি) এবং **Admin / B2B Markup Simulator** |

---

## ২. মূল আর্কিটেকচার ও ফিচার প্ল্যান

### ক. লাইভ মাল্টি-ট্যাব Hero সার্চ উইজেট (`Flights | Hotels | Visa | Umrah / Holiday`)
- স্ট্যাটিক হিরোর নিচে ওভারল্যাপ করা **ইন্টারেক্টিভ সার্চ ইঞ্জিন** (ShareTrip / GoZayaan স্টাইল)।
- **Flights ট্যাব:**
  - One-Way / Round-Trip, From/To এয়ারপোর্ট সিলেক্টর (`DAC ⇄ DXB / KUL / RUH / JED / SIN / CXB`), তারিখ, যাত্রী সংখ্যা ও কেবিন ক্লাস।
  - সার্চ করলেই ব্রাউজারে তাৎক্ষণিক ডেমো ফলাফল দেখাবে (কোনো ব্যাকএন্ড ছাড়াই)।
  - লাইভ ফিল্টার: **Cheapest / Fastest / Non-Stop**, এয়ারলাইন্স ফিল্টার।
  - প্রতিটি রেজাল্টে স্বচ্ছ ভাড়ার বিবরণ: Base Fare + Taxes, ব্যাগেজ (`30kg + 7kg`), `Refundable / Non-refundable` ট্যাগ, ও `bKash / Card Demo Discount` ব্যাজ।
- **Hotels, Visa ও Umrah/Holiday ট্যাব:** নিশ মোড অনুযায়ী সরাসরি সংশ্লিষ্ট সার্চ/ফিল্টার ও প্যাকেজ কার্ড দেখাবে।

### খ. ইনস্ট্যান্ট ব্র্যান্ডেড Demo E-Ticket / Booking Voucher প্রিভিউ
- যেকোনো ফ্লাইট, হোটেল বা প্যাকেজে **“Select & Book”** ক্লিক করলেই তাৎক্ষণিক একটি ডেমো **PNR (`TRV-8X4K`)** তৈরি হবে।
- একটি নেটিভ `<dialog>` **Branded Demo E-Ticket / Voucher Modal** ওপেন হবে যেখানে থাকবে:
  - ক্লায়েন্টের কোম্পানির নাম ও ডাইনামিক SVG মনোগ্রাম লোগো
  - যাত্রী ও ফ্লাইট/প্যাকেজ সারাংশ
  - ভাড়ার ব্রেকডাউন ও ব্যাগেজ অ্যালাউন্স
  - **Print** ও **Copy Summary** বাটন
- তৈরি হওয়া রেফারেন্স স্বয়ংক্রিয়ভাবে **Live Booking Tracker**-এ যুক্ত হয়ে যাবে।

### গ. লাইটওয়েট B2B Agent / Admin Markup প্রিভিউ (Agency Owner Wow-Factor)
- বাংলাদেশের অনেক ট্রাভেল এজেন্সি B2C (খুচরা) এবং B2B (সাব-এজেন্ট) দুইভাবেই ব্যবসা করে।
- একটি ক্লায়েন্ট-সাইড **“Agent / Admin Markup Preview”** ড্রয়ার/মডাল থাকবে:
  - লাইভ মার্কআপ স্লাইডার (`+৳0` থেকে `+৳3,000` অথবা `%`) পরিবর্তন করলেই সব ফ্লাইট ও প্যাকেজের ভাড়া রিয়েল-টাইমে আপডেট হবে।
  - ডেমো এজেন্ট ওয়ালেট ব্যালেন্স ও আজকের সেলস স্ন্যাপশট।

### ঘ. SMS আউটরিচের সুপারপাওয়ার: URL দিয়ে ১ সেকেন্ডে ব্র্যান্ড পার্সোনালাইজেশন
- ১০০% স্ট্যাটিক এক্সপোর্টে (`output: 'export'`) কাজ করবে—GitHub Pages, Vercel বা Cloudflare Pages-এ ফ্রি হোস্টিং।
- সাপোর্টেড URL প্যারামিটার:
  - `?agency=Padma+Air+Travels&city=Dhaka&mode=flights|hajj|holiday&theme=teal|navy|emerald|indigo&lang=bn|en&bar=0|1`
- লিংকে ঢুকলেই **Navbar, Dynamic SVG Monogram Logo, Hero, E-Ticket Voucher, Tracking Prefix, Contact Card, ও Footer** সব জায়গায় ক্লায়েন্টের নিজের নাম ও শহর দেখাবে।
- XSS-নিরাপদ স্যানিটাইজেশন ও টেক্সট লিমিট থাকবে।

### ঙ. ৩টি নিশ মোড + ৪টি কালার থিম + কলাপসিবল Demo Control Bar
- **৩টি ইন্ডাস্ট্রি মোড (1-Click Switch):**
  1. **Flights, Visa & Work Permit (এয়ার টিকেট, ভিসা ও ওয়ার্ক পারমিট):** ফ্লাইট সার্চ, তারিখ পরিবর্তন, ওভারসিজ জব, OT স্যালারি ক্যালকুলেটর ও BMET চেকলিস্ট।
  2. **Hajj & Umrah (হজ ও ওমরাহ এজেন্সি):** ইকোনমি/স্ট্যান্ডার্ড/ভিআইপি প্যাকেজ, মক্কা-মদিনা হোটেল দূরত্ব (মিটারে), হারাম ট্রান্সপোর্ট ও জিয়ারাহ ইনক্লুশন/এক্সক্লুশন, ওমরাহ ভিসা চেকলিস্ট।
  3. **Holiday & Tourist Visa (হলিডে ট্যুর ও ভিজিট ভিসা):** কক্সবাজার, সাজেক, দুবাই, থাইল্যান্ড ও মালদ্বীপ ট্যুর প্যাকেজ, হোটেল কার্ড, ভিসা ফি ডিরেক্টরি ও ডকুমেন্ট চেকলিস্ট।
- **৪টি প্রিমিয়াম কালার থিম (`data-theme`):**
  1. **Ocean Teal & Sunset** (আধুনিক ও ফ্রেশ)
  2. **Royal Navy & Gold** (করপোরেট ও এয়ারলাইন্স)
  3. **Emerald & Gold** (হজ ও ওমরাহ এজেন্সির জন্য আদর্শ)
  4. **Indigo & Coral** (হলিডে ও মডার্ন OTA)
- **Collapsible Demo Control Bar:**
  - লাইভ এজেন্সি নাম ও শহর ইনপুট
  - নিশ ও থিম সুইচার
  - **“Copy Custom SMS Link”** বাটন (সেলস টিমের জন্য)
  - **“Admin Markup Preview”** শর্টকাট
  - `?bar=0` প্যারামিটার দিয়ে বার লুকিয়ে ক্লিন ক্লায়েন্ট ভিউ দেখানোর সুবিধা।

### চ. ট্রাস্ট-ফার্স্ট বাংলাদেশ UX ও `bistar.digital` কনভার্সন
- **১০০% ডেমো প্লেসহোল্ডার:** কোনো আসল ফোন নম্বর, ইমেইল, লাইসেন্স বা ঠিকানা থাকবে না। `shariatpur-tour-s-travel-agency`-এর নির্দিষ্ট ব্র্যান্ডেড ইমেজ/পোস্টার বাদ দিয়ে জেনেরিক ট্রাভেল ভিজ্যুয়াল ও ক্লিন SVG ব্যবহার করা হবে।
- **Trust & Payment Strip:** ডেমো IATA / ATAB / Civil Aviation / Hajj License ব্যাজ এবং bKash, Nagad, Visa, Mastercard, City Amex প্লেসহোল্ডার পেমেন্ট স্ট্রিপ (স্পষ্টভাবে Demo লেবেলযুক্ত)।
- **সেলস কনভার্সন CTA:** মার্জিত `bistar.digital` ব্যানার এবং **“What You Get / পোর্টাল ফিচার”** মডাল (বাংলা/ইংরেজি, মোবাইল-ফার্স্ট, SEO, কাস্টম ডোমেইন, লাইভ বুকিং/ট্র্যাকার)।

---

## ৩. টেকনিক্যাল রোডম্যাপ (শুধুমাত্র `travel-booking-portal` ফোল্ডারে)

### আপডেট হবে (অনুমোদনের পর)
- `package.json` — নাম পরিবর্তন করে `travel-booking-portal`
- `next.config.ts` — `GITHUB_PAGES === 'true'` হলে `basePath: '/travel-booking-portal'`
- `app/layout.tsx` — জেনেরিক মেটাডেটা ও OG টাইটেল (`Live Travel Booking Portal — Interactive Demo | bistar.digital`)
- `app/globals.css` — ৪টি `[data-theme="..."]` CSS ভ্যারিয়েবল প্যালেট
- বিদ্যমান কম্পোনেন্ট অ্যাডাপ্টেশন: `Navbar.tsx`, `HeroSection.tsx`, `ServicesSection.tsx`, `OpenPositionsSection.tsx` (নিশ-অ্যাওয়ার `FeaturedPackagesSection.tsx`), `VisaAndChecklistSection.tsx`, `AboutAndTrackerSection.tsx`, `BookingContactSection.tsx`, `FooterSection.tsx`

### নতুন মডিউল তৈরি হবে (অনুমোদনের পর)
- `lib/brand-personalizer.ts` — URL প্যারাম পার্সার, স্যানিটাইজার, ডাইনামিক মনোগ্রাম জেনারেটর, SMS লিংক বিল্ডার
- `lib/demo-presets.ts` — ৩টি নিশ প্রিসেট (BN/EN), ৪টি থিম কনফিগ, ডেমো ফ্লাইট/হোটেল/ওমরাহ/হলিডে ইনভেন্টরি
- `lib/flight-search-logic.ts` — ফ্লাইট ফিল্টার (`cheapest`/`fastest`/`non-stop`), মার্কআপসহ ভাড়া হিসাব, PNR জেনারেশন ও ভাউচার ফরম্যাটিং
- `components/HeroSearchEngine.tsx` — মাল্টি-ট্যাব সার্চ উইজেট (`Flights | Hotels | Visa | Packages`) + ইনস্ট্যান্ট ডেমো রেজাল্ট ও ফিল্টার
- `components/BookingVoucherModal.tsx` — নেটিভ `<dialog>` প্রিন্টেবল/কপিযোগ্য Demo E-Ticket ও Invoice প্রিভিউ
- `components/AdminMarkupModal.tsx` — লাইটওয়েট B2B/Admin মার্কআপ সিমুলেটর ও ডেমো লেজার প্রিভিউ
- `components/DemoControlBar.tsx` — কলাপসিবল সেলস কাস্টমাইজার বার + Copy SMS Link টুল

---

## ৪. ভেরিফিকেশন প্ল্যান (ইমপ্লিমেন্টেশন শেষে)
- `npm test` — `travel-logic.ts`, `brand-personalizer.ts`, এবং `flight-search-logic.ts` ইউনিট টেস্ট
- `npm run lint` — ESLint চেক
- `npm run build` — স্ট্যাটিক প্রোডাকশন বিল্ড যাচাই (`output: 'export'`)
- মূল রিপোজিটরি `shariatpur-tour-s-travel-agency` অপরিবর্তিত আছে কিনা তা `git status` দিয়ে নিশ্চিত করা।
