import { Sparkles, Music, ArrowDown, PartyPopper } from 'lucide-react';
import { CHIME_NOTES, emitSparkles } from './christmasData';
import ChristmasCountdown from './ChristmasCountdown';
import InteractiveToyBuddy from './InteractiveToyBuddy';
import { playSwitchClick } from './festiveAudio';

export default function NewYearStage({
  activeBell,
  carolPlaying,
  onTapBell,
  onPlayCarol,
  onBurstCelebration,
  onReplayIntro,
  onCommandAction,
}) {
  return (
    <section className="ny-stage-hero" id="welcome">
      <div className="ny-stage-bg" aria-hidden="true">
        <span className="ny-stage-orb a" />
        <span className="ny-stage-orb b" />
      </div>

      <div className="ny-stage-grid">
        <div className="ny-stage-copy">
          <span className="ny-stage-kicker">
            <Sparkles size={14} /> ToysHub Panipat · New Year 2027 Special
          </span>

          <h1>
            <span className="ny-stage-script">Happy</span>
            <br />
            New Year <em>2027</em>
          </h1>

          <p className="ny-stage-sub">
            Step into a bright sky-blue world of toys, gadgets, plush pals &amp; gift-wrapped surprises made for big smiles in 2027.
          </p>

          <ChristmasCountdown />

          <div className="ny-stage-cta-row">
            <button
              type="button"
              className="ny-stage-btn primary"
              onClick={onBurstCelebration}
            >
              <PartyPopper size={17} />
              <span>Pop 2027 Confetti</span>
            </button>
            <a
              className="ny-stage-btn secondary"
              href="#home"
              onClick={() => playSwitchClick()}
            >
              <span>Explore ToysHub</span>
              <ArrowDown size={16} />
            </a>
            <button
              type="button"
              className="ny-stage-btn ghost"
              onClick={onReplayIntro}
            >
              Replay Intro
            </button>
          </div>
        </div>

        <div className="ny-stage-visual">
          <InteractiveToyBuddy onCommandAction={onCommandAction} />
        </div>
      </div>

      {/* Interactive New Year 2027 Musical Chimes Bar */}
      <div className="bell-garland-bar ny-chime-bar">
        <div className="bell-garland-label">
          <Music size={15} />
          <span>Tap chimes to play 2027 melody:</span>
        </div>
        <div className="bell-ornaments">
          {CHIME_NOTES.map((b, idx) => (
            <button
              key={b.note}
              type="button"
              className={`bell-ornament${activeBell === idx ? ' ringing' : ''}`}
              style={{ '--bell': b.color }}
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 16);
                onTapBell(idx, e);
              }}
              aria-label={`Play New Year chime ${b.note}`}
            >
              <span>{b.label}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className={`carol-btn${carolPlaying ? ' playing' : ''}`}
          onClick={onPlayCarol}
        >
          🎵 {carolPlaying ? 'Playing Chimes…' : 'Play Melody'}
        </button>
      </div>
    </section>
  );
}
