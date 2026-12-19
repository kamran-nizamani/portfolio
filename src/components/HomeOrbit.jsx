// The same CSS frame positions these markings and the planet in both render modes.
export default function HomeOrbit() {
  return (
    <div className="home-orbit" aria-hidden="true">
      <svg viewBox="0 0 600 600" fill="none" focusable="false">
        <defs>
          <linearGradient id="orbit-ink" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#a8ffe4" stopOpacity="0" />
            <stop offset=".4" stopColor="#96f9eb" stopOpacity=".48" />
            <stop offset=".6" stopColor="#96f9eb" stopOpacity=".08" />
            <stop offset="1" stopColor="#cffdff" stopOpacity=".66" />
          </linearGradient>
        </defs>
        <g stroke="url(#orbit-ink)">
          <circle cx="300" cy="300" r="252" strokeWidth=".74" />
          <circle cx="300" cy="300" r="259" strokeDasharray=".9 7.23" strokeWidth="3" opacity=".7" />
          <circle cx="300" cy="300" r="280" strokeWidth=".5" strokeDasharray="98 42 35 95 158 300 120 68" />
        </g>
        <g className="home-orbit__marks" stroke="#bafff2" strokeWidth=".95" opacity=".63">
          {Array.from({ length: 24 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 15} 300 300)`} d={i % 3 ? 'M300 38v5' : 'M300 31v13'} />
          ))}
        </g>
        <g className="home-orbit__star">
          <circle cx="48" cy="300" r="10" stroke="#abffe6" opacity=".36" />
          <circle cx="48" cy="300" r="3" fill="#c3fff9" />
          <circle cx="552" cy="300" r="2" fill="#d4fff4" />
          <path d="M300 35l1.8 11L313 48l-11.2 1.8L300 61l-1.8-11.2L287 48l11.2-2z" fill="#dcfffc" />
        </g>
      </svg>
    </div>
  );
}
