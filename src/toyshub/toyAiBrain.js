import { GIFT_FINDER_MOODS } from './christmasData';

/**
 * Clean English conversational + recommendation engine for ToysHub AI Concierge.
 */
export function resolveToyAiIntent(rawText) {
  const raw = (rawText || '').trim();
  const q = raw.toLowerCase().replace(/[?!.,]+/g, ' ').replace(/\s+/g, ' ').trim();

  if (!q) {
    return {
      reply: 'Ask me anything — try "how are you", "gifts under ₹99", or "toy for a 5 year old".',
    };
  }

  // 1. Site Navigation Actions
  if (/\b(intro|replay|start again)\b/.test(q)) {
    return {
      action: 'replay',
      reply: 'Replaying the Happy New Year 2027 welcome screen!',
    };
  }

  if (/\b(showcase|showcases|collection|categories|all toys)\b/.test(q)) {
    return {
      action: 'scroll',
      arg: '#showcases',
      reply: 'Scrolling to our curated toy categories.',
    };
  }

  // 2. Conversational Small Talk
  if (/\b(how are you|how r u|how ru|hru|whats up|what s up|wassup|sup)\b/.test(q)) {
    return {
      reply: "I'm doing great, thank you! Wishing you a joyful 2027 — who are you shopping for today?",
    };
  }

  if (/^(hi|hii+|hello|hey+|good morning|good afternoon|good evening|hola)\b/.test(q)) {
    return {
      reply: 'Hello! Welcome to ToysHub Panipat. Tell me an age, budget, or toy type and I will find the best match!',
    };
  }

  if (/\b(who are you|what can you do|help|about)\b/.test(q)) {
    return {
      reply: 'I am the ToysHub AI Assistant. Ask me about gifts under ₹99, kids gadgets, soft plushies, imported finds, or store delivery!',
    };
  }

  if (/\b(thank|thanks|thanku|nice|awesome|cool|love|super|great|good)\b/.test(q)) {
    return {
      reply: "You're very welcome! Let me know if you'd like help picking a gift hamper.",
    };
  }

  if (/\b(bye|goodbye|see you)\b/.test(q)) {
    return {
      reply: 'Goodbye! Visit ToysHub Panipat or reach us anytime on WhatsApp at 74191-74197.',
    };
  }

  // 3. Age, Budget & Product Recommendations
  if (/\b(99|budget|cheap|pocket|return gift|favour|price|affordable)\b/.test(q)) {
    const pick = GIFT_FINDER_MOODS.find((m) => m.id === 'budget');
    return {
      gift: pick,
      reply: 'Our ₹99 Store is ideal for return gifts and pocket surprises — including Writing Tabs, Pouches & Sticker Packs with free gift wrapping.',
    };
  }

  if (/\b(baby|toddler|1 year|2 year|3 year|infant)\b/.test(q)) {
    const pick = GIFT_FINDER_MOODS.find((m) => m.id === 'plush');
    return {
      gift: pick,
      reply: 'For toddlers, our ultra-soft Squishy Plushies and colorful Slide Tracks are safe, gentle, and super fun.',
    };
  }

  if (/\b(car|rc|drone|gadget|robot|camera|5 year|6 year|7 year|8 year|9 year|10 year|boy)\b/.test(q)) {
    const pick = GIFT_FINDER_MOODS.find((m) => m.id === 'gadgets');
    return {
      gift: pick,
      reply: 'For this age group, our Kids Gadgets collection — Toy Cameras, LED Drones & RC Cars — is a bestseller!',
    };
  }

  if (/\b(soft|plush|teddy|bear|squish|squishy|cat|kitty|cow|cuddle)\b/.test(q)) {
    const pick = GIFT_FINDER_MOODS.find((m) => m.id === 'plush');
    return {
      gift: pick,
      reply: 'Our slow-rise Squishy Plush collection is cloud-soft and perfect for cozy cuddles.',
    };
  }

  if (/\b(import|imported|korean|bag|sling|tote|girl|school|lunch|sipper)\b/.test(q)) {
    const pick = GIFT_FINDER_MOODS.find((m) => m.id === 'imported');
    return {
      gift: pick,
      reply: 'Our Imported collection features Korean aesthetic bags, cute stationery, and unique global finds.',
    };
  }

  if (/\b(hamper|gift|birthday|present|box|wrap)\b/.test(q)) {
    const pick = GIFT_FINDER_MOODS.find((m) => m.id === 'hamper');
    return {
      gift: pick,
      waPrompt: raw,
      reply: 'We create custom Gift Hampers tailored to your budget and age group, complete with complimentary wrapping!',
    };
  }

  if (/\b(whatsapp|call|number|phone|panipat|address|location|store|shop|buy|order|delivery)\b/.test(q)) {
    return {
      waPrompt: raw,
      reply: 'ToysHub Panipat · Call or WhatsApp 74191-74197. We also offer free Wednesday route delivery across Panipat!',
    };
  }

  // 4. Clean English Fallback
  return {
    waPrompt: raw,
    reply: `I can connect you directly with our Panipat store team for "${raw}", or try asking about "under ₹99", "kids gadgets", or "soft plushies".`,
  };
}
