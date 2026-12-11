import { Suspense, lazy, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS } from "../data";
import StageBoundary from "../three/StageBoundary";
import { STORY_FOCUS_END, STORY_FOCUS_START, smoothstep } from "../three/stage";
import heroToysImage from "../assets/hero-toys.jpg";
import heroKidsImage from "../assets/hero-kids.jpg";

const ToyStage = lazy(() => import("../three/ToyStage.jsx"));

gsap.registerPlugin(ScrollTrigger);

const featured = PRODUCTS.find((product) => product.id === 5);

export default function Journey({ go }) {
  const root = useRef(null);
  const wash = useRef(null);
  const hint = useRef(null);
  const progressRef = useRef(0);
  const introRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [chapter, setChapter] = useState(0);
  const [active, setActive] = useState(true);
  const [compact, setCompact] = useState(() => window.matchMedia("(max-width: 860px)").matches);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 860px)");
    const onChange = () => setCompact(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const node = root.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.02 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onMove = (event) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    introRef.current = 0;
    progressRef.current = 0;
    root.current?.style.setProperty("--story-focus", "0");
    const ctx = gsap.context(() => {
      gsap.to(introRef, { current: 1, duration: 1.45, ease: "power3.out" });
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "+=190%",
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          progressRef.current = progress;
          const focus = smoothstep(STORY_FOCUS_START, STORY_FOCUS_END, progress);
          root.current?.style.setProperty("--story-focus", String(focus));
          if (wash.current) wash.current.style.opacity = String(smoothstep(0.34, 0.82, progress));
          if (hint.current) {
            const opacity = 1 - Math.min(1, progress / 0.14);
            hint.current.style.opacity = String(opacity);
            hint.current.style.pointerEvents = opacity < 0.2 ? "none" : "auto";
          }
          const next = focus < 0.5 ? 0 : 1;
          setChapter((current) => (current === next ? current : next));
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="journey" id="home" ref={root} aria-label="Toys Hub introduction">
      <div className="journey-stage" aria-hidden="true">
        <StageBoundary
          fallback={<img className="journey-fallback" src={featured.img} alt="" />}
        >
          <Suspense fallback={<div className="stage-loader" role="status">Arranging the toys…</div>}>
            <ToyStage
              progressRef={progressRef}
              introRef={introRef}
              pointerRef={pointerRef}
              active={active}
              compact={compact}
            />
          </Suspense>
        </StageBoundary>
      </div>
      <div className="journey-vignette" aria-hidden="true" />
      <div className="journey-wash" ref={wash} aria-hidden="true" />
      <div className="journey-photos" aria-hidden="true">
        <img className="journey-photo journey-photo-left" src={heroToysImage} alt="" />
        <img className="journey-photo journey-photo-right" src={heroKidsImage} alt="" />
      </div>

      <div className="journey-ui">
        <div className={"journey-pane hero-copy" + (chapter === 0 ? " on" : "")} inert={chapter !== 0}>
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
          <div className="journey-cta">
            <a className="pill white" href="#shop" onClick={(event) => go(event, "#shop")}>
              Shop
            </a>
            <a className="pill aqua" href="#brands" onClick={(event) => go(event, "#brands")}>
              Brands
            </a>
          </div>
        </div>

        <div className={"journey-pane feature" + (chapter === 1 ? " on" : "")} inert={chapter !== 1}>
          <p className="eyebrow light">{featured.t || "Toys Hub"}</p>
          <h2>{featured.n}</h2>
          <p>{featured.d}</p>
          <div className="price-line">
            <strong>₹{featured.p}</strong>
            <s>₹{featured.m}</s>
          </div>
          <a className="pill pink" href={"#p-" + featured.id} onClick={(event) => go(event, "#p-" + featured.id)}>
            Discover
          </a>
        </div>
      </div>

      <button
        type="button"
        className="scroll-hint"
        ref={hint}
        onClick={() => window.scrollBy({ top: window.innerHeight * 0.72, behavior: "smooth" })}
      >
        Scroll to explore
        <span aria-hidden="true">↓</span>
      </button>
    </section>
  );
}
