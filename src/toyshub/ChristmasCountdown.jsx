import { useEffect, useState } from 'react';

function getTimeLeft() {
  const now = new Date();
  const year = now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear();
  const target = new Date(year, 11, 25, 0, 0, 0);
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) {
    return { isChristmas: true, days: 0, hours: 0, mins: 0, secs: 0 };
  }

  return {
    isChristmas: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

export default function ChristmasCountdown() {
  const [left, setLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (left.isChristmas) {
    return (
      <div className="xmas-stamp-bar" aria-live="polite">
        <span className="stamp-wax">🎄</span>
        <div>
          <strong>It&apos;s Christmas Day!</strong>
          <small>ToysHub Panipat · Free Gift Wrapping</small>
        </div>
      </div>
    );
  }

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className="xmas-stamp-bar" aria-label="Christmas Countdown">
      <div className="countdown-digits">
        <span>
          <b>{pad(left.days)}</b>
          <small>d</small>
        </span>
        <i>:</i>
        <span>
          <b>{pad(left.hours)}</b>
          <small>h</small>
        </span>
        <i>:</i>
        <span>
          <b>{pad(left.mins)}</b>
          <small>m</small>
        </span>
        <i>:</i>
        <span>
          <b>{pad(left.secs)}</b>
          <small>s</small>
        </span>
      </div>
      <div className="stamp-copy">
        <strong>Until Christmas</strong>
        <small>ToysHub Panipat · Free Gift Wrap</small>
      </div>
    </div>
  );
}
