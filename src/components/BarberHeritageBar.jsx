export default function BarberHeritageBar({ className = 'w-20' }) {
  return (
    <div
      aria-hidden="true"
      className={`h-[3px] overflow-hidden rounded-full ${className}`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(135deg, #111315 0px, #111315 7px, #FFFFFF 7px, #FFFFFF 11px, #9A6B3B 11px, #9A6B3B 18px, #FFFFFF 18px, #FFFFFF 22px)',
      }}
    />
  );
}
