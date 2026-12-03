export function ScissorsWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none opacity-[0.06] ${className}`}
    >
      {/* Professional Barber Shears Line-Art */}
      <circle cx="62" cy="74" r="22" stroke="#9A6B3B" strokeWidth="1" />
      <circle cx="62" cy="74" r="14" stroke="#9A6B3B" strokeWidth="1" />
      <circle cx="62" cy="166" r="22" stroke="#9A6B3B" strokeWidth="1" />
      <circle cx="62" cy="166" r="14" stroke="#9A6B3B" strokeWidth="1" />
      {/* Finger tang */}
      <path
        d="M42 174C28 182 22 194 30 202"
        stroke="#9A6B3B"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Blades */}
      <path
        d="M82 84L214 152L204 162L116 124"
        stroke="#9A6B3B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M82 156L214 88L204 78L116 116"
        stroke="#9A6B3B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Pivot screw */}
      <circle cx="122" cy="120" r="5" stroke="#9A6B3B" strokeWidth="1" />
      <circle cx="122" cy="120" r="1.5" fill="#9A6B3B" />
    </svg>
  );
}

export function CombBrushWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none opacity-[0.06] ${className}`}
    >
      {/* Sartorial Barber Comb */}
      <rect
        x="24"
        y="34"
        width="168"
        height="34"
        rx="6"
        stroke="#9A6B3B"
        strokeWidth="1"
      />
      <line x1="24" y1="46" x2="192" y2="46" stroke="#9A6B3B" strokeWidth="1" />
      {[38, 48, 58, 68, 78, 88, 98, 108, 118, 128, 138, 148, 158, 168, 178].map(
        (x) => (
          <line
            key={x}
            x1={x}
            y1="46"
            x2={x}
            y2="68"
            stroke="#9A6B3B"
            strokeWidth="1"
          />
        )
      )}

      {/* Shaving Brush */}
      <path
        d="M174 114C174 96 190 88 206 88C222 88 238 96 238 114L228 136H184L174 114Z"
        stroke="#9A6B3B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M188 136H224L220 150H192L188 136Z"
        stroke="#9A6B3B"
        strokeWidth="1"
      />
      <path
        d="M192 150H220L226 188C226 196 218 202 206 202C194 202 186 196 186 188L192 150Z"
        stroke="#9A6B3B"
        strokeWidth="1"
      />
      <line x1="206" y1="88" x2="206" y2="122" stroke="#9A6B3B" strokeWidth="1" />
      <line x1="194" y1="92" x2="196" y2="124" stroke="#9A6B3B" strokeWidth="1" />
      <line x1="218" y1="92" x2="216" y2="124" stroke="#9A6B3B" strokeWidth="1" />
    </svg>
  );
}

export function RazorWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none opacity-[0.06] ${className}`}
    >
      {/* Stylized Straight Razor */}
      {/* Handle */}
      <path
        d="M36 142L144 102C152 99 160 104 162 112C164 120 159 128 151 130L46 168C38 171 30 166 28 158C26 150 29 145 36 142Z"
        stroke="#9A6B3B"
        strokeWidth="1"
      />
      {/* Pivot */}
      <circle cx="148" cy="116" r="4.5" stroke="#9A6B3B" strokeWidth="1" />
      {/* Blade */}
      <path
        d="M150 112L218 42C226 34 236 38 238 46L172 114L154 120"
        stroke="#9A6B3B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <line x1="162" y1="106" x2="228" y2="42" stroke="#9A6B3B" strokeWidth="1" />
      {/* Tang tail */}
      <path
        d="M144 122C136 130 132 138 140 144"
        stroke="#9A6B3B"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}
