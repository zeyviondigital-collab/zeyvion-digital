/** Brilliant-cut sapphire drawn from flat facets, so it stays sharp and weighs almost nothing. */
const X = [20, 72, 124, 176, 228, 280];
const TABLE = [78, 114, 150, 186, 222];
const CROWN = 34;
const GIRDLE = 92;
const CULET = "150,262";

const facets: [string, string][] = [
  // crown
  [`${TABLE[0]},${CROWN} ${X[0]},${GIRDLE} ${X[1]},${GIRDLE}`, "#1c3fb0"],
  [`${TABLE[0]},${CROWN} ${X[1]},${GIRDLE} ${TABLE[1]},${CROWN}`, "#4f8dff"],
  [`${TABLE[1]},${CROWN} ${X[1]},${GIRDLE} ${X[2]},${GIRDLE}`, "#2a5be0"],
  [`${TABLE[1]},${CROWN} ${X[2]},${GIRDLE} ${TABLE[2]},${CROWN}`, "#9fe6ff"],
  [`${TABLE[2]},${CROWN} ${X[2]},${GIRDLE} ${X[3]},${GIRDLE}`, "#3f7bff"],
  [`${TABLE[2]},${CROWN} ${X[3]},${GIRDLE} ${TABLE[3]},${CROWN}`, "#29d9ff"],
  [`${TABLE[3]},${CROWN} ${X[3]},${GIRDLE} ${X[4]},${GIRDLE}`, "#3a49d6"],
  [`${TABLE[3]},${CROWN} ${X[4]},${GIRDLE} ${TABLE[4]},${CROWN}`, "#7b6bff"],
  [`${TABLE[4]},${CROWN} ${X[4]},${GIRDLE} ${X[5]},${GIRDLE}`, "#3b2aa8"],
  // pavilion
  [`${X[0]},${GIRDLE} ${X[1]},${GIRDLE} ${CULET}`, "#142a86"],
  [`${X[1]},${GIRDLE} ${X[2]},${GIRDLE} ${CULET}`, "#2f6cf0"],
  [`${X[2]},${GIRDLE} ${X[3]},${GIRDLE} ${CULET}`, "#1b46c4"],
  [`${X[3]},${GIRDLE} ${X[4]},${GIRDLE} ${CULET}`, "#5146e8"],
  [`${X[4]},${GIRDLE} ${X[5]},${GIRDLE} ${CULET}`, "#28187c"],
  // inner reflections
  [`98,${GIRDLE} 124,${GIRDLE} 138,170`, "#8fdcff"],
  [`150,${GIRDLE} 176,${GIRDLE} 154,190`, "#5fb4ff"],
  [`202,${GIRDLE} 228,${GIRDLE} 170,176`, "#8b7bff"],
];

export function SapphireGem({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 280" className={className} aria-hidden="true" strokeLinejoin="round">
      {facets.map(([points, fill], index) => (
        <polygon key={points} points={points} fill={fill} fillOpacity={index > 13 ? 0.5 : 0.92} stroke="#cfeeff" strokeOpacity=".28" strokeWidth=".7" className="us-facet" style={{ animationDelay: `${(index * 0.61) % 5}s` }} />
      ))}
      <path d={`M${X[0]} ${GIRDLE}H${X[5]}`} stroke="#e7f7ff" strokeOpacity=".7" />
      <path d={`M${TABLE[0]} ${CROWN}H${TABLE[4]}`} stroke="#fff" strokeOpacity=".85" strokeWidth="1.4" />
    </svg>
  );
}
