import type { CategoryId } from './categories';

import heroAutumnImg from '../assets/images/hero_nella_autumn_1796562290870.jpg';
import knitSweaterImg from '../assets/images/product_knit_sweater_1796562290823.jpg';
import oversizeHoodieImg from '../assets/images/product_oversize_hoodie_1796562291030.jpg';
import leatherJacketImg from '../assets/images/product_leather_jacket_1796562291567.jpg';
import dorsSweatshirtImg from '../assets/images/product_dors_sweatshirt_1796562291743.jpg';
import pufferVestImg from '../assets/images/product_puffer_vest_1796562291746.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-autumn-lookbook',
    eyebrow: 'کالکشن پاییزه و زمستانه نلا شاپ',
    title: 'استایل روز، شیک و راحت',
    subtitle: 'ترکیب بافت‌های گرم، کت‌های چرم و مدل‌های کژوال زنانه و دخترانه مطابق با ترندهای روز',
    ctaLabel: 'مشاهده پلیور گیس‌بافت',
    targetProductId: 'nella-knit-cable',
    image: heroAutumnImg,
    gradientBg: 'from-[#f4ece0] via-[#efe5d7] to-[#e6d9c7]',
  },
  {
    id: 'slide-hoodies',
    eyebrow: 'راحتی در استایل اسپرت',
    title: 'هودی‌ها و دورس‌های اورسایز',
    subtitle: 'پارچه سه‌نخ گرم، رنگ‌های خنثی و قواره‌های آزاد برای استایل‌های کژوال و روزمره',
    ctaLabel: 'مشاهده هودی اورسایز',
    targetProductId: 'nella-hoodie-mocha',
    image: oversizeHoodieImg,
    gradientBg: 'from-[#f6efe5] via-[#ede2d3] to-[#e4d5c1]',
  },
  {
    id: 'slide-leather',
    eyebrow: 'محبوب‌ترین انتخاب فصلی',
    title: 'کت‌های چرم و وست‌های پافر',
    subtitle: 'لایه‌بندی مدرن و کاربردی برای روزهای خنک با دوخت ظریف و رنگ‌بندی پاییزه',
    ctaLabel: 'مشاهده کت چرم‌ها',
    targetCategory: 'jackets',
    image: leatherJacketImg,
    gradientBg: 'from-[#f5ede2] via-[#ebe0d0] to-[#e0d2be]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-knitwear',
    tag: 'گرمای پاییزه',
    title: 'بافت و پلیور زنانه',
    subtitle: 'گیس‌بافت و یقه اسکی',
    categoryId: 'knitwear',
    image: knitSweaterImg,
    surfaceGradient: 'from-[#f6efe5] via-[#efe5d7] to-[#e6d8c5]',
  },
  {
    id: 'quad-hoodies',
    tag: 'استایل اسپرت',
    title: 'هودی و دورس سه‌نخ',
    subtitle: 'اورسایز و نیم‌زیپ روزمره',
    categoryId: 'hoodies',
    image: dorsSweatshirtImg,
    surfaceGradient: 'from-[#f1f3ee] via-[#e8ece4] to-[#dce2d6]',
  },
  {
    id: 'quad-jackets',
    tag: 'مدل‌های ترند',
    title: 'کت چرم بایکر و بلیزر',
    subtitle: 'برش‌های مدرن پاییزه',
    categoryId: 'jackets',
    image: leatherJacketImg,
    surfaceGradient: 'from-[#f4ece2] via-[#ebe0d2] to-[#e0d1be]',
  },
  {
    id: 'quad-vests',
    tag: 'لایه‌بندی کاربردی',
    title: 'وست پافر و جلیقه بافت',
    subtitle: 'ست آسان با هودی و شومیز',
    categoryId: 'vests',
    image: pufferVestImg,
    surfaceGradient: 'from-[#f7f1e8] via-[#efe4d4] to-[#e4d5bf]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-knit', name: 'Knitwear Edit', subtitle: 'بافت‌های گیس‌بافت و یقه اسکی' },
  { id: 'c-oversize', name: 'Oversize Fit', subtitle: 'هودی و دورس قواره آزاد' },
  { id: 'c-leather', name: 'Leather Chic', subtitle: 'کت چرم بایکر و بلیزر' },
  { id: 'c-casual', name: 'Casual Daily', subtitle: 'استایل راحت و روزمره' },
  { id: 'c-autumn', name: 'Autumn Drop', subtitle: 'رنگ‌های گرم پاییزه' },
  { id: 'c-crop', name: 'Crop Trend', subtitle: 'کراپ کبریتی و اسپرت' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-vests', name: 'Layering Vests', subtitle: 'وست پافر و جلیقه بافت' },
  { id: 'c-sport', name: 'Street & Sport', subtitle: 'دورس نیم‌زیپ و هودی کراپ' },
  { id: 'c-winter', name: 'Winter Cozy', subtitle: 'پارچه‌های توکرکی و گرم' },
  { id: 'c-minimal', name: 'Neutral Palette', subtitle: 'کرم، موکا، نسکافه‌ای و زیتونی' },
  { id: 'c-teen', name: 'Young & Fresh', subtitle: 'مدل‌های ترند دخترانه' },
  { id: 'c-basics', name: 'Wardrobe Basics', subtitle: 'آیتم‌های پایه قابل ست‌کردن' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-knitwear',
    title: 'لباس‌های بافت و پلیور پاییزه',
    subtitle: 'طرح‌های گیس‌بافت و یقه اسکی با رنگ‌های گرم و خنثی',
    categoryId: 'knitwear',
    image: knitSweaterImg,
  },
  {
    id: 'spot-jackets',
    title: 'کت‌های چرم و استایل کژوال',
    subtitle: 'از مدل‌های بایکر کراپ تا بلیزرهای کلاسیک زنانه',
    categoryId: 'jackets',
    image: leatherJacketImg,
  },
];
