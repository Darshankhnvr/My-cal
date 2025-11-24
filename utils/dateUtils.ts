export const getWeekDays = (date: Date): Date[] => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const day = start.getDay();
  const diff = start.getDate() - day;
  start.setDate(diff);

  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push(d);
  }
  return days;
};

export const isSameDay = (d1: Date, d2: Date): boolean => {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

export const isToday = (date: Date): boolean => {
  return isSameDay(date, new Date());
};

export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();
};

export const addMinutes = (date: Date, minutes: number): Date => {
  return new Date(date.getTime() + minutes * 60000);
};

export const getEventStyle = (event: { start: Date; end: Date }, dayStart: Date) => {
  const startOfDay = new Date(dayStart);
  startOfDay.setHours(0, 0, 0, 0);

  const startMinutes = (event.start.getTime() - startOfDay.getTime()) / 60000;
  const durationMinutes = (event.end.getTime() - event.start.getTime()) / 60000;

  return {
    top: `${startMinutes}px`, // 1px per minute based on constant
    height: `${Math.max(durationMinutes, 15)}px`, // Minimum 15px height
  };
};

export const roundToNearest15 = (date: Date): Date => {
  const coeff = 1000 * 60 * 15;
  return new Date(Math.round(date.getTime() / coeff) * coeff);
};