export default function BrandMonogram({ variant = 'light', className = 'h-10 w-10' }) {
  const isDark = variant === 'dark';

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect
        x="1.5"
        y="1.5"
        width="41"
        height="41"
        rx="9"
        fill={isDark ? '#121211' : '#FAF9F6'}
        stroke="#9E7240"
        strokeWidth="1.5"
      />
      <rect
        x="5"
        y="5"
        width="34"
        height="34"
        rx="6"
        stroke="#9E7240"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <text
        x="22"
        y="27"
        textAnchor="middle"
        fill={isDark ? '#FAF9F6' : '#121211'}
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="0.06em"
      >
        VP
      </text>
    </svg>
  );
}
