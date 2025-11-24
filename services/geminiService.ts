import { CalendarEvent } from "../types";

// This service has been disabled as per the request to remove AI functionalities.
export const parseEventWithGemini = async (
  input: string,
  referenceDate: Date
): Promise<Partial<CalendarEvent> | null> => {
  return Promise.resolve(null);
};
