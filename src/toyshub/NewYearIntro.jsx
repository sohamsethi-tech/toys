import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { emitSparkles } from './christmasData';
import { playGiftPop } from './festiveAudio';

export default function NewYearIntro({ onComplete }) {
  const rootRef = useRef(null);
  const [closing, setClosing] = useState(false);

  const dismiss = () => {
    if (closing) return;
    setClosing(true);
    emitSparkles(window.innerWidth * 0.5, window.innerHeight * 0.5, 24);
    playGiftPop();
    const el = rootRef.current;
    if (el) {
      gsap.to(el, {
        yPercent: -100,
        duration: 0.7,
        ease: 'power3.inOut',
        onComplete: () => onComplete?.(),
      });
    } else {
      onComplete?.();
    }
  };

  useEffect(() => {
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.from('.ny-curtain-kicker', { y: 18, opacity: 0, duration: 0.55, ease: 'power3.out' });
        gsap.from('.ny-curtain-word', {
          yPercent: 110,
          opacity: 0,
          stagger: 0.1,
          duration: 0.75,
          ease: 'power4.out',
          delay: 0.1,
        });
        gsap.from('.ny-curtain-cta', { y: 14, opacity: 0, duration: 0.5, delay: 0.45, ease: 'power2.out' });
      }
    }, rootRef);

    const autoTimer = window.setTimeout(() => {
      if (rootRef.current) {
        setClosing(true);
        gsap.to(rootRef.current, {
          yPercent: -100,
          duration: 0.7,
          ease: 'power3.inOut',
          onComplete: () => onComplete?.(),
        });
      }
    }, reduced ? 400 : 2800);

    return () => {
      document.body.style.overflow = oldOverflow;
      window.clearTimeout(autoTimer);
      ctx.revert();
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="ny-curtain-splash"
      role="dialog"
      aria-modal="true"
      aria-label="Happy New Year 2027"
      onClick={dismiss}
    >
      <div className="ny-curtain-inner">
        <span className="ny-curtain-kicker">ToysHub Panipat · 2027</span>
        <h1 className="ny-curtain-title">
          <span className="ny-curtain-mask">
            <span className="ny-curtain-word ny-curtain-script">Happy</span>
          </span>
          <span className="ny-curtain-mask">
            <span className="ny-curtain-word">New Year 2027</span>
          </span>
        </h1>
        <button
          type="button"
          className="ny-curtain-cta"
          onClick={(e) => {
            e.stopPropagation();
            dismiss();
          }}
        >
          Enter ToysHub →
        </button>
      </div>
    </div>
  );
}
