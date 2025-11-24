import React, { useRef, useEffect, useState } from 'react';
import { CalendarEvent } from '../types';
import { getWeekDays, isToday, isSameDay, getEventStyle, formatTime, roundToNearest15, addMinutes } from '../utils/dateUtils';
import { HOURS_IN_DAY, PIXELS_PER_HOUR } from '../constants';

interface WeekViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
  onTimeSlotClick: (date: Date) => void;
}

const WeekView: React.FC<WeekViewProps> = ({ currentDate, events, onEventClick, onTimeSlotClick }) => {
  const weekDays = getWeekDays(currentDate);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Scroll to 9 AM on initial load
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 9 * PIXELS_PER_HOUR;
    }
  }, []);

  // Update current time indicator every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const hours = Array.from({ length: HOURS_IN_DAY }, (_, i) => i);

  // Filter events for specific day
  const getEventsForDay = (date: Date) => {
    return events.filter(e => isSameDay(new Date(e.start), date));
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-white">
      {/* Day Header */}
      <div className="flex border-b border-gray-200 ml-14 pr-4"> 
      {/* ml-14 aligns with time gutter width */}
        {weekDays.map((day, i) => {
          const isTodayDate = isToday(day);
          return (
            <div key={i} className="flex-1 text-center py-3 border-l border-transparent">
              <div className={`text-xs font-medium uppercase mb-1 ${isTodayDate ? 'text-blue-600' : 'text-gray-500'}`}>
                {day.toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div className={`
                text-2xl w-10 h-10 mx-auto flex items-center justify-center rounded-full
                ${isTodayDate ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}
              `}>
                {day.getDate()}
              </div>
            </div>
          );
        })}
      </div>

      {/* Scrollable Time Grid */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto relative flex">
        
        {/* Time Gutter */}
        <div className="w-14 flex-shrink-0 flex flex-col border-r border-gray-100 bg-white sticky left-0 z-10 select-none">
          {hours.map(hour => (
            <div key={hour} className="relative h-[60px]" style={{ height: `${PIXELS_PER_HOUR}px` }}>
              <span className="absolute -top-3 right-2 text-xs text-gray-500 text-right">
                {hour === 0 ? '' : formatTime(new Date(0, 0, 0, hour, 0))}
              </span>
            </div>
          ))}
        </div>

        {/* Days Columns */}
        <div className="flex flex-1 relative min-w-[600px]">
          {/* Horizontal Grid Lines */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            {hours.map(hour => (
              <div key={hour} className="border-b border-gray-100 w-full" style={{ height: `${PIXELS_PER_HOUR}px` }}></div>
            ))}
          </div>

          {weekDays.map((day, i) => {
             const dayEvents = getEventsForDay(day);
             const isTodayDate = isToday(day);

             return (
              <div 
                key={i} 
                className="flex-1 relative border-l border-gray-100 h-[1440px]" // 24 * 60
                onClick={(e) => {
                   // Calculate time clicked
                   const rect = e.currentTarget.getBoundingClientRect();
                   const y = e.clientY - rect.top + (scrollRef.current?.scrollTop || 0);
                   const minutes = Math.floor(y / PIXELS_PER_HOUR * 60);
                   const clickedTime = new Date(day);
                   clickedTime.setHours(0, 0, 0, 0);
                   clickedTime.setMinutes(minutes);
                   onTimeSlotClick(roundToNearest15(clickedTime));
                }}
              >
                {/* Current Time Indicator */}
                {isTodayDate && (
                  <div 
                    className="absolute z-20 w-full border-t-2 border-red-500 pointer-events-none"
                    style={{ top: `${(currentTime.getHours() * 60 + currentTime.getMinutes())}px` }}
                  >
                    <div className="absolute -left-1.5 -top-1.5 w-3 h-3 bg-red-500 rounded-full"></div>
                  </div>
                )}

                {/* Events */}
                {dayEvents.map(event => {
                  const style = getEventStyle(event, day);
                  return (
                    <div
                      key={event.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEventClick(event);
                      }}
                      className="absolute left-0 right-1 rounded border-l-4 p-1 text-xs cursor-pointer shadow-sm hover:shadow-md transition-all z-10 overflow-hidden"
                      style={{
                        ...style,
                        backgroundColor: `${event.color}15`, // Low opacity background
                        borderColor: event.color,
                        color: event.color
                      }}
                    >
                      <div className="font-semibold truncate">{event.title}</div>
                      <div className="truncate opacity-80">
                        {formatTime(new Date(event.start))} - {formatTime(new Date(event.end))}
                      </div>
                      {event.location && (
                         <div className="truncate opacity-75 mt-0.5"><i className="fa-solid fa-location-dot mr-1"></i>{event.location}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeekView;