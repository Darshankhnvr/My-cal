import React from 'react';
import { isSameDay, isToday } from '../utils/dateUtils';

interface SidebarProps {
  currentDate: Date;
  onDateSelect: (date: Date) => void;
  onCreateClick: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentDate, onDateSelect, onCreateClick }) => {
  const renderMiniCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // First day of the month
    const firstDay = new Date(year, month, 1);
    // Start date for the grid (go back to Sunday)
    const startDate = new Date(firstDay);
    startDate.setDate(firstDay.getDate() - firstDay.getDay());

    const weeks = [];
    for (let i = 0; i < 6; i++) {
      const days = [];
      for (let j = 0; j < 7; j++) {
        const d = new Date(startDate);
        d.setDate(startDate.getDate() + (i * 7) + j);
        days.push(d);
      }
      weeks.push(days);
    }

    return (
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4 pl-2">
          <span className="font-medium text-gray-700">
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </span>
          <div className="space-x-2 text-gray-500 text-sm">
             {/* Navigation for mini calendar would go here, simplified for demo */}
          </div>
        </div>
        <div className="grid grid-cols-7 text-center mb-2">
          {['S','M','T','W','T','F','S'].map(d => (
            <span key={d} className="text-xs text-gray-500 font-medium">{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-2">
          {weeks.map((week, wIdx) => (
            <React.Fragment key={wIdx}>
              {week.map((day, dIdx) => {
                const isCurrentMonth = day.getMonth() === month;
                const isSelected = isSameDay(day, currentDate);
                const isTodayDate = isToday(day);

                return (
                  <button
                    key={dIdx}
                    onClick={() => onDateSelect(day)}
                    className={`
                      w-7 h-7 mx-auto rounded-full flex items-center justify-center text-xs
                      ${!isCurrentMonth ? 'text-gray-300' : 'text-gray-700'}
                      ${isSelected ? 'bg-blue-100 text-blue-700 font-bold' : 'hover:bg-gray-100'}
                      ${isTodayDate && !isSelected ? 'bg-blue-600 text-white' : ''}
                    `}
                  >
                    {day.getDate()}
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 p-4 border-r bg-white h-full shrink-0">
      <button
        onClick={onCreateClick}
        className="mb-8 flex items-center space-x-3 bg-white border border-gray-200 shadow-md hover:shadow-lg rounded-full px-4 py-3 w-40 transition-all"
      >
        <svg width="36" height="36" viewBox="0 0 36 36"><path fill="#34A853" d="M16 16v14h4V20z"></path><path fill="#4285F4" d="M30 16H20l-4 4h14z"></path><path fill="#FBBC05" d="M6 16v4h10l4-4z"></path><path fill="#EA4335" d="M20 16V6h-4v14z"></path><path fill="none" d="M0 0h36v36H0z"></path></svg>
        <span className="font-medium text-gray-600">Create</span>
      </button>

      {renderMiniCalendar()}

      <div className="mt-4">
        <h3 className="text-sm font-medium text-gray-500 mb-3 px-2">My calendars</h3>
        <div className="space-y-2">
          <div className="flex items-center px-2 py-1 hover:bg-gray-100 rounded cursor-pointer">
            <input type="checkbox" className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 border-gray-300" defaultChecked />
            <span className="ml-3 text-sm text-gray-700">Events</span>
          </div>
          <div className="flex items-center px-2 py-1 hover:bg-gray-100 rounded cursor-pointer">
             <input type="checkbox" className="w-4 h-4 text-green-600 rounded focus:ring-green-500 border-gray-300" defaultChecked />
            <span className="ml-3 text-sm text-gray-700">Personal</span>
          </div>
          <div className="flex items-center px-2 py-1 hover:bg-gray-100 rounded cursor-pointer">
             <input type="checkbox" className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500 border-gray-300" defaultChecked />
            <span className="ml-3 text-sm text-gray-700">Birthdays</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;