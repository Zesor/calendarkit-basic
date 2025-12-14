import React, { useMemo, useCallback } from 'react';
import { format, isSameMonth, isToday } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { getMonthGrid } from '../lib/date';
import { CalendarEvent } from '../types';
import { cn } from '../utils';

interface MonthViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onEventClick?: (event: CalendarEvent) => void;
  onDateClick?: (date: Date) => void;
  timezone?: string;
}

// Memoized Event Item Component for performance
const EventItem = React.memo(({ event, onEventClick }: { event: CalendarEvent, onEventClick?: (e: CalendarEvent) => void }) => (
    <div
        className={cn(
        "text-xs px-2 py-1.5 rounded-md truncate cursor-pointer shadow-sm border border-transparent hover:border-border/50 hover:shadow-md transition-all font-medium",
        !event.color && "bg-primary/10 text-primary hover:bg-primary/20"
        )}
        style={event.color ? {
          backgroundColor: event.color,
          color: '#fff',
          borderLeft: `3px solid rgba(255,255,255,0.3)`
        } : undefined}
        onClick={(e) => {
        e.stopPropagation();
        onEventClick?.(event);
        }}
        title={event.title}
    >
        {event.title}
    </div>
));

EventItem.displayName = 'EventItem';

export const MonthView: React.FC<MonthViewProps> = ({
  currentDate,
  events,
  onEventClick,
  onDateClick,
  timezone
}) => {
  const days = useMemo(() => getMonthGrid(currentDate), [currentDate]);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Timezone adjustment helper
  const getZonedDate = useCallback((date: Date) => {
    return timezone ? toZonedTime(date, timezone) : date;
  }, [timezone]);

  // Pre-calculate event buckets for O(1) access during render
  // This is crucial for handling 10000+ events
  const eventsByDay = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    
    events.forEach(event => {
      const zonedStart = getZonedDate(event.start);
      // Use date string as key (YYYY-MM-DD)
      const key = format(zonedStart, 'yyyy-MM-dd');
      
      if (!map.has(key)) {
        map.set(key, []);
      }
      map.get(key)!.push(event);
    });
    
    return map;
  }, [events, getZonedDate]);

  return (
    <div className="flex flex-col h-full bg-background border rounded-md overflow-hidden min-w-[800px] md:min-w-0">
      {/* Header */}
      <div className="grid grid-cols-7 border-b bg-muted/40 shrink-0">
        {weekDays.map((day) => (
          <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground border-r last:border-r-0">
            {day}
          </div>
        ))}
      </div>
      {/* Scrollable grid container */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-7" style={{ gridAutoRows: '120px' }}>
        {days.map((day) => {
          const dayKey = format(day, 'yyyy-MM-dd');
          // O(1) lookup instead of O(N) filter
          const dayEvents = eventsByDay.get(dayKey) || [];

          const isCurrentMonth = isSameMonth(day, currentDate);
          const cellId = day.toISOString();

          return (
            <div
              key={cellId}
              id={cellId}
              className={cn(
                "h-[120px] p-2 border-b border-r last:border-r-0 relative transition-colors hover:bg-muted/20 flex flex-col gap-1 overflow-hidden",
                // Removed bg-muted/5 to have white background as requested
                !isCurrentMonth && "text-muted-foreground",
                isToday(day) && "bg-accent/10"
              )}
              onClick={() => onDateClick?.(day)}
            >
              <div className="flex justify-between items-start">
                <div className={cn(
                  "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full",
                  isToday(day) && "bg-primary text-primary-foreground"
                )}>
                  {format(day, 'd')}
                </div>
              </div>
              
              {/*
                Month cell events container:
                - Show exactly 2 events visible in each cell
                - When more than 2, enable vertical scrolling to reveal the rest
                - Smooth scrolling and consistent scrollbar styling
              */}
              <div
                className={cn(
                  "flex-1 flex flex-col gap-1.5 min-h-0",
                  dayEvents.length > 2
                    ? "overflow-y-auto pr-1 scroll-smooth max-h-[64px]"
                    : "overflow-hidden"
                )}
                style={dayEvents.length > 2 ? {
                  scrollbarWidth: 'thin',
                  scrollbarColor: 'hsl(var(--muted-foreground) / 0.3) transparent'
                } : undefined}
              >
                {dayEvents.map(event => (
                  <EventItem
                    key={`${event.id}-${dayKey}`}
                    event={event}
                    onEventClick={onEventClick}
                  />
                ))}
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
};
