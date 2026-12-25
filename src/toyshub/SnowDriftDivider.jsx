export default function SnowDriftDivider({ fill = '#fcf6ea', flip = false }) {
  return (
    <div className={`snow-drift-divider${flip ? ' flip' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1440 54" preserveAspectRatio="none">
        <path
          d="M0,32 C120,52 240,12 390,26 C540,40 660,6 810,22 C960,38 1110,14 1260,28 C1340,36 1400,20 1440,16 L1440,54 L0,54 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
