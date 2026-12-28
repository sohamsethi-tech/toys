import { useEffect, useState } from 'react';
import { emitSparkles } from './christmasData';
import { playGiftPop } from './festiveAudio';

const INTRO_DURATION_MS = 3200;

export default function NewYearIntro({ onComplete }) {
  const [closing, setClosing] = useState(false);

  const handleEnter = () => {
    if (closing) return;
    emitSparkles(window.innerWidth * 0.5, window.innerHeight * 0.5, 28);
    playGiftPop();
    setClosing(true);
    window.setTimeout(() => onComplete?.(), 550);
  };

  useEffect(() => {
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const autoTimer = window.setTimeout(() => {
      setClosing(true);
      window.setTimeout(() => onComplete?.(), 550);
    }, INTRO_DURATION_MS);

    return () => {
      document.body.style.overflow = oldOverflow;
      window.clearTimeout(autoTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`ny-intro-overlay ny-text-only${closing ? ' is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Happy New Year"
      onClick={handleEnter}
    >
      <div className="ny-intro-bg" aria-hidden="true">
        <span className="ny-orb orb-1" />
        <span className="ny-orb orb-2" />
        <span className="ny-orb orb-3" />
        <span className="ny-cloud c1" />
        <span className="ny-cloud c2" />
      </div>

      <div className="ny-minimal-splash">
        <h1 className="ny-minimal-title">
          <span className="ny-line-happy">Happy</span>
          <span className="ny-line-main">New Year</span>
        </h1>
      </div>
    </div>
  );
}
