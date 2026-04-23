// Bcoin icon – two overlapping circles with a "B" inside, inspired by Figma design
export function BcoinIcon({ size = 22, color = "#62748E" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer circle */}
      <circle cx="7.5" cy="7.5" r="6.5" stroke={color} strokeWidth="1.8" />
      {/* Inner overlapping circle (offset) */}
      <circle cx="14.5" cy="14.5" r="6.5" stroke={color} strokeWidth="1.8" />
      {/* B text */}
      <text
        x="9"
        y="12.5"
        textAnchor="middle"
        fill={color}
        fontSize="8"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        B
      </text>
    </svg>
  );
}
