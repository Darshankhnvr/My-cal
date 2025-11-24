import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import WeekView from './components/WeekView';
import EventModal from './components/EventModal';
import { CalendarEvent } from './types';
import { addMinutes } from './utils/dateUtils';

const App: React.FC = () => {
  // State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState<Partial<CalendarEvent>>({});
  
  // Load events from local storage on mount
  useEffect(() => {
    // Prefer the neutral key; migrate from legacy 'gemini-calendar-events' if needed
    const NEW_KEY = 'calendar-events';
    const LEGACY_KEY = 'gemini-calendar-events';

    let stored = localStorage.getItem(NEW_KEY);
    if (!stored) {
      const legacy = localStorage.getItem(LEGACY_KEY);
      if (legacy) {
        // Migrate legacy data to the new key
        localStorage.setItem(NEW_KEY, legacy);
        localStorage.removeItem(LEGACY_KEY);
        stored = legacy;
      }
    }

    if (stored) {
      try {
        const parsed = JSON.parse(stored).map((e: any) => ({
          ...e,
          start: new Date(e.start),
          end: new Date(e.end)
        }));
        setEvents(parsed);
      } catch {
        // If parsing fails, clear corrupt data for a clean start
        localStorage.removeItem(NEW_KEY);
      }
    }
  }, []);

  // Save events to local storage
  useEffect(() => {
    localStorage.setItem('calendar-events', JSON.stringify(events));
  }, [events]);

  const handleDateSelect = (date: Date) => {
    setCurrentDate(date);
  };

  const handlePrevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const handleToday = () => {
    setCurrentDate(newDate => new Date());
  };

  const handleCreateEvent = (event: CalendarEvent) => {
    setEvents(prev => {
      const exists = prev.find(e => e.id === event.id);
      if (exists) {
        return prev.map(e => e.id === event.id ? event : e);
      }
      return [...prev, event];
    });
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div className="flex flex-col h-screen text-gray-800 font-sans">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between px-4 py-2 border-b bg-white flex-shrink-0 z-20">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-gray-600 mr-4">
            <i className="fa-regular fa-calendar-check text-2xl text-blue-600"></i>
            <span className="text-xl font-normal text-gray-600 hidden sm:block">Calendar</span>
          </div>
          
          <button onClick={handleToday} className="border px-4 py-1.5 rounded hover:bg-gray-50 text-sm font-medium">Today</button>
          
          <div className="flex items-center space-x-1">
            <button onClick={handlePrevWeek} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center">
              <i className="fa-solid fa-chevron-left text-sm"></i>
            </button>
            <button onClick={handleNextWeek} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center">
               <i className="fa-solid fa-chevron-right text-sm"></i>
            </button>
          </div>

          <h2 className="text-xl text-gray-700 font-normal ml-4">
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h2>
        </div>

        <div className="flex items-center space-x-4">
           <div className="w-8 h-8 bg-purple-600 rounded-full text-white flex items-center justify-center font-bold shadow">
             U
           </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          currentDate={currentDate} 
          onDateSelect={handleDateSelect} 
          onCreateClick={() => {
             setModalInitialData({ start: new Date(), end: addMinutes(new Date(), 60) });
             setIsModalOpen(true);
          }}
        />
        
        <WeekView
          currentDate={currentDate}
          events={events}
          onEventClick={(event) => {
            setModalInitialData(event);
            setIsModalOpen(true);
          }}
          onTimeSlotClick={(date) => {
            setModalInitialData({ start: date, end: addMinutes(date, 60) });
            setIsModalOpen(true);
          }}
        />
      </div>

      <EventModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateEvent}
        onDelete={handleDeleteEvent}
        initialEvent={modalInitialData}
      />
    </div>
  );
};

export default App;