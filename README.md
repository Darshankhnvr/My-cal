# MyCal - React Calendar Application

A functional replica of Google Calendar's week view built with React, TypeScript, and Tailwind CSS. This application allows users to manage their weekly schedule with an intuitive interface.

## Functionalities

*   **Week View Visualization:** Display events in a classic weekly grid format with a time gutter and current time indicator.
*   **Event Management:**
    *   **Create:** Click on any empty time slot or use the "Create" button in the sidebar to add new events.
    *   **Edit:** Click on an existing event to modify its details (title, time, description, location, color).
    *   **Delete:** Remove unwanted events via the edit modal.
*   **Navigation:**
    *   Navigate between weeks using the arrow keys or return to the current date with the "Today" button.
    *   Mini-calendar in the sidebar for quick date selection.
*   **Local Persistence:** All events are saved to your browser's LocalStorage, so your schedule remains available after refreshing the page.
*   **Responsive Design:** Includes a collapsible sidebar logic (hidden on smaller screens) and a scrollable grid.

## Tech Stack

*   **Frontend:** React 19
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS + FontAwesome
*   **Build Tooling:** Standard React setup (Create React App or Vite compatible)

## Dependencies

Before running the project, ensure you have Node.js installed. Then, install the necessary dependencies:

```bash
npm install
```

*Note: If you are setting this up from scratch, ensure you have `react`, `react-dom`, and `typescript` installed.*

## Running the Project

To start the development server:

```bash
npm run dev
```

This will launch the application in your default browser, typically at `http://localhost:3000`.

## Project Structure

*   `App.tsx`: Main application controller handling state and layout.
*   `components/`:
    *   `WeekView.tsx`: The core grid component rendering days and events.
    *   `Sidebar.tsx`: Navigation sidebar with the mini-calendar.
    *   `EventModal.tsx`: Form modal for creating/editing events.
*   `utils/dateUtils.ts`: Helper functions for date manipulation and formatting.
*   `types.ts`: TypeScript interfaces for Events and other data structures.
  
# My-cal
