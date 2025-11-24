export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start: Date;
  end: Date;
  color: string;
  location?: string;
}

export interface DragSelection {
  start: Date;
  end: Date;
}

export type ViewMode = 'day' | 'week' | 'month';

export const CALENDAR_COLORS = [
  '#039BE5', // Graphite (Blue)
  '#33B679', // Sage (Green)
  '#D50000', // Tomato (Red)
  '#F4511E', // Tangerine (Orange)
  '#F6BF26', // Banana (Yellow)
  '#8E24AA', // Grape (Purple)
];