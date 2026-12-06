type BloomMotifProps = {
  className?: string;
};

/**
 * A twelve-petal block-print flower: decorative, not symbolic.
 *
 * It is drawn in currentColor so each surface can tint it with the
 * logo palette. Keep it behind text at a low opacity.
 */
export function BloomMotif({ className = "" }: BloomMotifProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="1.5">
        {Array.from({ length: 12 }, (_, index) => (
          <ellipse
            key={`petal-${index}`}
            cx="120"
            cy="62"
            rx="17"
            ry="48"
            transform={`rotate(${index * 30} 120 120)`}
          />
        ))}
        <circle cx="120" cy="120" r="16" />
        <circle cx="120" cy="120" r="111" strokeDasharray="2 8" />
      </g>
      <g fill="currentColor">
        {Array.from({ length: 12 }, (_, index) => {
          const angle = ((index * 30 - 90) * Math.PI) / 180;
          return (
            <circle
              key={`dot-${index}`}
              cx={120 + Math.cos(angle) * 103}
              cy={120 + Math.sin(angle) * 103}
              r="2.4"
            />
          );
        })}
      </g>
    </svg>
  );
}
