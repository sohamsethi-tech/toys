export const SHOP_URL = 'https://www.toyshubindia.com/';
// Change any value when you have a verified category URL.
export const LINKS = { store: SHOP_URL, squishy: SHOP_URL, gadgets: SHOP_URL, imported: '#imported', lunch: SHOP_URL, gifts: SHOP_URL };
// focus = CSS object-position, used to keep the subject in frame on narrow screens
export const HERO = { img: '/images/toyshub-studio-hero.jpg', focus: '68% 55%' };
export const SHOWCASES = [
  { key: 'squishy', title: 'Squishy Toys', text: 'Squeeze it, let go, watch it rise again.', colour: '#e8402f', focus: '50% 50%' },
  { key: 'gadgets', title: 'Kids Gadgets', text: 'Buttons to press and things to figure out.', colour: '#1746e0', focus: '50% 50%' },
  { key: 'imported', title: 'Imported Items', text: 'Play ideas that have travelled a long way.', colour: '#10111a', focus: '50% 50%' },
  { key: 'lunch', title: 'Lunchboxes & Sippers', text: 'Bright company for the school bag.', colour: '#f5b800', focus: '50% 50%' },
  { key: 'gifts', title: 'Gift Collection', text: 'For the moment the wrapping comes off.', colour: '#e8402f', focus: '50% 50%' },
].map(s => ({ ...s, img: `/images/${s.key}.jpg` }));
