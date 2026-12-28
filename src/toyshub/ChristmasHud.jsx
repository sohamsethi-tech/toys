import { Volume2, VolumeX, Menu, X } from 'lucide-react';
import { WHATSAPP_URL, emitSparkles } from './christmasData';
import { SHOP_URL } from './config';
import { playJingleCarol, playSwitchClick } from './festiveAudio';

export default function ChristmasHud({
  soundOn,
  onToggleSound,
  onOpenMenu,
  showRewardBanner,
  onDismissReward,
}) {
  return (
    <>
      <header className="th-clean-nav" aria-label="Main navigation">
        <div className="th-clean-nav-inner">
          <a className="th-nav-logo" href="#welcome" onClick={() => playSwitchClick()}>
            ToysHub
          </a>

          <nav className="th-nav-links" aria-label="Primary">
            <a href="#welcome" onClick={() => playSwitchClick()}>Home</a>
            <a href="#playground" onClick={() => playSwitchClick()}>Playground</a>
            <a href="#studio-3d" onClick={() => playSwitchClick()}>3D Studio</a>
            <a href="#showcases" onClick={() => playSwitchClick()}>Showcases</a>
            <a href="#collections" onClick={() => playSwitchClick()}>Collections</a>
          </nav>

          <div className="th-nav-actions">
            <button
              type="button"
              className="th-nav-icon-btn"
              onClick={onToggleSound}
              aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
              title={soundOn ? 'Mute sound' : 'Enable sound'}
            >
              {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
            </button>

            <a className="th-nav-cta" href={SHOP_URL}>
              Shop Toys ↗
            </a>

            <button
              type="button"
              className="th-nav-menu-btn"
              onClick={() => {
                playSwitchClick();
                onOpenMenu();
              }}
              aria-haspopup="dialog"
              aria-label="Open menu"
            >
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      {showRewardBanner && (
        <div className="magic-reward-banner" role="status">
          <div className="magic-reward-inner">
            <span className="magic-reward-badge">Happy New Year 2027</span>
            <p>
              Mention <strong>TOYSHUB 2027</strong> for complimentary{' '}
              <strong>Gift Wrapping</strong> on your order.
            </p>
            <div className="magic-reward-actions">
              <button
                type="button"
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  emitSparkles(r.left + r.width / 2, r.top, 28);
                  playJingleCarol();
                }}
              >
                Replay Chimes
              </button>
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  'Happy New Year 2027 ToysHub! I want help picking a gift!'
                )}`}
              >
                WhatsApp Store ↗
              </a>
              <button
                type="button"
                className="ghost"
                onClick={onDismissReward}
                aria-label="Dismiss banner"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
