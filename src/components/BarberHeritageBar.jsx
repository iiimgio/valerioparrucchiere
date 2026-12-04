export default function BarberHeritageBar({ className = 'w-20' }) {
  return (
    <div
      aria-hidden="true"
      className={`h-[3px] overflow-hidden rounded-full ${className}`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(135deg, #121211 0px, #121211 7px, #FAF9F6 7px, #FAF9F6 11px, #9E7240 11px, #9E7240 18px, #FAF9F6 18px, #FAF9F6 22px)',
      }}
    />
  );
}
