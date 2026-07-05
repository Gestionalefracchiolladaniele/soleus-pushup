/** Animated heel-raise SVG (the soleus push-up gesture) — from the prototype. */
export function HeelRaiseIllustration({
  width = 110,
  height = 130,
}: {
  width?: number;
  height?: number;
}) {
  return (
    <div style={{ position: 'relative', width, height, flexShrink: 0 }}>
      <svg
        viewBox="0 0 100 150"
        width={width * 0.9}
        height={height * 1.15}
        style={{ position: 'absolute', bottom: 0, left: 5, overflow: 'visible' }}
      >
        <path
          d="M 40,5 C 38,35 37,65 38,90 C 39,97 42,103 44,107 L 56,107 C 58,103 61,97 62,90 C 63,65 62,35 60,5 Z"
          fill="#2DD4BF"
          opacity="0.92"
        />
        <path
          d="M 57,18 C 70,46 68,78 58,107 C 66,78 69,46 64,18 Z"
          fill="#5EEAD4"
          opacity="0.45"
        />
        <path d="M 42,5 C 40,35 39,65 40,90 C 42,65 43,35 45,5 Z" fill="#5EEAD4" opacity="0.25" />
        <circle cx="50" cy="107" r="6" fill="#1FBAAA" />
        <circle cx="50" cy="107" r="3.5" fill="#2DD4BF" />
        <g
          style={{
            transformOrigin: '50px 107px',
            animation: 'su-heelExercise 2.5s ease-in-out infinite',
          }}
        >
          <path
            d="M 50,107 L 50,116 L 14,120 Q 5,121 4,130 Q 3,139 12,141 Q 21,143 25,138 L 50,124 Z"
            fill="#2DD4BF"
            opacity="0.9"
          />
          <path
            d="M 25,138 Q 21,143 12,141 Q 5,137 5,130 L 14,120 L 50,116 Z"
            fill="#18A898"
            opacity="0.7"
          />
          <path
            d="M 50,107 L 84,107 Q 95,107 95,117 Q 95,127 85,129 Q 77,131 70,129 L 50,122 Z"
            fill="#2DD4BF"
            opacity="0.9"
          />
          <path
            d="M 50,107 L 82,107 Q 94,107 94,112 Q 82,109 50,110 Z"
            fill="#5EEAD4"
            opacity="0.45"
          />
        </g>
      </svg>
      <div
        style={{
          position: 'absolute',
          bottom: 2,
          left: '50%',
          width: 60,
          height: 14,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse,#FF6B3A 0%,transparent 70%)',
          transform: 'translateX(-50%)',
        }}
      />
    </div>
  );
}
