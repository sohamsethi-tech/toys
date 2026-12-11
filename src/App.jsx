import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { PRODUCTS, CATEGORIES, PHONE } from "./data";
import Journey from "./components/Journey.jsx";
import { useHomeMotion } from "./hooks/useHomeMotion.js";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion.js";
import heroToysImage from "./assets/hero-toys.jpg";
import heroKidsImage from "./assets/hero-kids.jpg";

const ProductInspector = lazy(() => import("./three/ProductInspector.jsx"));

const byId = (id) => PRODUCTS.find((p) => p.id === Number(id));

const LAUNCHES = [
  { id: 5, logo: "play_lab", line: "Draw it. Wipe it. Draw it again!" },
  { id: 12, logo: "seoul_sling", line: "Carry the cute, every single day." },
  { id: 15, logo: "gift_edit", line: "Wrapped, ready, and full of surprises." },
  { id: 7, logo: "slide_track", line: "Little hands. Big giggles." },
];

const BRAND_TONES = ["#ffffff", "#c69eff", "#ffffff", "#c69eff", "#ffffff"];

const NEWS = [
  {
    title: "Wednesday route is rolling",
    copy: "Delhi, Sonipat and Karnal drop-offs stay free every Wednesday. No minimum order.",
  },
  {
    title: "Gift wrap on ₹99 picks",
    copy: "Sticker packs, pouches and the writing tab can leave the shop already wrapped.",
  },
  {
    title: "New room edit",
    copy: "Organisers, vanity sets and fold-flat cubes for bedrooms that actually get tidied.",
  },
];

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("thp_cart") || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

function Wordmark() {
  return (
    <span className="wordmark">
      <span>toys</span>
      <span>hub</span>
    </span>
  );
}

function IconSearch() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M16 16.5L20 20.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconBag() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6.5 8h11l-.8 11.2a1.5 1.5 0 0 1-1.5 1.3H8.8a1.5 1.5 0 0 1-1.5-1.3L6.5 8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M9 8V7.2A3 3 0 0 1 12 4a3 3 0 0 1 3 3.2V8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Wave({ fill = "#fff", flip = false }) {
  return (
    <div className={"wave" + (flip ? " flip" : "")} aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 115" preserveAspectRatio="none">
        <path
          fill={fill}
          d="M0,60.6l25-9.2c25-9.1,75-27.5,125-38.3S250-1.1,300,7.3c50,8.3,100,28.3,150,29.6,50,1.4,100-16,150-26.1,50-10.2,100-13.2,150-8.9,50,4.4,100,16,125,21.9l25,5.8v122H0V60.6Z"
        />
      </svg>
    </div>
  );
}

function Header({
  solid,
  count,
  onCart,
  onSearch,
  menuOpen,
  setMenuOpen,
  go,
}) {
  const left = [
    { href: "#about", label: "About us" },
    { href: "#brands", label: "Brands" },
    { href: "#where", label: "Where to buy" },
  ];
  const right = [
    { href: "#news", label: "News" },
    { href: "#support", label: "Customer support" },
  ];

  return (
    <header className={"site-header" + (solid ? " is-solid" : "") + (menuOpen ? " menu-open" : "")}>
      <div className="header-bar">
        <nav className="nav-cluster left" aria-label="Primary">
          {left.map((link) => (
            <a key={link.href} href={link.href} onClick={(event) => go(event, link.href)}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="logo-link" href="#home" aria-label="Toys Hub Panipat home" onClick={(event) => go(event, "#home")}>
          <Wordmark />
        </a>

        <div className="nav-cluster right">
          <nav aria-label="Secondary">
            {right.map((link) => (
              <a key={link.href} href={link.href} onClick={(event) => go(event, link.href)}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="pill pink" href="#contact" onClick={(event) => go(event, "#contact")}>
            Contact
          </a>
          <button type="button" className="icon-btn" aria-label="Search toys" onClick={onSearch}>
            <IconSearch />
          </button>
          <button type="button" className="icon-btn" aria-label="Open cart" onClick={onCart}>
            <IconBag />
            <b className="count">{count}</b>
          </button>
          <button
            type="button"
            className={"hamburger" + (menuOpen ? " on" : "")}
            aria-label="Menu toggle"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ open, go, close }) {
  const links = [
    ["#about", "About us"],
    ["#brands", "Brands"],
    ["#where", "Where to buy"],
    ["#news", "News"],
    ["#support", "Customer support"],
    ["#shop", "Shop"],
    ["#contact", "Contact"],
  ];
  return (
    <div className={"mobile-menu" + (open ? " on" : "")}>
      <nav>
        {links.map(([href, label]) => (
          <a
            key={href}
            href={href}
            onClick={(event) => {
              go(event, href);
              close();
            }}
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}

function SearchOverlay({ open, query, setQuery, onSubmit, onClose }) {
  if (!open) return null;
  return (
    <form
      className="search-overlay"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <input
        autoFocus
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search toys, bags, gifts…"
        aria-label="Search products"
      />
      <button type="submit" className="pill pink">
        Search
      </button>
      <button type="button" className="text-btn" onClick={onClose}>
        Close
      </button>
    </form>
  );
}

function Hero({ go }) {
  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-media hero-media-lg">
          <img
            src={heroToysImage}
            alt="Child playing with colourful toys"
          />
        </div>
        <div className="hero-copy">
          <h1>
            Fun
            <br />
            starts
            <br />
            here
          </h1>
          <p>
            Welcome to Toys Hub Panipat where every day is a creative adventure. Step into a world full of colour and
            possibility and let your imagination lead the way.
          </p>
          <div className="hero-cta">
            <a className="pill white" href="#shop" onClick={(event) => go(event, "#shop")}>
              Shop
            </a>
            <a className="pill aqua" href="#brands" onClick={(event) => go(event, "#brands")}>
              Brands
            </a>
          </div>
        </div>
        <div className="hero-media hero-media-sm">
          <img
            src={heroKidsImage}
            alt="Kids playing together"
          />
        </div>
      </div>
    </section>
  );
}

function Inspired({ go }) {
  const [sound, setSound] = useState(false);
  return (
    <section className="panel">
      <Wave fill="#ffffff" />
      <div className="panel-inner">
        <header className="intro" data-reveal>
          <h2>Inspired</h2>
          <p>
            Unlock new adventures. Be inspired to create, play, and see what’s possible with Toys Hub. Dive in and
            explore more today!
          </p>
          <div className="btn-row">
            <a className="pill white dark-text" href="#brands" onClick={(event) => go(event, "#brands")}>
              Brands
            </a>
            <a className="pill aqua dark-text" href="#contact" onClick={(event) => go(event, "#contact")}>
              Contact
            </a>
          </div>
        </header>

        <div className="video-stage">
          <img
            src="/images/inspired.jpg"
            alt="Kids creating and playing"
          />
          <div className="video-logo">
            <Wordmark />
          </div>
          <button type="button" className={"sound-btn" + (sound ? " on" : "")} onClick={() => setSound((value) => !value)}>
            {sound ? "Sound on" : "Play with sound"}
            <span className="speaker" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <path d="M8 18h8l10-8v28L16 30H8V18Z" fill="currentColor" />
                <path d="M32 18c3 3 3 9 0 12M36 14c5 5 5 15 0 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </button>
          {sound && <p className="sound-note">This preview uses a still from our own imagery. Tap again to hide the note.</p>}
        </div>
      </div>
    </section>
  );
}

function Launches({ index, setIndex, go }) {
  const launch = LAUNCHES[index];
  const product = byId(launch.id);
  const last = index === LAUNCHES.length - 1;

  return (
    <section className="launches" id="new">
      <div className="section-intro light">
        <h2>
          Turn up the <mark>fun!</mark>
        </h2>
        <p>Check out our latest launches, bursting with color, creativity, and inspiration!</p>
      </div>

      <div className="launch-frame" data-reveal>
        <article className="launch-card" key={product.id}>
          <div className="launch-media" style={{ background: product.bg }}>
            <div className="launch-logo">「{launch.logo}」</div>
            <span className="starburst">new</span>
            <Suspense fallback={<img src={product.img} alt={product.n} />}>
              <ProductInspector product={product} reactToScroll />
            </Suspense>
          </div>
          <div className="launch-copy">
            <h3>{product.n}</h3>
            <p>{product.d}</p>
            <p className="launch-line">{launch.line}</p>
            <div className="price-line">
              <strong>₹{product.p}</strong>
              <s>₹{product.m}</s>
            </div>
            <a className="pill pink" href={"#p-" + product.id} onClick={(event) => go(event, "#p-" + product.id)}>
              Discover
            </a>
          </div>
        </article>
        <button type="button" className="arrow prev" aria-label="Previous slide" disabled={index === 0} onClick={() => setIndex((value) => Math.max(0, value - 1))}>
          ‹
        </button>
        <button type="button" className="arrow next" aria-label="Next slide" disabled={last} onClick={() => setIndex((value) => Math.min(LAUNCHES.length - 1, value + 1))}>
          ›
        </button>
        <p className="slide-count">
          {index + 1} of {LAUNCHES.length}
        </p>
      </div>
    </section>
  );
}

function Brands({ go }) {
  const scroller = useRef(null);
  const brands = CATEGORIES.filter((category) => category.k !== "all");

  const scrollByCard = (direction) => {
    scroller.current?.scrollBy({ left: direction * 420, behavior: "smooth" });
  };

  return (
    <section className="brands" id="brand-row">
      <div className="section-intro" data-reveal>
        <h2>Brands</h2>
        <p>
          Explore our creative family of brands and discover worlds of fun with Toys Hub. Your next adventure in
          creativity starts here.
        </p>
      </div>
      <div className="brand-rail-wrap">
        <button type="button" className="arrow rail" aria-label="Previous brands" onClick={() => scrollByCard(-1)}>
          ‹
        </button>
        <div className="brand-rail" ref={scroller}>
          {brands.map((brand, index) => {
            const product = PRODUCTS.find((item) => item.c === brand.k);
            const tone = BRAND_TONES[index % BRAND_TONES.length];
            return (
              <article className="brand-card" key={brand.k}>
                <div className="brand-media">
                  <img src={product?.img} alt="" />
                </div>
                <div className="brand-body" style={{ "--tone": tone }}>
                  <svg className="brand-curve" viewBox="0 0 390 67" preserveAspectRatio="none" aria-hidden="true">
                    <path fill={tone} d="M390,67C344,26,274,0,195,0S46,26,0,67H390Z" />
                  </svg>
                  <h3>{brand.l}</h3>
                  <p>{brand.s || "Little prices, bright extras, and gift wrap on select picks."}</p>
                  <a className="pill white pink-text" href={"#shop-" + brand.k} onClick={(event) => go(event, "#shop-" + brand.k)}>
                    Discover
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        <button type="button" className="arrow rail next" aria-label="Next brands" onClick={() => scrollByCard(1)}>
          ›
        </button>
      </div>
      <div className="center-link">
        <a className="pill white dark-text" href="#brands" onClick={(event) => go(event, "#brands")}>
          See all brands
        </a>
      </div>
    </section>
  );
}

function Community() {
  const shots = PRODUCTS.slice(0, 7);
  return (
    <section className="community">
      <div className="section-intro" data-reveal>
        <h2 className="community-title">Connect with our community</h2>
        <a className="handle" href="https://www.instagram.com/toyshub_pnp/?hl=en" target="_blank" rel="noreferrer">
          @toyshub_pnp
        </a>
      </div>
      <div className="insta-row">
        {shots.map((product) => (
          <a
            key={product.id}
            className="insta-card"
            href="https://www.instagram.com/toyshub_pnp/?hl=en"
            target="_blank"
            rel="noreferrer"
          >
            <img src={product.img} alt={product.n} />
            <span>#toyshub</span>
          </a>
        ))}
      </div>
      <div className="social-row">
        <a href="https://www.instagram.com/toyshub_pnp/?hl=en" target="_blank" rel="noreferrer" aria-label="Follow Toys Hub on Instagram">
          Instagram
        </a>
        <a href="https://www.instagram.com/toyshub_pnp/?hl=en" target="_blank" rel="noreferrer" aria-label="Toys Hub on TikTok">
          TikTok
        </a>
        <a href="https://www.instagram.com/toyshub_pnp/?hl=en" target="_blank" rel="noreferrer" aria-label="Toys Hub on Facebook">
          Facebook
        </a>
        <a href="https://www.instagram.com/toyshub_pnp/?hl=en" target="_blank" rel="noreferrer" aria-label="Toys Hub on YouTube">
          YouTube
        </a>
      </div>
    </section>
  );
}

function Footer({ go }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }
    setStatus("You’re in. We’ll send drops, news, and ideas.");
    setEmail("");
  };

  const links = [
    ["#about", "About"],
    ["#brands", "Brands"],
    ["#where", "Where to buy"],
    ["#news", "News"],
    ["#support", "Client support"],
    ["#contact", "Contact"],
  ];

  return (
    <footer className="site-footer">
      <Wave fill="#9747ff" />
      <div className="footer-top">
        <div className="footer-brand">
          <a href="#home" aria-label="Toys Hub Panipat home" onClick={(event) => go(event, "#home")}>
            <Wordmark />
          </a>
          <p>
            Copyright © 2026 Toys Hub Panipat.
            <br />
            All Rights Reserved.
          </p>
        </div>
        <nav aria-label="Footer">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={(event) => go(event, href)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="footer-signup">
        <p className="signup-kicker">where the fun never stops...</p>
        <p>Sign up for surprise drops, fresh news, and creative inspo!</p>
        <form onSubmit={submit}>
          <label>
            <span className="sr-only">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email... *"
              aria-label="Email"
              required
            />
          </label>
          <button type="submit" aria-label="Sign up">
            →
          </button>
        </form>
        {status && <p className="form-status">{status}</p>}
      </div>
      <nav className="legal" aria-label="Legal">
        <a href="#terms" onClick={(event) => go(event, "#terms")}>
          Terms and conditions
        </a>
        <a href="#privacy" onClick={(event) => go(event, "#privacy")}>
          Privacy statement
        </a>
      </nav>
    </footer>
  );
}

function PageHero({ title, children }) {
  return (
    <section className="page-hero">
      <h1>{title}</h1>
      {children}
    </section>
  );
}

function AboutPage() {
  return (
    <PageHero title="About us">
      <p>
        Toys Hub Panipat has been picking playful, giftable things for families since 1995. We still pack orders by
        hand, wrap the ₹99 favourites, and run the Wednesday van ourselves.
      </p>
      <div className="stat-row">
        <div>
          <strong>1995</strong>
          <span>Open in Panipat</span>
        </div>
        <div>
          <strong>16</strong>
          <span>Pieces in the edit</span>
        </div>
        <div>
          <strong>Wed</strong>
          <span>Free local route</span>
        </div>
      </div>
    </PageHero>
  );
}

function BrandsPage({ go }) {
  const brands = CATEGORIES.filter((category) => category.k !== "all");
  return (
    <PageHero title="Brands">
      <p>Five edits, one counter. Jump into a brand and add the pieces you want.</p>
      <div className="page-grid">
        {brands.map((brand) => (
          <a key={brand.k} className="page-card" href={"#shop-" + brand.k} onClick={(event) => go(event, "#shop-" + brand.k)}>
            <span>{brand.e}</span>
            <h2>{brand.l}</h2>
            <p>{brand.s || "Budget-friendly extras with gift wrap on select lines."}</p>
          </a>
        ))}
      </div>
    </PageHero>
  );
}

function WherePage({ go }) {
  return (
    <PageHero title="Where to buy">
      <p>Order here and we confirm on WhatsApp. The Wednesday route covers Delhi, Sonipat and Karnal with free shipping.</p>
      <div className="city-row">
        <span>Delhi</span>
        <span>Sonipat</span>
        <span>Karnal</span>
        <span>Panipat counter</span>
      </div>
      <a className="pill pink" href="#shop" onClick={(event) => go(event, "#shop")}>
        Shop the edit
      </a>
    </PageHero>
  );
}

function NewsPage({ go }) {
  return (
    <PageHero title="News">
      <div className="page-grid">
        {NEWS.map((item) => (
          <article key={item.title} className="page-card">
            <h2>{item.title}</h2>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
      <a className="pill pink" href="#shop" onClick={(event) => go(event, "#shop")}>
        See what’s in stock
      </a>
    </PageHero>
  );
}

function SupportPage() {
  return (
    <PageHero title="Customer support">
      <p>Call and WhatsApp are open from 12 PM to 6 PM, every day. Send a note anytime and we reply within hours.</p>
      <div className="btn-row left">
        <a className="pill pink" href="tel:+917419174197">
          Call 74191-74197
        </a>
        <a className="pill aqua dark-text" href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer">
          WhatsApp us
        </a>
      </div>
    </PageHero>
  );
}

function ContactPage() {
  const [note, setNote] = useState("");
  const send = (event) => {
    event.preventDefault();
    const msg = note.trim() || "Hi Toys Hub Panipat, I have a question.";
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };
  return (
    <PageHero title="Contact">
      <p>Questions, custom hampers, or a Wednesday drop? Send it straight to the shop.</p>
      <form className="contact-form" onSubmit={send}>
        <label>
          Message
          <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={4} placeholder="Tell us what you need" />
        </label>
        <button type="submit" className="pill pink">
          Send on WhatsApp
        </button>
      </form>
    </PageHero>
  );
}

function LegalPage({ title, children }) {
  return (
    <PageHero title={title}>
      <div className="legal-copy">{children}</div>
    </PageHero>
  );
}

function Shop({ list, cat, setCat, onAdd, go }) {
  return (
    <section className="shop-page">
      <div className="section-intro">
        <h2>
          Turn up the <mark className="ink">fun!</mark>
        </h2>
        <p>Every piece in the current Toys Hub edit. Filter a brand or search from the header.</p>
      </div>
      <div className="chip-row" role="group" aria-label="Filter by category">
        {CATEGORIES.map((category) => (
          <button
            key={category.k}
            type="button"
            className={"chip" + (cat === category.k ? " active" : "")}
            onClick={() => setCat(category.k)}
          >
            {category.l}
          </button>
        ))}
      </div>
      <div className="product-grid">
        {list.length ? (
          list.map((product) => (
            <article className="product-card" key={product.id}>
              <a href={"#p-" + product.id} onClick={(event) => go(event, "#p-" + product.id)} className="product-shot">
                <img src={product.img} alt={product.n} />
                {product.t && <span className="mini-badge">{product.t}</span>}
              </a>
              <div className="product-meta">
                <h3>
                  <a href={"#p-" + product.id} onClick={(event) => go(event, "#p-" + product.id)}>
                    {product.n}
                  </a>
                </h3>
                <p>{product.d}</p>
                <div className="price-line">
                  <strong>₹{product.p}</strong>
                  <s>₹{product.m}</s>
                </div>
                <button type="button" className="pill pink" onClick={() => onAdd(product)}>
                  Add to cart
                </button>
              </div>
            </article>
          ))
        ) : (
          <p className="empty">No toys match that search. Try another word or choose All.</p>
        )}
      </div>
    </section>
  );
}

function ProductView({ product, onAdd, go }) {
  if (!product) {
    return (
      <PageHero title="That toy has moved">
        <a className="pill pink" href="#shop" onClick={(event) => go(event, "#shop")}>
          Back to the shop
        </a>
      </PageHero>
    );
  }
  return (
    <section className="product-view">
      <div className="launch-card static">
        <div className="launch-media" style={{ background: product.bg }}>
          <Suspense fallback={<img src={product.img} alt={product.n} />}>
            <ProductInspector product={product} />
          </Suspense>
        </div>
        <div className="launch-copy">
          <p className="eyebrow">{product.t || "Toys Hub"}</p>
          <h2>{product.n}</h2>
          <p>{product.d}</p>
          <div className="price-line">
            <strong>₹{product.p}</strong>
            <s>₹{product.m}</s>
          </div>
          <div className="btn-row left">
            <button type="button" className="pill pink" onClick={() => onAdd(product)}>
              Add to cart
            </button>
            <a className="pill white dark-text" href="#shop" onClick={(event) => go(event, "#shop")}>
              All toys
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CartDrawer({ open, close, cart, change }) {
  const rows = Object.keys(cart).map(byId).filter(Boolean);
  const total = rows.reduce((sum, product) => sum + product.p * cart[product.id], 0);

  const checkout = () => {
    if (!rows.length) return;
    const lines = rows.map((product) => `• ${product.n} x${cart[product.id]} = ₹${product.p * cart[product.id]}`);
    const msg = `Hi Toys Hub Panipat! I want to order:\n${lines.join("\n")}\nTotal: ₹${total}\nPlease confirm shipping and payment.`;
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <>
      <div className={"overlay" + (open ? " on" : "")} onClick={close} />
      <aside className={"cart-drawer" + (open ? " on" : "")} aria-label="Shopping cart" aria-hidden={!open}>
        <div className="drawer-head">
          <h2>Your cart</h2>
          <button type="button" onClick={close} aria-label="Close cart">
            ✕
          </button>
        </div>
        <div className="cart-items">
          {rows.length ? (
            rows.map((product) => (
              <div className="cart-row" key={product.id}>
                <img src={product.img} alt="" />
                <div>
                  <strong>{product.n}</strong>
                  <div className="qty">
                    <button type="button" onClick={() => change(product.id, -1)} aria-label="Decrease quantity">
                      −
                    </button>
                    <span>{cart[product.id]}</span>
                    <button type="button" onClick={() => change(product.id, 1)} aria-label="Increase quantity">
                      +
                    </button>
                  </div>
                </div>
                <b>₹{product.p * cart[product.id]}</b>
              </div>
            ))
          ) : (
            <p className="empty">Your cart is empty. Add something fun.</p>
          )}
        </div>
        <div className="drawer-total">
          <span>Total</span>
          <strong>₹{total}</strong>
        </div>
        <p className="drawer-note">Checkout sends the order on WhatsApp. We confirm shipping and payment there.</p>
        <button type="button" className="pill pink wide" onClick={checkout} disabled={!rows.length}>
          Order on WhatsApp
        </button>
      </aside>
    </>
  );
}

function readRoute() {
  const hash = window.location.hash || "#home";
  if (hash.startsWith("#p-")) return { view: "product", id: Number(hash.slice(3)), cat: "all" };
  if (hash.startsWith("#shop-")) return { view: "shop", id: null, cat: hash.slice(6) };
  if (hash === "#shop") return { view: "shop", id: null, cat: null };
  const views = ["home", "about", "brands", "where", "news", "support", "contact", "terms", "privacy"];
  const name = hash.slice(1);
  if (views.includes(name)) return { view: name, id: null, cat: null };
  return { view: "home", id: null, cat: null };
}

export default function App() {
  const initial = readRoute();
  const [cart, setCart] = useState(loadCart);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState(initial.cat || "all");
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [view, setView] = useState(initial.view);
  const [productId, setProductId] = useState(initial.id);
  const [launchIndex, setLaunchIndex] = useState(0);
  const [solid, setSolid] = useState(initial.view !== "home");
  const reducedMotion = usePrefersReducedMotion();
  useHomeMotion(view === "home" && !reducedMotion);

  useEffect(() => {
    try {
      localStorage.setItem("thp_cart", JSON.stringify(cart));
    } catch {
      // ignore storage failures
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, menuOpen]);

  useEffect(() => {
    const apply = () => {
      const route = readRoute();
      setView(route.view);
      setProductId(route.id);
      if (route.cat) setCat(route.cat);
      if (route.view === "shop" && route.cat === null && !window.location.hash.startsWith("#shop-")) {
        // keep the current filter when opening the plain shop hash
      }
      setMenuOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  useEffect(() => {
    const onScroll = () => setSolid(view !== "home" || window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [view]);

  const go = (event, hash) => {
    if (event?.metaKey || event?.ctrlKey || event?.shiftKey || event?.altKey || event?.button) return;
    event?.preventDefault();
    if (window.location.hash !== hash) window.location.hash = hash;
    else {
      const route = readRoute();
      setView(route.view);
      setProductId(route.id);
      if (route.cat) setCat(route.cat);
      window.scrollTo(0, 0);
    }
  };

  const change = (id, delta) => {
    setCart((current) => {
      const next = { ...current, [id]: (current[id] || 0) + delta };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  };

  const addToCart = (product) => {
    change(product.id, 1);
    setToast(`${product.n} added to cart`);
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (product) =>
        (cat === "all" || product.c === cat) &&
        (!q || `${product.n} ${product.d} ${product.c} ${product.t}`.toLowerCase().includes(q)),
    );
  }, [query, cat]);

  const count = Object.values(cart).reduce((sum, value) => sum + value, 0);

  const submitSearch = () => {
    setSearchOpen(false);
    setCat("all");
    go(null, "#shop");
  };

  return (
    <>
      <Header
        solid={solid}
        count={count}
        onCart={() => setOpen(true)}
        onSearch={() => setSearchOpen((value) => !value)}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        go={go}
      />
      <SearchOverlay
        open={searchOpen}
        query={query}
        setQuery={setQuery}
        onSubmit={submitSearch}
        onClose={() => setSearchOpen(false)}
      />
      <MobileMenu open={menuOpen} go={go} close={() => setMenuOpen(false)} />

      <main className={view === "home" ? "home" : "inner"}>
        {view === "home" && (
          <>
            <Hero go={go} />
            <Inspired go={go} />
            <Launches index={launchIndex} setIndex={setLaunchIndex} go={go} />
            <Brands go={go} />
            <Community />
          </>
        )}
        {view === "about" && <AboutPage />}
        {view === "brands" && <BrandsPage go={go} />}
        {view === "where" && <WherePage go={go} />}
        {view === "news" && <NewsPage go={go} />}
        {view === "support" && <SupportPage />}
        {view === "contact" && <ContactPage />}
        {view === "shop" && <Shop list={list} cat={cat} setCat={setCat} onAdd={addToCart} go={go} />}
        {view === "product" && <ProductView product={byId(productId)} onAdd={addToCart} go={go} />}
        {view === "terms" && (
          <LegalPage title="Terms and conditions">
            <p>Orders are confirmed on WhatsApp before payment. Prices are in rupees and can change when a piece sells through.</p>
            <p>Wednesday route shipping is free across Delhi, Sonipat and Karnal. Other locations ship pan-India at the rate we confirm with you.</p>
          </LegalPage>
        )}
        {view === "privacy" && (
          <LegalPage title="Privacy statement">
            <p>Newsletter emails stay with Toys Hub Panipat and are only used to share drops and shop news. Cart contents stay in this browser.</p>
            <p>WhatsApp messages are the order record. We don’t sell customer details.</p>
          </LegalPage>
        )}
      </main>

      <Footer go={go} />
      <button
        type="button"
        className={"to-top" + (solid ? " on" : "")}
        aria-label="Return to top of the page"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
      <CartDrawer open={open} close={() => setOpen(false)} cart={cart} change={change} />
      <div className={"toast" + (toast ? " on" : "")} role="status">
        {toast}
      </div>
    </>
  );
}
