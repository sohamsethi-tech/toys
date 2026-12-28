import { PHONE } from '../data';
import { SHOP_URL } from './config';

export const WHATSAPP_URL = `https://wa.me/${PHONE}`;

export function emitSparkles(x, y, count = 18) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('toyshub-sparkle', {
      detail: { x, y, count },
    })
  );
}

export const WONDERS = [
  { id: 'intro', label: 'Burst 2027 Confetti', emoji: '🎉' },
  { id: 'bells', label: 'Play New Year Chimes', emoji: '🎵' },
  { id: 'squish', label: 'Squeeze Plush Toy', emoji: '🧸' },
  { id: 'gadget', label: 'Activate Toy Lab', emoji: '🎮' },
  { id: 'giftbox', label: 'Unwrap 2027 Gift', emoji: '🎁' },
];

export const CHIME_NOTES = [
  { note: 'C', color: '#0284c7', label: '2' },
  { note: 'D', color: '#38bdf8', label: '0' },
  { note: 'E', color: '#0ea5e9', label: '2' },
  { note: 'F', color: '#7dd3fc', label: '7' },
  { note: 'G', color: '#0284c7', label: '✦' },
  { note: 'A', color: '#38bdf8', label: '★' },
  { note: 'C6', color: '#fbbf24', label: '🎉' },
];

export const IMPORTED_SPOTS = [
  {
    id: 1,
    x: '24%',
    y: '38%',
    title: 'Pick #1 · Korean Cute Finds',
    tag: 'Imported Hit',
    desc: 'Pastel slings, kawaii mini totes & adorable collectibles kids love.',
    cta: 'Shop Korean Picks',
    href: SHOP_URL,
  },
  {
    id: 2,
    x: '44%',
    y: '54%',
    title: 'Pick #2 · Magnetic & STEM',
    tag: 'Brain Builder',
    desc: 'MagPad drawing boards, magnetic tiles & screen-free playtime.',
    cta: 'Explore STEM Toys',
    href: SHOP_URL,
  },
  {
    id: 3,
    x: '64%',
    y: '42%',
    title: 'Pick #3 · ₹99 Pocket Treasures',
    tag: 'Best Value',
    desc: 'Writing tabs, silicone pouches, shiny sticker packs & surprise treats.',
    cta: 'Peek ₹99 Store',
    href: SHOP_URL,
  },
  {
    id: 4,
    x: '76%',
    y: '62%',
    title: 'Pick #4 · 2027 Gift Hampers',
    tag: 'Gift Wrapped',
    desc: 'Curated New Year gift boxes wrapped with ribbon & zero stress.',
    cta: 'Explore Hampers',
    href: SHOP_URL,
  },
];

export const GIFT_FINDER_MOODS = [
  {
    id: 'budget',
    label: 'Under ₹99',
    emoji: '💸',
    badge: '₹99 Store Magic',
    pick: 'Writing Tab + Sticker Surprise Pack',
    price: '₹99 each',
    why: 'Perfect party favours & return gifts with free gift wrapping.',
    img: '/images/gifts.jpg',
    href: SHOP_URL,
  },
  {
    id: 'plush',
    label: 'Soft Plush',
    emoji: '🧸',
    badge: 'Cuddle Pick',
    pick: 'Ultra-Soft Squishy Plush Pals',
    price: 'From ₹399',
    why: 'Cloud-soft, slow-rise squishy pals made for big smiles in 2027.',
    img: '/images/squishy.jpg',
    href: SHOP_URL,
  },
  {
    id: 'gadgets',
    label: 'Kids Gadgets',
    emoji: '🎮',
    badge: 'Top Trending',
    pick: 'Interactive Cameras, Drones & LED Toys',
    price: 'From ₹699',
    why: 'Buttons to press, lights to glow, and gadgets that spark curiosity.',
    img: '/images/hero.jpg',
    href: SHOP_URL,
  },
  {
    id: 'imported',
    label: 'Imported Cute',
    emoji: '✨',
    badge: 'Global Selection',
    pick: 'Korean Aesthetic Bags & Imported Stationery',
    price: 'From ₹549',
    why: 'Stand-out imported finds you do not see in every ordinary shop.',
    img: '/images/imported.jpg',
    href: '#imported',
  },
  {
    id: 'hamper',
    label: 'Grand Hamper',
    emoji: '🎁',
    badge: 'Custom Wrapped',
    pick: 'ToysHub Custom 2027 Gift Box',
    price: '₹1,199+',
    why: 'Handpicked toys, treats & ribbons — custom-packed for your kid.',
    img: '/images/gifts.jpg',
    href: SHOP_URL,
  },
];

export const PERK_BOXES = [
  {
    day: '01',
    color: '#0284c7',
    ribbon: '#bae6fd',
    title: 'Free Gift Wrapping',
    text: 'Every gift leaves ToysHub dressed in crisp wrap & ribbon — at zero extra cost.',
    badge: 'Included Free',
  },
  {
    day: '02',
    color: '#0c4a6e',
    ribbon: '#7dd3fc',
    title: '₹99 Surprise Store',
    text: 'Fun return gifts & pocket toys without breaking the bank — doodle tabs, pouches & more.',
    badge: 'Value Hits',
  },
  {
    day: '03',
    color: '#0369a1',
    ribbon: '#fde68a',
    title: 'Wednesday Free Route',
    text: 'Free Wednesday route delivery across Panipat right to your doorstep.',
    badge: 'Free Shipping',
  },
  {
    day: '04',
    color: '#075985',
    ribbon: '#bae6fd',
    title: 'Price Match Promise',
    text: 'Premium quality toys at honest Panipat prices — zero guesswork, pure smiles.',
    badge: 'Best Value',
  },
  {
    day: '05',
    color: '#0ea5e9',
    ribbon: '#ffffff',
    title: 'Custom Party Hampers',
    text: 'Tell us the child’s age & budget on WhatsApp and we build a custom 2027 box.',
    badge: 'Tailor-Made',
  },
  {
    day: '06',
    color: '#1e3a5f',
    ribbon: '#7dd3fc',
    title: 'Call / WhatsApp Store',
    text: 'Need quick gift advice? Ping 74191-74197 directly for instant toy photos & options.',
    badge: '74191-74197',
  },
];

export const TOY_LAB_QUOTES = [
  'Ready for a playful 2027! 👋',
  'Press buttons, glow lights & explore!',
  'Top trending kids gadgets in Panipat!',
  'Free gift wrapping on every box!',
  'New year, brand new toys!',
];

export const FAIRY_COLORS = ['#38bdf8', '#7dd3fc', '#e0f2fe', '#0ea5e9', '#fde68a', '#bae6fd'];
