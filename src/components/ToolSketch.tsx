import { FiCheck, FiMousePointer, FiCode, FiX } from "react-icons/fi";

export function ToolSketch({ stage }: { stage: number }) {
  const Mark = [FiMousePointer, FiCode, FiCheck][stage];
  const color = ["#c4a4ff", "#68d5ff", "#60e5c0"][stage];
  return (
    <svg viewBox="0 0 260 116" width="100%" aria-hidden="true" style={{ borderRadius: 14, background: "#101827" }}>
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M0 ${i * 12}h260`} stroke={color} opacity=".13" strokeDasharray="1 11" />
      ))}
      <g transform={stage === 0 ? "rotate(-5 130 58)" : undefined}>
        <rect x="38" y="17" width="178" height="82" rx="9" stroke={color} fill="#182739" strokeDasharray={stage === 0 ? "4 4" : undefined} />
        <rect x="52" y="29" width="80" height="22" rx="11" fill={color} fillOpacity=".16" />
        <text x="63" y="44" fontSize="11" fill={color}>Active</text>
        <FiX x="111" y="34" size={12} color={color} />
        {[63, 75, 87].map((y, i) => (
          <path key={y} d={`M56 ${y}h12m11 0h${i === 1 ? 52 : 74}`} stroke="#91a5bb" strokeWidth="4" strokeLinecap="round" />
        ))}
        <circle cx="197" cy="74" r="22" fill={color} />
        <Mark x="185" y="62" size={24} color="#0b172a" strokeWidth={2.5} />
      </g>
    </svg>
  );
}
