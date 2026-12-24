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
  { id: 'lights', label: 'Star & Tree Lights', emoji: '⭐' },
  { id: 'bells', label: 'Tree Ornament Bells', emoji: '🔔' },
  { id: 'reindeer', label: 'Squeeze Rudolph', emoji: '🦌' },
  { id: 'santa', label: 'Greet Santa', emoji: '🎅' },
  { id: 'giftbox', label: 'Unwrap Tree Gift', emoji: '🎁' },
];

export const BELL_ORNAMENTS = [
  { note: 'C', color: '#d92638', label: 'J', x: '43%', y: '27%' },
  { note: 'D', color: '#f5b800', label: 'I', x: '56%', y: '28%' },
  { note: 'E', color: '#1f9d63', label: 'N', x: '38%', y: '37%' },
  { note: 'F', color: '#3b82f6', label: 'G', x: '50%', y: '36%' },
  { note: 'G', color: '#e63946', label: 'L', x: '62%', y: '37%' },
  { note: 'A', color: '#ffd166', label: 'E', x: '44%', y: '48%' },
  { note: 'C6', color: '#10b981', label: '🎄', x: '56%', y: '49%' },
];

// Fairy LED lights draped along the real Nordmann fir branches
export const TREE_LEDS = [
  { x: '47%', y: '19%' },
  { x: '53%', y: '21%' },
  { x: '44%', y: '24%' },
  { x: '51%', y: '25%' },
  { x: '40%', y: '31%' },
  { x: '47%', y: '32%' },
  { x: '55%', y: '31%' },
  { x: '60%', y: '33%' },
  { x: '35%', y: '40%' },
  { x: '43%', y: '42%' },
  { x: '52%', y: '41%' },
  { x: '61%', y: '42%' },
  { x: '66%', y: '45%' },
  { x: '31%', y: '51%' },
  { x: '39%', y: '53%' },
  { x: '49%', y: '54%' },
  { x: '59%', y: '53%' },
  { x: '68%', y: '54%' },
  { x: '29%', y: '62%' },
  { x: '38%', y: '64%' },
  { x: '48%', y: '65%' },
  { x: '58%', y: '64%' },
  { x: '67%', y: '63%' },
  { x: '32%', y: '73%' },
  { x: '44%', y: '74%' },
  { x: '56%', y: '74%' },
  { x: '68%', y: '72%' },
];

export const LIGHT_PALETTES = {
  gold: ['#ffd98a', '#fff1cf', '#f3b963', '#ffe5b0'],
  candy: ['#c93b42', '#fff7eb', '#d94d54', '#e6c278'],
  aurora: ['#7fb7a4', '#d9c39e', '#b8cbb8', '#f5e6cc'],
  party: ['#d4524e', '#e8b954', '#4d8a6c', '#b0485c'],
};

export const DECORATE_PALETTE = [
  { id: 'teddy', emoji: '🧸', label: 'Teddy' },
  { id: 'gift', emoji: '🎁', label: 'Mini Gift' },
  { id: 'candy', emoji: '🍭', label: 'Candy' },
  { id: 'star', emoji: '⭐', label: 'Star' },
  { id: 'bell', emoji: '🔔', label: 'Bell' },
  { id: 'bow', emoji: '🎀', label: 'Ribbon' },
];

export const STOCKING_SPOTS = [
  {
    id: 1,
    x: '27%',
    y: '66%',
    title: 'Stocking #1 · Korean Cute Finds',
    tag: 'Imported Hit',
    desc: 'Pastel slings, kawaii mini totes & adorable collectibles kids love.',
    cta: 'Shop Korean Picks',
    href: SHOP_URL,
  },
  {
    id: 2,
    x: '35%',
    y: '69%',
    title: 'Stocking #2 · Magnetic & STEM',
    tag: 'Brain Builder',
    desc: 'MagPad drawing boards, magnetic tiles & screen-free holiday play.',
    cta: 'Explore STEM Toys',
    href: SHOP_URL,
  },
  {
    id: 3,
    x: '43%',
    y: '69%',
    title: 'Stocking #3 · ₹99 Stocking Stuffers',
    tag: 'Pocket Joy',
    desc: 'Writing tabs, silicone pouches, shiny sticker packs & surprise treats.',
    cta: 'Peek ₹99 Store',
    href: SHOP_URL,
  },
  {
    id: 4,
    x: '51%',
    y: '66%',
    title: 'Stocking #4 · Festive Hampers',
    tag: 'Gift Wrapped',
    desc: 'Curated Christmas gift boxes wrapped with gold ribbon & zero stress.',
    cta: 'Explore Hampers',
    href: SHOP_URL,
  },
];

export const TREE_TOY_ITEMS = [
  { id: 'reindeer', label: 'Squishy Reindeer', emoji: '🦌' },
  { id: 'pug', label: 'Dress-Up Pug', emoji: '🐶' },
  { id: 'gadgets', label: 'Kids Gadgets', emoji: '📸' },
  { id: 'stockings', label: '4 Stockings', emoji: '🧦' },
  { id: 'santa', label: 'Waving Santa', emoji: '🎅' },
  { id: 'gift', label: 'Under-Tree Gift', emoji: '🎁' },
  { id: 'train', label: 'Toy Express', emoji: '🚂' },
];

export const GIFT_FINDER_MOODS = [
  {
    id: 'budget',
    label: 'Under ₹99',
    emoji: '💸',
    badge: '₹99 Store Magic',
    pick: 'Writing Tab + Sticker Surprise Pack',
    price: '₹99 each',
    why: 'Perfect Secret Santa & stocking fillers with free gift wrapping.',
    img: '/images/gifts.jpg',
    href: SHOP_URL,
  },
  {
    id: 'plush',
    label: 'Cozy Plush',
    emoji: '🦌',
    badge: 'Winter Cuddle',
    pick: 'Squishy Holiday Reindeer & Plushies',
    price: 'From ₹399',
    why: 'Ultra-soft, slow-rise squishy pals made for warm Christmas hugs.',
    img: '/images/squishy.jpg',
    href: SHOP_URL,
  },
  {
    id: 'gadgets',
    label: 'Kids Gadgets',
    emoji: '🎮',
    badge: 'Santa Tested',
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
    img: '/images/christmas-stockings.jpg',
    href: '#imported',
  },
  {
    id: 'hamper',
    label: 'Grand Hamper',
    emoji: '🎁',
    badge: 'Custom Wrapped',
    pick: 'ToysHub Custom Christmas Gift Box',
    price: '₹1,199+',
    why: 'Handpicked toys, treats & festive ribbons — custom-packed for your kid.',
    img: '/images/gifts.jpg',
    href: SHOP_URL,
  },
];

export const ADVENT_BOXES = [
  {
    day: '01',
    color: '#c92a2a',
    ribbon: '#ffd43b',
    title: 'Free Gift Wrapping',
    text: 'Every Christmas gift leaves ToysHub dressed in crisp holiday wrap & ribbon — at zero extra cost.',
    badge: 'Included Free',
  },
  {
    day: '02',
    color: '#0f5c43',
    ribbon: '#ffe066',
    title: '₹99 Stocking Stuffers',
    text: 'Fill every stocking without breaking the bank — doodle tabs, pouches & fun pocket toys.',
    badge: 'Value Hits',
  },
  {
    day: '03',
    color: '#1b3b6f',
    ribbon: '#ff8787',
    title: 'Wednesday Free Route',
    text: 'Free Wednesday route delivery across Panipat so Santa’s sleigh arrives right on time.',
    badge: 'Free Shipping',
  },
  {
    day: '04',
    color: '#9c2c44',
    ribbon: '#ffd43b',
    title: 'Price Match Promise',
    text: 'Premium quality toys at honest Panipat prices — spot a better match and we beat the stress.',
    badge: 'Best Value',
  },
  {
    day: '05',
    color: '#1d4d4f',
    ribbon: '#ffbe0b',
    title: 'Custom Party Hampers',
    text: 'Tell us the child’s age & budget on WhatsApp and our elves build a custom festive box.',
    badge: 'Tailor-Made',
  },
  {
    day: '06',
    color: '#7c2d12',
    ribbon: '#fde047',
    title: 'Call / WhatsApp Elves',
    text: 'Need quick gift advice? Ping 74191-74197 directly for instant toy photos & recommendations.',
    badge: '74191-74197',
  },
];

export const SANTA_QUOTES = [
  'Ho ho, hello! Ready to play?',
  'Every toy on this tree is Elf-tested!',
  'Tap Rudolph on the branch to squish!',
  'Free gift wrap on every ToysHub box!',
  'Tap the gifts on the velvet tree skirt!',
];

export const FAIRY_COLORS = ['#ffe0a3', '#c83e43', '#f4c574', '#fff3d6', '#3d7d63', '#d97852'];
