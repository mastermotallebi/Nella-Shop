import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'knit'
  | 'hoodie'
  | 'jacket'
  | 'dors'
  | 'vest'
  | 'crop'
  | 'turtleneck'
  | 'preppy';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-knit',
    title: 'بافت پاییزه',
    icon: 'knit',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پلیور گیس‌بافت مدل Luna',
        caption: 'بافت برجسته و لطیف با رنگ‌های کرم شیری و موکا، مناسب استایل‌های گرم پاییزه و زمستانه.',
        accentLabel: 'کالکشن بافت',
        targetProductId: 'nella-knit-cable',
        gradientClass: 'from-[#faf7f2] via-[#efe5d7] to-[#e7d9c6]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز در صفحه کالا',
        caption: 'بررسی تنوع سایز، مشخصات بافت و موجودی نمونه پیش از افزودن به سبد خرید.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'nella-knit-cable',
        gradientClass: 'from-[#fbf8f3] via-[#f2eae0] to-[#e6d8c5]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی اورسایز',
    icon: 'hoodie',
    badge: 'ترند',
    slides: [
      {
        id: 'st-2-1',
        headline: 'هودی سه‌نخ توکرکی Cozy',
        caption: 'قواره آزاد، کلاه دولایه و رنگ‌بندی نسکافه‌ای و سنگی برای استایل اسپرت روزمره.',
        accentLabel: 'هودی و دورس',
        targetProductId: 'nella-hoodie-mocha',
        gradientClass: 'from-[#faf7f2] via-[#eee3d4] to-[#e3d2bc]',
      },
    ],
  },
  {
    id: 'story-leather',
    title: 'کت چرم',
    icon: 'jacket',
    slides: [
      {
        id: 'st-3-1',
        headline: 'کت چرم کراپ مدل Sofia',
        caption: 'یقه انگلیسی، زیپ مورب فلزی و برش مدرن کوتاه برای ست‌کردن با شلوار فاق‌بلند.',
        accentLabel: 'کت چرم',
        targetProductId: 'nella-leather-biker',
        gradientClass: 'from-[#f8f4ed] via-[#ece1d3] to-[#dfd0bc]',
      },
    ],
  },
  {
    id: 'story-dors',
    title: 'دورس اسپرت',
    icon: 'dors',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'دورس نیم‌زیپ Daily Sport',
        caption: 'ترکیب دو رنگ ملایم با یقه ایستاده کشباف، مناسب دانشگاه، سفر و استایل روزمره.',
        accentLabel: 'استایل کژوال',
        targetProductId: 'nella-dors-halfzip',
        gradientClass: 'from-[#f6f5f0] via-[#e9ebe3] to-[#dde0d4]',
      },
    ],
  },
  {
    id: 'story-vest',
    title: 'وست پافر',
    icon: 'vest',
    slides: [
      {
        id: 'st-5-1',
        headline: 'وست پافر بادی کوتاه Aura',
        caption: 'دوخت لوزی ظریف و وزن سبک برای پوشیدن روی هودی اورسایز یا بافت یقه اسکی.',
        accentLabel: 'لایه‌بندی فصلی',
        targetProductId: 'nella-vest-puffer',
        gradientClass: 'from-[#fbf8f3] via-[#f0e6d8] to-[#e6d7c3]',
      },
    ],
  },
  {
    id: 'story-crop',
    title: 'کراپ کبریتی',
    icon: 'crop',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کراپ آستین‌بلند Minimal',
        caption: 'بافت کبریتی نرم و کشسان؛ هم به‌تنهایی و هم زیر کت چرم یا وست جلوه‌ای مرتب دارد.',
        accentLabel: 'مدل‌های کراپ',
        targetProductId: 'nella-crop-ribbed',
        gradientClass: 'from-[#faf7f2] via-[#f1e7d9] to-[#e8d9c4]',
      },
    ],
  },
  {
    id: 'story-turtleneck',
    title: 'یقه اسکی',
    icon: 'turtleneck',
    slides: [
      {
        id: 'st-7-1',
        headline: 'بافت یقه اسکی Warmth',
        caption: 'بافت ریز و لطیف برای لایه‌بندی بدون حجم اضافه در روزهای سرد پاییز و زمستان.',
        accentLabel: 'بیسیک پاییزه',
        targetProductId: 'nella-knit-turtleneck',
        gradientClass: 'from-[#f9f5ee] via-[#eee4d6] to-[#e2d3bf]',
      },
    ],
  },
  {
    id: 'story-preppy',
    title: 'جلیقه بافت',
    icon: 'preppy',
    slides: [
      {
        id: 'st-8-1',
        headline: 'وست بافت جلیقه‌ای Ivy',
        caption: 'یقه هفت با طرح هندسی لوزی برای ست‌های شیک روی شومیز یا کراپ آستین‌بلند.',
        accentLabel: 'استایل کژوال',
        targetProductId: 'nella-vest-knit',
        gradientClass: 'from-[#faf7f2] via-[#efe5d7] to-[#e4d6c2]',
      },
    ],
  },
];
