import { OPENING_HOURS } from '../data/salonData';

function formatMinutes(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function getLiveOpeningStatus() {
  const now = new Date();
  const romeParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Rome',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const weekdayStr = romeParts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(romeParts.find((p) => p.type === 'hour')?.value ?? 0);
  const minute = Number(romeParts.find((p) => p.type === 'minute')?.value ?? 0);

  const currentDayIndex = weekdayMap[weekdayStr] ?? now.getDay();
  const currentMinutes = hour * 60 + minute;

  const todayEntry = OPENING_HOURS.find((d) => d.dayIndex === currentDayIndex);

  // 1. Check if currently open in any shift today
  const activeRange = todayEntry?.ranges.find(
    (range) => currentMinutes >= range.open && currentMinutes < range.close
  );

  if (activeRange) {
    const closeTime = formatMinutes(activeRange.close);
    return {
      isOpen: true,
      isLunchBreak: false,
      currentDayIndex,
      heroLabel: `Aperto ora (fino alle ${closeTime})`,
      badgeLabel: `Aperto ora • Chiude alle ${closeTime}`,
    };
  }

  // 2. Check if there is a later shift today (before opening or Thursday lunch break 12:30-15:00)
  const nextRangeToday = todayEntry?.ranges.find(
    (range) => currentMinutes < range.open
  );

  if (nextRangeToday) {
    const reopenTime = formatMinutes(nextRangeToday.open);
    const hasEarlierShiftPassed = todayEntry.ranges.some(
      (range) => currentMinutes >= range.close
    );

    return {
      isOpen: false,
      isLunchBreak: hasEarlierShiftPassed,
      currentDayIndex,
      heroLabel: hasEarlierShiftPassed
        ? `Pausa pranzo (riapre alle ${reopenTime})`
        : `Chiuso ora (apre alle ${reopenTime})`,
      badgeLabel: hasEarlierShiftPassed
        ? `Chiuso ora • Riapre alle ${reopenTime}`
        : `Chiuso ora • Apre alle ${reopenTime}`,
    };
  }

  // 3. Find next open day (1..7 days ahead)
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDayIndex = (currentDayIndex + offset) % 7;
    const nextDayEntry = OPENING_HOURS.find((d) => d.dayIndex === nextDayIndex);
    if (nextDayEntry && nextDayEntry.ranges.length > 0) {
      const openTime = formatMinutes(nextDayEntry.ranges[0].open);
      return {
        isOpen: false,
        isLunchBreak: false,
        currentDayIndex,
        heroLabel: `Chiuso ora (riapre ${nextDayEntry.label} alle ${openTime})`,
        badgeLabel: `Chiuso ora • Riapre ${nextDayEntry.label} alle ${openTime}`,
      };
    }
  }

  return {
    isOpen: false,
    isLunchBreak: false,
    currentDayIndex,
    heroLabel: 'Chiuso ora',
    badgeLabel: 'Chiuso ora',
  };
}
