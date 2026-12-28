import { useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { SHOP_URL } from './config';
import { IMPORTED_SPOTS, WHATSAPP_URL, emitSparkles } from './christmasData';
import { playBellNote, playGiftPop } from './festiveAudio';

export default function ImportedToysPage({ soundEnabled, onToggleSound }) {
  const [activeId, setActiveId] = useState(1);
  const current = IMPORTED_SPOTS.find((s) => s.id === activeId) || IMPORTED_SPOTS[0];

  const selectSpot = (spot, e) => {
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 18);
    playBellNote(spot.id + 1);
    setActiveId(spot.id);
  };

  return (
    <main className="th ny-2027 imported-page">
      <div className="imported-topbar">
        <a className="imported-back" href="#showcases">
          ← Back to ToysHub
        </a>
        {onToggleSound && (
          <button
            type="button"
            className="th-pill-btn"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>
        )}
      </div>

      <div className="imported-detail">
        <div className="imported-detail-photo">
          <img
            src="/images/imported.jpg"
            alt="ToysHub imported toys and lifestyle collection"
          />
          {IMPORTED_SPOTS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              className={`stocking-pin${activeId === spot.id ? ' active' : ''}`}
              style={{ left: spot.x, top: spot.y }}
              onClick={(e) => selectSpot(spot, e)}
              aria-label={`Inspect ${spot.title}`}
            >
              <span>{spot.id}</span>
            </button>
          ))}
        </div>

        <div className="imported-detail-copy">
          <span className="imported-edition">
            <Sparkles size={14} /> 03 · New Year 2027 Imported Collection
          </span>
          <h1>Imported Items</h1>
          <p>Tap any pin to explore ToysHub&apos;s curated global picks for 2027.</p>

          <div className="imported-stocking-tabs" role="tablist" aria-label="Imported picks">
            {IMPORTED_SPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                role="tab"
                aria-selected={activeId === spot.id}
                className={activeId === spot.id ? 'active' : ''}
                onClick={(e) => selectSpot(spot, e)}
              >
                ✨ #{spot.id}
              </button>
            ))}
          </div>

          <div className="imported-spotlight-card" key={current.id}>
            <span className="stocking-peek-tag">{current.tag}</span>
            <h2>{current.title}</h2>
            <p>{current.desc}</p>
            <div className="imported-actions">
              <a
                className="btn yellow"
                href={current.href}
                onClick={() => playGiftPop()}
              >
                {current.cta} ↗
              </a>
              <a
                className="imported-wa-btn"
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  `Hi ToysHub! Show me items from "${current.title}"!`
                )}`}
              >
                Ask on WhatsApp ↗
              </a>
            </div>
          </div>

          <a className="imported-store-all" href={SHOP_URL}>
            Browse All Imported Toys on ToysHub ↗
          </a>
        </div>
      </div>
    </main>
  );
}
