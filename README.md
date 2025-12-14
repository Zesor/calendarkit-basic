<div align="center">

# 📅 Basic Scheduler Calendar

### A lightweight, performant React calendar component

**Built with modern web technologies • Fully customizable • Production-ready**

[View Demo](https://calendarkit.io) • [Documentation](https://calendarkit.io/docs) • [Report Bug](https://github.com/Zesor/calendarkit-basic/issues)
[See the pro version](https://calendarkit.io)

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![npm version](https://badge.fury.io/js/calendarkit-basic.svg)](https://badge.fury.io/js/calendarkit-basic)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 📊 **Multiple Views**
Switch seamlessly between Month, Week, and Day views

### 🎨 **Theme Support**
Built-in dark mode with customizable CSS variables

### 📱 **Mobile First**
Responsive design with touch-optimized interactions

</td>
<td width="50%">

### ⚡ **High Performance**
Virtualized rendering handles 10,000+ events smoothly

### 🎯 **Event Management**
Create, update, and delete events with ease

### 🏷️ **Calendar Filtering**
Multiple calendars with toggle visibility

</td>
</tr>
</table>

---

## 🚀 Quick Start

### Installation

```bash
npm install calendarkit-basic
```

```bash
yarn add calendarkit-basic
```

```bash
pnpm add calendarkit-basic
```

### Basic Usage

```tsx
import { BasicScheduler } from "calendarkit-basic";
import { useState } from "react";

function MyCalendar() {
  const [events, setEvents] = useState([]);
  const [view, setView] = useState("week");
  const [date, setDate] = useState(new Date());

  return (
    <div style={{ height: "700px" }}>
      <Scheduler
        events={events}
        view={view}
        onViewChange={setView}
        date={date}
        onDateChange={setDate}
        onEventCreate={(event) => setEvents([...events, event])}
        onEventUpdate={(updatedEvent) => {
          setEvents(events.map(e => e.id === updatedEvent.id ? updatedEvent : e));
        }}
        onEventDelete={(eventId) => {
          setEvents(events.filter(e => e.id !== eventId));
        }}
      />
    </div>
  );
}
```

---

## 📖 Documentation

For complete documentation, including advanced usage, customization options, and API reference, visit:

### **[📚 Full Documentation →](https://calendarkit.io/docs)**

---

## 🎯 Core API

### Scheduler Component

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `events` | `CalendarEvent[]` | ✅ | Array of events to display |
| `view` | `'month' \| 'week' \| 'day'` | ✅ | Current view mode |
| `onViewChange` | `(view: ViewType) => void` | ✅ | Callback when view changes |
| `date` | `Date` | ✅ | Currently focused date |
| `onDateChange` | `(date: Date) => void` | ✅ | Callback when date changes |
| `calendars` | `Calendar[]` | ❌ | Calendar definitions for filtering |
| `onCalendarToggle` | `(id: string, active: boolean) => void` | ❌ | Callback for calendar visibility |
| `onEventCreate` | `(event: Partial<CalendarEvent>) => void` | ❌ | Callback when creating event |
| `onEventUpdate` | `(event: CalendarEvent) => void` | ❌ | Callback when updating event |
| `onEventDelete` | `(eventId: string) => void` | ❌ | Callback when deleting event |

### Event Type

```typescript
interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  color?: string;
  calendarId?: string;
  description?: string;
  allDay?: boolean;
}
```

### Calendar Type

```typescript
interface Calendar {
  id: string;
  label: string;
  color: string;
  active: boolean;
}
```

---

## 🎨 Theming

BasicScheduler uses CSS variables for easy theming. Customize by overriding these variables:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
  --border: 214.3 31.8% 91.4%;
  /* ... and more */
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... dark theme overrides */
}
```

**[See full theming guide →](https://calendarkit.io/docs/theming)**

---

## 🏗️ Project Structure

```
src/
├── components/
│   └── scheduler/
│       ├── index.tsx              # Main Scheduler component
│       ├── types.ts               # TypeScript definitions
│       ├── components/
│       │   ├── CalendarHeader.tsx # Navigation header
│       │   ├── Sidebar.tsx        # Desktop sidebar
│       │   ├── MobileBottomSheet.tsx # Mobile calendar access
│       │   ├── MiniCalendar.tsx   # Date picker
│       │   └── EventModal.tsx     # Event form
│       ├── views/
│       │   ├── MonthView.tsx      # Month grid view
│       │   ├── WeekView.tsx       # Week timeline view
│       │   └── DayView.tsx        # Day timeline view
│       ├── hooks/
│       │   └── useCalendarLogic.ts # Calendar state management
│       └── lib/
│           ├── date.ts            # Date utilities
│           └── theme.ts           # Theme utilities
```

---

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feat/name-of-feature`)
3. Commit your Changes (`git commit -m 'Add some name-of-feature'`)
4. Push to the Branch (`git push origin feat/name-of-feature`)
5. Open a Pull Request

### Development Setup

```bash
# Clone the repository
git clone https://github.com/Zesor/calendarkit-basic.git

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 🌟 Examples

### With Multiple Calendars

```tsx
const [calendars, setCalendars] = useState([
  { id: "work", label: "Work", color: "#3b82f6", active: true },
  { id: "personal", label: "Personal", color: "#10b981", active: true },
  { id: "birthdays", label: "Birthdays", color: "#f59e0b", active: false },
]);

<Scheduler
  events={events}
  calendars={calendars}
  onCalendarToggle={(id, active) => {
    setCalendars(cals =>
      cals.map(c => c.id === id ? { ...c, active } : c)
    );
  }}
  // ... other props
/>
```

### Read-Only Mode

```tsx
<Scheduler
  events={events}
  view={view}
  onViewChange={setView}
  date={date}
  onDateChange={setDate}
  readOnly={true}
/>
```

**[More examples →](https://calendarkit.io/docs)**

---

## 📦 What's Included

- ✅ **Month View** - Grid layout with scrollable event cells
- ✅ **Week View** - Hourly timeline with drag handles
- ✅ **Day View** - Detailed single-day timeline
- ✅ **Event CRUD** - Create, read, update, delete operations
- ✅ **Calendar Filters** - Toggle multiple calendar visibility
- ✅ **Mobile Support** - Bottom sheet for mobile navigation
- ✅ **Dark Mode** - Built-in theme switching
- ✅ **TypeScript** - Full type definitions
- ✅ **Virtualization** - Handles thousands of events
- ✅ **Accessibility** - ARIA labels and keyboard navigation

---

## 🔗 Links

- **Website:** [calendarkit.io](https://calendarkit.io)
- **Documentation:** [calendarkit.io/docs](https://calendarkit.io/docs)
- **npm Package:** [npmjs.com/package/calendarkit-basic](https://npmjs.com/package/calendarkit-basic)
- **Issues:** [GitHub Issues](https://github.com/Zesor/calendarkit-basic/issues)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 💖 Support

If you find this project helpful, please consider giving it a ⭐️ on GitHub!

---

<div align="center">

**Built with ❤️ by the CalendarKit Team**

[Website](https://calendarkit.io) • [Docs](https://calendarkit.io/docs) • [GitHub](https://github.com/yourusername/calendarkit-basic)

</div>
