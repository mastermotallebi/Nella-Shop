import type { CategoryId } from './categories';

import knitSweaterImg from '../assets/images/product_knit_sweater_1796562290823.jpg';
import oversizeHoodieImg from '../assets/images/product_oversize_hoodie_1796562291030.jpg';
import leatherJacketImg from '../assets/images/product_leather_jacket_1796562291567.jpg';
import dorsSweatshirtImg from '../assets/images/product_dors_sweatshirt_1796562291743.jpg';
import pufferVestImg from '../assets/images/product_puffer_vest_1796562291746.jpg';

import cropRibbedSvg from '../assets/images/product_crop_ribbed.svg';
import knitTurtleneckSvg from '../assets/images/product_knit_turtleneck.svg';
import leatherBlazerSvg from '../assets/images/product_leather_blazer.svg';
import vestKnitSvg from '../assets/images/product_vest_knit.svg';
import cropHoodieSvg from '../assets/images/product_crop_hoodie.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'nella-knit-cable',
    title: 'پلیور بافت گیس‌بافت زنانه نلا مدل Luna',
    englishModel: 'NELLA Luna Cable Knit',
    brandName: 'NELLA',
    categoryId: 'knitwear',
    categoryLabel: 'لباس بافت',
    image: knitSweaterImg,
    gallery: [knitSweaterImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد پاییزه',
    bestSellerRank: 1,
    shortDescription:
      'پلیور بافت برجسته با طرح گیس‌بافت کلاسیک، یقه گرد کشباف و تن‌خور راحت پاییزه و زمستانه.',
    fullDescription:
      'این پلیور بافت نمونه برای استایل‌های کژوال و پاییزه طراحی شده است. بافت لطیف، سرشانه‌های افتاده و کشباف منظم در سرآستین و پایین لباس، امکان ست‌کردن آسان با شلوار پارچه‌ای، جین و کت چرم را فراهم می‌کند. مشخصات و موجودی نمایش‌داده‌شده نمونه پیش‌نمایش هستند.',
    variants: [
      {
        id: 'luna-cream-free',
        label: 'کرم شیری · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'کرم شیری',
        colorHex: '#EAE0D2',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (۳۶ تا ۴۲)',
        price: 1480000,
        originalPrice: 1720000,
        stock: 9,
        image: knitSweaterImg,
      },
      {
        id: 'luna-mocha-free',
        label: 'موکا روشن · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'موکا روشن',
        colorHex: '#A68B70',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (۳۶ تا ۴۲)',
        price: 1480000,
        originalPrice: 1720000,
        stock: 5,
        image: knitSweaterImg,
      },
      {
        id: 'luna-espresso-oversize',
        label: 'قهوه‌ای اسپرسو · قواره آزاد (۴۰ تا ۴۶)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4A3B31',
        optionGroupLabel: 'سایز',
        optionValue: 'Oversize (۴۰ تا ۴۶)',
        price: 1590000,
        stock: 0,
        image: knitSweaterImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'بافت اکرلیک نرم و نخ ضدحساسیت' },
      { label: 'قواره و تن‌خور', value: 'راحت (Relaxed Fit) مناسب استایل روزمره' },
      { label: 'مناسب فصل', value: 'پاییز و زمستان' },
      { label: 'قد لباس (نمونه)', value: 'حدود ۶۴ سانتی‌متر' },
      { label: 'شست‌وشو و نگهداری', value: 'شست‌وشو با آب سرد و خشک‌کردن روی سطح صاف' },
    ],
    faqs: [
      {
        question: 'آیا این مدل بافت برای زیر کت چرم یا وست مناسب است؟',
        answer: 'بله، ضخامت متعادل بافت در بخش سرشانه و آستین اجازه می‌دهد به‌راحتی زیر وست پافر یا کت بپوشید.',
      },
      {
        question: 'فری‌سایز برای چه بازه سایزی مناسب است؟',
        answer: 'در داده‌های نمونه، فری‌سایز این مدل برای سایزهای ۳۶ تا ۴۲ با تن‌خور راحت در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'nella-hoodie-mocha',
    title: 'هودی اورسایز سه‌نخ دخترانه نلا مدل Cozy',
    englishModel: 'NELLA Cozy Oversize Hoodie',
    brandName: 'NELLA',
    categoryId: 'hoodies',
    categoryLabel: 'هودی و دورس',
    image: oversizeHoodieImg,
    gallery: [oversizeHoodieImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند اسپرت',
    bestSellerRank: 2,
    shortDescription:
      'هودی کلاه‌دار ضخیم با داخل کرکی گرم، جیب کانگورویی و قواره اورسایز دخترانه و زنانه.',
    fullDescription:
      'هودی Cozy انتخابی محبوب برای استایل‌های اسپرت و خیابانی پاییز و زمستان است. کلاه دولایه خوش‌فرم، بند هم‌رنگ و سرآستین کشباف پهن ظاهر مرتب و گرم لباس را حفظ می‌کنند. اطلاعات قیمت و موجودی نمونه هستند.',
    variants: [
      {
        id: 'cozy-mocha-m',
        label: 'نسکافه‌ای موکا · سایز M (۳۶ تا ۴۰)',
        colorName: 'نسکافه‌ای موکا',
        colorHex: '#9E7B60',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۶ تا ۴۰)',
        price: 1350000,
        originalPrice: 1580000,
        stock: 14,
        image: oversizeHoodieImg,
      },
      {
        id: 'cozy-mocha-l',
        label: 'نسکافه‌ای موکا · سایز L (۴۲ تا ۴۶)',
        colorName: 'نسکافه‌ای موکا',
        colorHex: '#9E7B60',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۲ تا ۴۶)',
        price: 1350000,
        originalPrice: 1580000,
        stock: 8,
        image: oversizeHoodieImg,
      },
      {
        id: 'cozy-stone-m',
        label: 'کرم سنگی · سایز M (۳۶ تا ۴۰)',
        colorName: 'کرم سنگی',
        colorHex: '#D8CFC2',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۶ تا ۴۰)',
        price: 1390000,
        stock: 6,
        image: oversizeHoodieImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ پنبه توکرکی با ایستایی بالا' },
      { label: 'قواره و تن‌خور', value: 'اورسایز (Oversize) سرشانه‌افتاده' },
      { label: 'مناسب فصل', value: 'پاییز و زمستان' },
      { label: 'جزئیات طراحی', value: 'کلاه دولایه، جیب کانگورویی و کشباف کمر' },
    ],
    faqs: [
      {
        question: 'آیا پارچه بعد از شست‌وشو آبرفت دارد؟',
        answer: 'در نگهداری پیشنهادی پوشاک نخی، شست‌وشوی ملایم با دمای ۳۰ درجه و پرهیز از خشک‌کن داغ توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'nella-leather-biker',
    title: 'کت چرم کراپ بایکر زنانه نلا مدل Sofia',
    englishModel: 'NELLA Sofia Biker Jacket',
    brandName: 'NELLA',
    categoryId: 'jackets',
    categoryLabel: 'کت چرم',
    image: leatherJacketImg,
    gallery: [leatherJacketImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کت چرم مصنوعی با یقه انگلیسی، زیپ مورب فلزی و برش مدرن کوتاه مناسب استایل کژوال و شیک.',
    fullDescription:
      'کت چرم Sofia با طراحی کلاسیک بایکر و دوخت‌های دقیق روی سرشانه و آستین، به‌سادگی روی بافت، کراپ یا هودی سبک قرار می‌گیرد و استایل پاییزه شما را کامل می‌کند.',
    variants: [
      {
        id: 'sofia-espresso-s',
        label: 'قهوه‌ای اسپرسو · سایز ۱ (۳۶ تا ۳۸)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#3E2F28',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۳۸)',
        price: 2680000,
        originalPrice: 3100000,
        stock: 7,
        image: leatherJacketImg,
      },
      {
        id: 'sofia-espresso-m',
        label: 'قهوه‌ای اسپرسو · سایز ۲ (۴۰ تا ۴۲)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#3E2F28',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۲ (۴۰ تا ۴۲)',
        price: 2680000,
        originalPrice: 3100000,
        stock: 5,
        image: leatherJacketImg,
      },
      {
        id: 'sofia-black-s',
        label: 'مشکی مات · سایز ۱ (۳۶ تا ۳۸)',
        colorName: 'مشکی مات',
        colorHex: '#1F1B18',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۳۸)',
        price: 2750000,
        stock: 4,
        image: leatherJacketImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم مصنوعی مات لطیف با آستر داخلی' },
      { label: 'یراق‌آلات', value: 'زیپ و دکمه‌های فلزی نقره‌ای' },
      { label: 'قد لباس (نمونه)', value: 'حدود ۵۴ سانتی‌متر (برش نیمه‌کوتاه)' },
      { label: 'مناسب فصل', value: 'پاییز و اوایل بهار' },
    ],
    faqs: [
      {
        question: 'نحوه تمیزکردن کت چرم مصنوعی چگونه است؟',
        answer: 'برای حفظ بافت رویه، از دستمال نمدار نرم استفاده کنید و از شست‌وشوی ماشینی یا اتوی مستقیم خودداری نمایید.',
      },
    ],
  },
  {
    id: 'nella-dors-halfzip',
    title: 'دورس نیم‌زیپ اسپرت دخترانه نلا مدل Daily Sport',
    englishModel: 'NELLA Daily Half-Zip',
    brandName: 'NELLA',
    categoryId: 'hoodies',
    categoryLabel: 'هودی و دورس',
    image: dorsSweatshirtImg,
    gallery: [dorsSweatshirtImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'سویشرت دورس دو‌رنگ با یقه ایستاده زیپ‌دار، سرآستین کشباف و طراحی کژوال اسپرت.',
    fullDescription:
      'دورس نیم‌زیپ Daily Sport با ترکیب رنگی ملایم و دوخت خطی روی آستین‌ها، انتخابی سبک و راحت برای استفاده روزمره، دانشگاه و استایل اسپرت دخترانه است.',
    variants: [
      {
        id: 'daily-sage-m',
        label: 'زیتونی ملایم و کرم · سایز M (۳۶ تا ۴۰)',
        colorName: 'زیتونی ملایم',
        colorHex: '#8E9382',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۶ تا ۴۰)',
        price: 1180000,
        originalPrice: 1360000,
        stock: 15,
        image: dorsSweatshirtImg,
      },
      {
        id: 'daily-taupe-l',
        label: 'طوسی خاکی و کرم · سایز L (۴۲ تا ۴۶)',
        colorName: 'طوسی خاکی',
        colorHex: '#7D746A',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۲ تا ۴۶)',
        price: 1180000,
        stock: 9,
        image: dorsSweatshirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس دونخ پنبه لاکرا با بافت منسجم' },
      { label: 'نوع یقه', value: 'ایستاده کشباف با نیم‌زیپ فلزی' },
      { label: 'مناسب فصل', value: 'بهار و پاییز (چهارفصل سبک)' },
    ],
    faqs: [
      {
        question: 'آیا داخل این دورس کرک دارد؟',
        answer: 'مدل نمونه با دورس دونخ بدون کرک ضخیم تعریف شده تا برای استفاده چهارفصل و زیر کت مناسب باشد.',
      },
    ],
  },
  {
    id: 'nella-vest-puffer',
    title: 'وست پافر بادی کوتاه زنانه نلا مدل Aura',
    englishModel: 'NELLA Aura Quilted Vest',
    brandName: 'NELLA',
    categoryId: 'vests',
    categoryLabel: 'وست',
    image: pufferVestImg,
    gallery: [pufferVestImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'وست پافر لوزی‌دوزی شده با یقه ایستاده، زیپ هم‌رنگ و جیب‌های زیپ‌دار مناسب لایه‌بندی روی هودی و بافت.',
    fullDescription:
      'وست پافر Aura با وزن سبک و دوخت لوزی منظم، گرمای مطلوبی روی هودی اورسایز یا پلیور بافت ایجاد می‌کند و آزادی حرکت دست‌ها را حفظ می‌کند.',
    variants: [
      {
        id: 'aura-sand-free',
        label: 'شنی بژ · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'شنی بژ',
        colorHex: '#CBB295',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (۳۶ تا ۴۲)',
        price: 1640000,
        originalPrice: 1890000,
        stock: 11,
        image: pufferVestImg,
      },
      {
        id: 'aura-latte-l',
        label: 'لاته تیره · سایز بزرگ (۴۲ تا ۴۶)',
        colorName: 'لاته تیره',
        colorHex: '#8C735B',
        optionGroupLabel: 'سایز',
        optionValue: 'L / XL (۴۲ تا ۴۶)',
        price: 1690000,
        stock: 6,
        image: pufferVestImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'پارچه شمعی مات سبک و مقاوم در برابر رطوبت' },
      { label: 'لایه میانی', value: 'الیاف پفی سبک (لایکو)' },
      { label: 'جزئیات', value: 'دو جیب جانبی زیپ‌دار و کش تنظیم پایین لباس' },
      { label: 'مناسب فصل', value: 'پاییز و زمستان' },
    ],
    faqs: [
      {
        question: 'روی چه لباس‌هایی می‌توان این وست را ست کرد؟',
        answer: 'ترکیب وست پافر روی دورس نیم‌زیپ، هودی کلاه‌دار یا بافت یقه اسکی یکی از پرکاربردترین استایل‌های روزمره است.',
      },
    ],
  },
  {
    id: 'nella-crop-ribbed',
    title: 'کراپ تاپ کبریتی آستین‌بلند دخترانه نلا مدل Minimal',
    englishModel: 'NELLA Minimal Ribbed Crop',
    brandName: 'NELLA',
    categoryId: 'crop',
    categoryLabel: 'کراپ',
    image: cropRibbedSvg,
    gallery: [cropRibbedSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کراپ آستین‌بلند با بافت کبریتی کشسان، یقه گرد ظریف و قد کوتاه مناسب شلوار فاق‌بلند و زیر کت.',
    fullDescription:
      'کراپ Minimal از پارچه کبریتی لطیف با کشسانی متعادل طراحی شده تا هم به‌تنهایی در استایل کژوال و هم به‌عنوان لایه زیرین کت چرم و وست استفاده شود.',
    variants: [
      {
        id: 'min-oat-sm',
        label: 'کرم استخوانی · سایز S/M (۳۴ تا ۳۸)',
        colorName: 'کرم استخوانی',
        colorHex: '#E6D9C9',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (۳۴ تا ۳۸)',
        price: 680000,
        originalPrice: 790000,
        stock: 18,
        image: cropRibbedSvg,
      },
      {
        id: 'min-taupe-ml',
        label: 'نسکافه‌ای ملایم · سایز M/L (۳۸ تا ۴۲)',
        colorName: 'نسکافه‌ای ملایم',
        colorHex: '#9C8269',
        optionGroupLabel: 'سایز',
        optionValue: 'M / L (۳۸ تا ۴۲)',
        price: 680000,
        stock: 10,
        image: cropRibbedSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ کبریتی پنبه و الاستان با کشسانی راحت' },
      { label: 'قواره و تن‌خور', value: 'جذب (Fitted) با قد کراپ' },
      { label: 'مناسب فصل', value: 'چهارفصل' },
    ],
    faqs: [
      {
        question: 'آیا پارچه کبریتی بدن‌نما است؟',
        answer: 'خیر، گرماژ پارچه کبریتی نمونه به‌گونه‌ای انتخاب شده که ایستایی مناسب و پوشش کامل داشته باشد.',
      },
    ],
  },
  {
    id: 'nella-knit-turtleneck',
    title: 'بافت یقه اسکی کشمیری زنانه نلا مدل Warmth',
    englishModel: 'NELLA Warmth Turtleneck',
    brandName: 'NELLA',
    categoryId: 'knitwear',
    categoryLabel: 'لباس بافت',
    image: knitTurtleneckSvg,
    gallery: [knitTurtleneckSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'بافت لطیف یقه اسکی با کشباف نرم دور گردن و مچ‌ها، مناسب لایه‌بندی زیر وست و کت چرم.',
    fullDescription:
      'مدل Warmth یک بافت پایه و پرکاربرد برای کمد پاییزه و زمستانه است که بدون ایجاد حجم اضافه، گرما و ظاهری مرتب به استایل روزمره و رسمی می‌دهد.',
    variants: [
      {
        id: 'warmth-bronze-free',
        label: 'برنزی قهوه‌ای · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'برنزی قهوه‌ای',
        colorHex: '#7D644B',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (۳۶ تا ۴۲)',
        price: 1120000,
        originalPrice: 1290000,
        stock: 12,
        image: knitTurtleneckSvg,
      },
      {
        id: 'warmth-cream-free',
        label: 'کرم وانیلی · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'کرم وانیلی',
        colorHex: '#EDE4D7',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (۳۶ تا ۴۲)',
        price: 1120000,
        stock: 7,
        image: knitTurtleneckSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ لطیف کشمیرتاج با بافت ریز' },
      { label: 'نوع یقه', value: 'اسکی دولایه نرم' },
      { label: 'مناسب فصل', value: 'پاییز و زمستان' },
    ],
    faqs: [],
  },
  {
    id: 'nella-leather-blazer',
    title: 'کت چرم بلیزر کژوال زنانه نلا مدل Classic',
    englishModel: 'NELLA Classic Leather Blazer',
    brandName: 'NELLA',
    categoryId: 'jackets',
    categoryLabel: 'کت چرم',
    image: leatherBlazerSvg,
    gallery: [leatherBlazerSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'کت بلیزر چرم مصنوعی با برش کلاسیک، دکمه‌های لاکی هم‌رنگ و جیب‌های فیلتابی.',
    fullDescription:
      'کت بلیزر Classic تلفیقی از برش نیمه‌رسمی و بافت چرم مات است که هم با کراپ و شلوار جین و هم روی بافت یقه اسکی جلوه‌ای شیک و امروزی می‌سازد.',
    variants: [
      {
        id: 'blazer-espresso-1',
        label: 'قهوه‌ای تیره · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#362C25',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 2950000,
        stock: 5,
        image: leatherBlazerSvg,
      },
      {
        id: 'blazer-espresso-2',
        label: 'قهوه‌ای تیره · سایز ۲ (۴۲ تا ۴۴)',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#362C25',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۲ (۴۲ تا ۴۴)',
        price: 2950000,
        stock: 3,
        image: leatherBlazerSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم مصنوعی درجه یک با آستر کامل' },
      { label: 'قواره', value: 'نرمال فیت با اپل ظریف سرشانه' },
      { label: 'مناسب فصل', value: 'پاییز و بهار' },
    ],
    faqs: [],
  },
  {
    id: 'nella-vest-knit',
    title: 'وست بافت جلیقه‌ای دخترانه نلا مدل Ivy',
    englishModel: 'NELLA Ivy Knit Vest',
    brandName: 'NELLA',
    categoryId: 'vests',
    categoryLabel: 'وست',
    image: vestKnitSvg,
    gallery: [vestKnitSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'جلیقه بافت یقه هفت با طرح هندسی لوزی و نوار ظریف یقه، مناسب استایل دانشجویی و کژوال.',
    fullDescription:
      'وست بافت Ivy به‌راحتی روی شومیز سفید، کراپ آستین‌بلند یا تیشرت لانگ پوشیده می‌شود و ترکیب رنگی خنثی و گرم آن با اکثر شلوارهای جین و کتان هماهنگ است.',
    variants: [
      {
        id: 'ivy-sand-free',
        label: 'کرم شنی · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'کرم شنی',
        colorHex: '#D8C8B4',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (۳۶ تا ۴۲)',
        price: 890000,
        originalPrice: 1050000,
        stock: 16,
        image: vestKnitSvg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'نخ و اکرلیک نرم با حاشیه کشباف' },
      { label: 'نوع یقه', value: 'یقه هفت (V-Neck) با نوار متضاد' },
      { label: 'مناسب فصل', value: 'پاییز و بهار' },
    ],
    faqs: [],
  },
  {
    id: 'nella-crop-hoodie',
    title: 'هودی کراپ زیپ‌دار اسپرت دخترانه نلا مدل Street',
    englishModel: 'NELLA Street Crop Hoodie',
    brandName: 'NELLA',
    categoryId: 'crop',
    categoryLabel: 'کراپ',
    image: cropHoodieSvg,
    gallery: [cropHoodieSvg],
    hasVariants: true,
    shortDescription:
      'هودی کراپ زیپ‌دار با قد کوتاه، سرآستین کشباف و پارچه دورس سبک مناسب استایل اسپرت و باشگاه.',
    fullDescription:
      'هودی کراپ Street ترکیبی از راحتی دورس و فرم ترندی قد کوتاه است که همراه با شلوار جاگر یا مام‌فیت استایلی اسپرت و جوان‌پسند می‌سازد.',
    variants: [
      {
        id: 'street-sage-sm',
        label: 'سبز سدری · سایز S/M (۳۴ تا ۳۸)',
        colorName: 'سبز سدری',
        colorHex: '#6D7B6C',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (۳۴ تا ۳۸)',
        price: 980000,
        originalPrice: 1150000,
        stock: 12,
        image: cropHoodieSvg,
      },
      {
        id: 'street-sage-ml',
        label: 'سبز سدری · سایز M/L (۳۸ تا ۴۲)',
        colorName: 'سبز سدری',
        colorHex: '#6D7B6C',
        optionGroupLabel: 'سایز',
        optionValue: 'M / L (۳۸ تا ۴۲)',
        price: 980000,
        stock: 8,
        image: cropHoodieSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس دونخ پنبه سبک و تنفس‌پذیر' },
      { label: 'قواره', value: 'کراپ آزاد با زیپ سراسری' },
      { label: 'مناسب فصل', value: 'بهار، پاییز و استایل ورزشی' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
