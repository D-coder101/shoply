import { Product } from "./types";
import bag from "@/public/images/products/bag.png";
import headphone from "@/public/images/products/headphone.png";
import headphone2 from "@/public/images/categories/headphone.png";
import shoe from "@/public/images/products/shoe.png";
import watch from "@/public/images/products/watch.png";
import ball from "@/public/images/categories/ball.png";
import chair from "@/public/images/categories/chair.png";
import perfume from "@/public/images/categories/perfume.png";
import shirt from "@/public/images/categories/shirt.png";
import wristwatch from "@/public/images/categories/watch.png";
import {
  FiFacebook,
  FiHeart,
  FiInstagram,
  FiPackage,
  FiYoutube,
} from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { TbTruckDelivery } from "react-icons/tb";
import { IoMdStopwatch } from "react-icons/io";
import { MdOutlinePayments, MdOutlineSettings } from "react-icons/md";
import { AiOutlineUser } from "react-icons/ai";
import { IoPersonOutline } from "react-icons/io5";
import { LuMapPin } from "react-icons/lu";

export const socials = [
  { icon: FiFacebook, link: "/" },
  { icon: FiYoutube, link: "/" },
  { icon: FiInstagram, link: "/" },
  { icon: FaXTwitter, link: "/" },
];

export const productTabs = [
  { label: "description", value: "desc" },
  { label: "specifications", value: "spec" },
  { label: "reviews", value: "review" },
];

export const benefits = [
  {
    icon: TbTruckDelivery,
    title: "Free Shipping",
    text: "On orders over N100k",
  },
  {
    icon: IoMdStopwatch,
    title: "Easy Returns",
    text: "Within 7 days",
  },
  {
    icon: MdOutlinePayments,
    title: "Secure Payment",
    text: "100% secure",
  },
];

export const bannerSlidesData = [
  {
    tag: "New season",
    btnText: "Shop Now",
    text1: "Premium quality. Unbeatable prices.",
    text2: "Shop smarter, live better.",
    styledText: "Style",
    title1: "Elevate Your",
    title2: "Today",
    img: shoe,
  },
  {
    tag: "Save 13%",
    btnText: "View Deal",
    text1: "Apple Watch Series 10",
    text2: "designed to keep you connected.",
    styledText: "Faster.",
    title1: "Smarter.",
    title2: "More powerful.",
    img: watch,
  },
  {
    tag: "Best seller",
    btnText: "Shop Audio",
    text1: "Sony WH-1000XM5",
    text2: "headphones for work, travel and play",
    styledText: "Up",
    title1: "Turn It",
    title2: "",
    img: headphone,
  },
  {
    tag: "Everyday essentials",
    btnText: "Shop Bags",
    text1: "Free shipping on orders over N100k.",
    text2: "Easy returns within 7 days.",
    styledText: "More,",
    title1: "Carry",
    title2: "Easily",
    img: bag,
  },
];

export const filters = [
  {
    title: "category",
    filterTypes: [
      { name: "electronics", count: 52 },
      { name: "fashion", count: 48 },
      { name: "home & living", count: 36 },
      { name: "beauty", count: 24 },
      { name: "sports", count: 20 },
      { name: "accessories", count: 18 },
    ],
  },
  {
    title: "price range",
    filterTypes: [
      { name: "N0 - N50k", count: null },
      { name: "N50k - N100k", count: null },
      { name: "N100k - N200k", count: null },
      { name: "N200k+", count: null },
    ],
  },
  {
    title: "brand",
    filterTypes: [
      { name: "nike", count: 32 },
      { name: "apple", count: 28 },
      { name: "samsung", count: 20 },
      { name: "others", count: 40 },
    ],
  },
];

export const pageNavLinks = [
  { label: "home", path: "/" },
  { label: "shop", path: "/shop" },
  { label: "categories", path: "/categories" },
  { label: "deals", path: "/deals" },
  { label: "about", path: "/about" },
  { label: "contact", path: "/contact" },
];

export const accountNavlinks = [
  {
    name: "profile",
    href: "/account/profile",
    icon: IoPersonOutline,
  },
  {
    name: "orders",
    href: "/account/orders",
    icon: FiPackage,
  },
  {
    name: "wishlist",
    href: "/account/wishlist",
    icon: FiHeart,
  },
  {
    name: "addresses",
    href: "/account/addresses",
    icon: LuMapPin,
  },
  {
    name: "payment methods",
    href: "/account/payment-methods",
    icon: MdOutlinePayments,
  },
  {
    name: "settings",
    href: "/account/settings",
    icon: MdOutlineSettings,
  },
];

export const categories = [
  { name: "electronics", imgSrc: headphone2, numProduct: 52 },
  { name: "fashion", imgSrc: shirt, numProduct: 48 },
  { name: "home & living", imgSrc: chair, numProduct: 36 },
  { name: "beauty", imgSrc: perfume, numProduct: 24 },
  { name: "sports", imgSrc: ball, numProduct: 20 },
  { name: "accessories", imgSrc: wristwatch, numProduct: 18 },
];

export const bannerData = [{ tag: "New season", imgSrc: bag }];

export const products: Product[] = [
  {
    id: "prod-001",
    slug: "airpods-pro-2",
    name: "AirPods Pro 2",
    description: "Premium wireless earbuds with active noise cancellation.",
    price: 320000,
    category: "electronics",
    brand: "Apple",
    image: "/images/products/airpod.png",
    rating: 4.8,
    reviewCount: 1200,
    stock: 35,
    featured: true,
    bestSeller: true,
    specifications: [
      { name: "Brand", value: "Apple" },
      { name: "Type", value: "Wireless earbuds" },
      { name: "Connectivity", value: "Bluetooth" },
    ],
  },
  {
    id: "prod-002",
    slug: "nike-air-force-1",
    name: "Nike Air Force 1",
    description: "Classic everyday sneakers with a timeless design.",
    price: 250000,
    category: "fashion",
    brand: "Nike",
    image: "/images/products/shoe.png",
    rating: 4.7,
    reviewCount: 980,
    stock: 20,
    featured: true,
    bestSeller: true,
    specifications: [
      { name: "Brand", value: "Nike" },
      { name: "Type", value: "Sneakers" },
      { name: "Colour", value: "White / Black" },
    ],
  },
  {
    id: "prod-003",
    slug: "apple-watch-series-10",
    name: "Apple Watch Series 10",
    description: "Smartwatch with health and fitness tracking.",
    price: 540000,
    originalPrice: 620000,
    category: "electronics",
    brand: "Apple",
    image: "/images/products/watch.png",
    rating: 4.8,
    reviewCount: 760,
    stock: 15,
    featured: true,
    bestSeller: true,
    specifications: [
      { name: "Brand", value: "Apple" },
      { name: "Display", value: "OLED" },
      { name: "Connectivity", value: "Bluetooth / Wi-Fi" },
    ],
  },
  {
    id: "prod-004",
    slug: "nike-backpack",
    name: "Nike Backpack",
    description: "Minimal everyday backpack with spacious storage.",
    price: 75000,
    category: "accessories",
    brand: "Nike",
    image: "/images/products/bag.png",
    rating: 4.6,
    reviewCount: 420,
    stock: 40,
    featured: true,
    bestSeller: true,
    specifications: [
      { name: "Brand", value: "Nike" },
      { name: "Type", value: "Backpack" },
      { name: "Colour", value: "Black" },
    ],
  },
  {
    id: "prod-005",
    slug: "sony-wh-1000xm5",
    name: "Sony WH-1000XM5",
    description: "Wireless over-ear noise-cancelling headphones.",
    price: 480000,
    category: "electronics",
    brand: "Sony",
    image: "/images/products/headphone.png",
    rating: 4.7,
    reviewCount: 820,
    stock: 12,
    featured: true,
    bestSeller: false,
    specifications: [
      { name: "Brand", value: "Sony" },
      { name: "Type", value: "Over-ear headphones" },
      { name: "Connectivity", value: "Bluetooth" },
    ],
  },
  {
    id: "prod-006",
    slug: "playstation-5-slim",
    name: "PlayStation 5 Slim",
    description: "Next-generation gaming console.",
    price: 620000,
    category: "electronics",
    brand: "Sony",
    image: "/images/products/ps5.png",
    rating: 4.8,
    reviewCount: 540,
    stock: 8,
    featured: true,
    bestSeller: false,
    specifications: [
      { name: "Brand", value: "Sony" },
      { name: "Type", value: "Gaming console" },
      { name: "Edition", value: "Slim" },
    ],
  },
  {
    id: "prod-007",
    slug: "iphone-16",
    name: "iPhone 16",
    description: "Apple smartphone with advanced camera capabilities.",
    price: 1250000,
    category: "electronics",
    brand: "Apple",
    image: "/images/products/iphone.png",
    rating: 4.8,
    reviewCount: 1100,
    stock: 10,
    featured: true,
    bestSeller: false,
    specifications: [
      { name: "Brand", value: "Apple" },
      { name: "Type", value: "Smartphone" },
      { name: "Storage", value: "128GB" },
    ],
  },
  {
    id: "prod-008",
    slug: "jbl-flip-6",
    name: "JBL Flip 6",
    description: "Portable Bluetooth speaker with powerful sound.",
    price: 220000,
    category: "electronics",
    brand: "JBL",
    image: "/images/products/speaker.png",
    rating: 4.7,
    reviewCount: 310,
    stock: 25,
    featured: true,
    bestSeller: false,
    specifications: [
      { name: "Brand", value: "JBL" },
      { name: "Type", value: "Bluetooth speaker" },
      { name: "Colour", value: "Black" },
    ],
  },
];
