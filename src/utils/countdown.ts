import { CountdownTime } from '../types';

// Target: 3 December 2026, 00:00:00 IST (+05:30)
export const TARGET_BIRTHDAY_ISO = '2026-12-03T00:00:00+05:30';

export function calculateTimeUntilBirthday(overrideNow?: Date): CountdownTime {
  const target = new Date(TARGET_BIRTHDAY_ISO).getTime();
  const now = (overrideNow || new Date()).getTime();
  const difference = target - now;

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isBirthday: true
    };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return {
    days,
    hours,
    minutes,
    seconds,
    isBirthday: false
  };
}

export function formatTimeDigit(value: number): string {
  return value.toString().padStart(2, '0');
}
