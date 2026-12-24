import { useEffect, useRef, useState } from 'react';
import { LINKS, HERO, SHOWCASES } from './config';
import ImportedToysPage from './ImportedToys';
import './toyshub.css';

const Photo = ({ src, focus, eager }) => (
  <img src={src} alt="" style={{ objectPosition: focus }} loading={eager ? 'eager' : 'lazy'}
    onError={e => { e.currentTarget.hidden = true; }} />
);

export default function ToysHub() {
  const root = useRef(null), menu = useRef(null);
  const [isImportedPage, setIsImportedPage] = useState(() => window.location.hash === '#imported');

  useEffect(() => {
    const updatePage = () => setIsImportedPage(window.location.hash === '#imported');
    window.addEventListener('hashchange', updatePage);
    return () => window.removeEventListener('hashchange', updatePage);
  }, []);

  useEffect(() => {
    if (isImportedPage || !root.current) {
      if (isImportedPage) window.scrollTo(0, 0);
      return;
    }

    const io = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    root.current.querySelectorAll('.show').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [isImportedPage]);

  const move = e => {
    if (e.pointerType !== 'mouse') return;
    e.currentTarget.style.setProperty('--x', (e.clientX / window.innerWidth - 0.5).toFixed(3));
    e.currentTarget.style.setProperty('--y', (e.clientY / window.innerHeight - 0.5).toFixed(3));
  };
  const close = () => menu.current.close();

  if (isImportedPage) return <ImportedToysPage />;

  return (
    <div className="th" ref={root}>
      <section className="christmas-opening" id="christmas">
        <video
          className="christmas-card"
          src="/images/christmas-opening.mp4"
          poster="/images/christmas-card.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-label="Animated Merry Christmas Santa sleigh scene"
        />
        <div className="snowfall" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => <span key={i} />)}
        </div>
        <div className="christmas-copy">
          <span className="christmas-kicker"><i aria-hidden="true">✦</i> Season&apos;s Greetings <i aria-hidden="true">✦</i></span>
          <p className="christmas-small">A little wonder is coming</p>
          <h1>Merry<br /><em>Christmas</em></h1>
          <p className="christmas-line">The magic of play begins here.</p>
          <a className="christmas-enter" href="#home"><span>Enter ToysHub</span><b aria-hidden="true">↓</b></a>
        </div>
      </section>

      <header className="hero" id="home" onPointerMove={move}>
        <a className="fill media" href={LINKS.store} aria-label="Shop ToysHub"><Photo src={HERO.img} focus={HERO.focus} eager /></a>
        <div className="bar">
          <button onClick={() => menu.current.showModal()} aria-haspopup="dialog">Menu</button>
          <a className="btn" href={LINKS.store}>Shop Toys</a>
        </div>
        <div className="copy">
          <h1>TOYSHUB</h1>
          <p>A world of toys, made for play.</p>
          <a className="btn yellow" href={LINKS.store}>Explore Toys</a>
          <a className="scroll" href="#showcases">Scroll</a>
        </div>
      </header>

      <dialog ref={menu} className="menu" aria-label="Menu">
        <button onClick={close}>Close</button>
        <nav>
          <a href="#home" onClick={close}>Home</a>
          <a href="#showcases" onClick={close}>Toy Showcases</a>
          <a href="#collections" onClick={close}>Collections</a>
          <a href={LINKS.store}>Visit ToysHub</a>
        </nav>
      </dialog>

      <main id="showcases">
        {SHOWCASES.map((s, i) => (
          <a key={s.key} className={`show v${i % 3}`} href={LINKS[s.key]} style={{ '--c': s.colour }}>
            <span className={`media${s.key === 'gadgets' ? ' gadget-santa-media' : ''}`}>
              <Photo src={s.key === 'imported' ? '/images/christmas-stockings.jpg' : s.img} focus={s.focus} />
              {s.key === 'gadgets' && (
                <span className="gadget-santa-greeting">
                  <span>Ho ho, hello! <span className="santa-wave" aria-hidden="true">👋</span></span>
                  <img src="/images/santa-hello.jpg" alt="" />
                </span>
              )}
            </span>
            <span className="info">
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h2>{s.title}</h2>
              <span>{s.text}</span>
              <span className="go">Explore Toys <b aria-hidden="true">↗</b></span>
            </span>
          </a>
        ))}
      </main>

      <section id="collections">
        <h2>Collections</h2>
        <div className="strip">
          {['gifts', 'squishy', 'gadgets'].map(k => {
            const s = SHOWCASES.find(x => x.key === k);
            return (
              <a key={k} href={LINKS[k]} style={{ '--c': s.colour }}>
                <span className="media"><Photo src={s.img} focus={s.focus} /></span>{s.title} ↗
              </a>
            );
          })}
        </div>
      </section>

      <footer>
        <a className="big" href={LINKS.store}>Visit ToysHub ↗</a>
        <a href={LINKS.store}>Shop Toys</a> <a href="#home">Back to top</a>
      </footer>
    </div>
  );
}
