import { useEffect, useState } from 'react';

function computeTimeLeft(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isToday: true,
    };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isToday: false,
  };
}

/**
 * Live countdown hook targeting the wedding muhurat (7 May 2027, 6:30 PM IST).
 * Returns { days, hours, minutes, seconds, isToday }.
 */
export function useCountdown(targetIso = '2027-05-07T18:30:00+05:30') {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetIso));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetIso));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetIso]);

  return timeLeft;
}
