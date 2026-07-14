import { NavLink } from "@/types";

export const navigationLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/categories" },
  { label: "New", href: "/new-arrivals" },
];

export const announcementText = "";

export const utilityBarLinks = [
  { label: "Free Shipping on Orders Over $75", href: "/shipping" },
  { label: "Track Order", href: "/track-order" },
  { label: "Help Center", href: "/faq" },
];

export const footerLinks = {
  shop: [
    { label: "Shop All", href: "/shop" },
    { label: "Collections", href: "/categories" },
    { label: "Electronics", href: "/categories/electronics" },
    { label: "Kitchen", href: "/categories/kitchen" },
    { label: "Home", href: "/categories/home" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
  ],
  support: [
    { label: "Contact Us", href: "/contact" },
    { label: "Track Order", href: "/track-order" },
    { label: "FAQs", href: "/faq" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "Returns", href: "/returns" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
    { label: "About Us", href: "/about" },
  ],
  contact: [
    { label: "Email Us", href: "/contact" },
  ],
};

/** @deprecated — kept for any legacy imports */
export const marketplace = footerLinks.shop;
export const customerService = footerLinks.support;

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];
