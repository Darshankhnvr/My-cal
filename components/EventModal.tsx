import React, { useState, useEffect } from 'react';
import { CalendarEvent, CALENDAR_COLORS } from '../types';
import { addMinutes } from '../utils/dateUtils';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: CalendarEvent) => void;
  onDelete: (id: string) => void;
  initialEvent?: Partial<CalendarEvent>;
}

const EventModal: React.FC<EventModalProps> = ({ isOpen, onClose, onSave, onDelete, initialEvent }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [start, setStart] = useState<string>('');
  const [end, setEnd] = useState<string>('');
  const [color, setColor] = useState(CALENDAR_COLORS[0]);
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && initialEvent) {
      setTitle(initialEvent.title || '');
      setDescription(initialEvent.description || '');
      setLocation(initialEvent.location || '');
      setColor(initialEvent.color || CALENDAR_COLORS[0]);
      setId(initialEvent.id || null);

      // Local datetime input requires YYYY-MM-DDThh:mm format
      const startDate = initialEvent.start || new Date();
      const endDate = initialEvent.end || addMinutes(startDate, 60);

      // Adjust for timezone offset to show correct local time in input
      const toLocalISO = (date: Date) => {
        const offset = date.getTimezoneOffset() * 60000;
        return new Date(date.getTime() - offset).toISOString().slice(0, 16);
      };

      setStart(toLocalISO(startDate));
      setEnd(toLocalISO(endDate));
    }
  }, [isOpen, initialEvent]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const startDate = new Date(start);
    const endDate = new Date(end);

    onSave({
      id: id || crypto.randomUUID(),
      title: title || '(No Title)',
      description,
      location,
      start: startDate,
      end: endDate,
      color,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden animate-fade-in-up">
        <div className="bg-gray-100 px-4 py-3 flex justify-between items-center border-b">
          <h3 className="text-gray-700 font-semibold">{id ? 'Edit Event' : 'Create Event'}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <i className="fa-solid fa-times"></i>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <input
              type="text"
              placeholder="Add title"
              className="w-full text-xl border-0 border-b-2 border-gray-200 focus:border-blue-500 focus:ring-0 px-0 py-2 transition-colors"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Start</label>
              <input
                type="datetime-local"
                className="w-full bg-gray-50 border border-gray-300 rounded px-2 py-1.5 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">End</label>
              <input
                type="datetime-local"
                className="w-full bg-gray-50 border border-gray-300 rounded px-2 py-1.5 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex items-start space-x-3">
             <div className="pt-2 text-gray-400 w-5"><i className="fa-solid fa-align-left"></i></div>
             <textarea
                placeholder="Add description"
                className="w-full bg-gray-50 border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 resize-none h-20"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
             />
          </div>

          <div className="flex items-center space-x-3">
             <div className="text-gray-400 w-5"><i className="fa-solid fa-map-marker-alt"></i></div>
             <input
                type="text"
                placeholder="Add location"
                className="w-full bg-gray-50 border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
             />
          </div>

          <div className="flex items-center space-x-3">
            <div className="text-gray-400 w-5"><i className="fa-solid fa-palette"></i></div>
            <div className="flex space-x-2">
              {CALENDAR_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-6 h-6 rounded-full transition-transform ${color === c ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : 'hover:scale-110'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div className="pt-4 flex justify-end space-x-3 border-t mt-4">
            {id && (
              <button
                type="button"
                onClick={() => { onDelete(id); onClose(); }}
                className="px-4 py-2 bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors text-sm font-medium"
              >
                Delete
              </button>
            )}
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 shadow-sm transition-all text-sm font-medium"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventModal;