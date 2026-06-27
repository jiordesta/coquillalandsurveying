import { ChevronLeft, ChevronRight } from "lucide-react";
import type { AvailableDay } from "../../types/booking";
import { formatDateLocal, startOfToday } from "../../utils/date";

interface CalendarWidgetProps {
  availableDays: AvailableDay[];
  selectedDate: string | null;
  currentMonth: number;
  currentYear: number;
  onSelectDate: (date: string) => void;
  onChangeMonth: (delta: number) => void;
  isLoading: boolean;
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CalendarWidget({
  availableDays,
  selectedDate,
  currentMonth,
  currentYear,
  onSelectDate,
  onChangeMonth,
  isLoading,
}: CalendarWidgetProps) {
  const availableDates = new Set(availableDays.map((d) => d.date));
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
  const today = formatDateLocal(new Date());

  const cells: (number | null)[] = [
    ...Array(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="rounded-2xl border border-cream-muted bg-white p-4">
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={() => onChangeMonth(-1)}
          className="rounded-xl p-2 text-charcoal-light transition-colors hover:bg-cream-dark"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h3 className="font-serif text-lg font-semibold text-charcoal">
          {MONTH_NAMES[currentMonth]} {currentYear}
        </h3>
        <button
          onClick={() => onChangeMonth(1)}
          className="rounded-xl p-2 text-charcoal-light transition-colors hover:bg-cream-dark"
          aria-label="Next month"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mb-2 grid grid-cols-7 gap-1">
        {DAY_LABELS.map((day) => (
          <div
            key={day}
            className="py-1 text-center text-xs font-medium text-charcoal-light"
          >
            {day}
          </div>
        ))}
      </div>

      <div className={`grid grid-cols-7 gap-1 ${isLoading ? "opacity-50" : ""}`}>
        {cells.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} />;
          }

          const dateStr = formatDateLocal(new Date(currentYear, currentMonth, day));
          const isAvailable = availableDates.has(dateStr);
          const isSelected = selectedDate === dateStr;
          const isPast = dateStr < today;
          const isToday = dateStr === today;

          return (
            <button
              key={dateStr}
              disabled={!isAvailable || isPast}
              onClick={() => onSelectDate(dateStr)}
              className={`relative flex h-10 items-center justify-center rounded-xl text-sm font-medium transition-all ${
                isSelected
                  ? "bg-olive text-white shadow-sm"
                  : isAvailable && !isPast
                    ? "text-charcoal hover:bg-olive/10"
                    : "cursor-not-allowed text-charcoal-light/40"
              } ${isToday && !isSelected ? "ring-1 ring-terracotta/50" : ""}`}
            >
              {day}
              {isAvailable && !isPast && !isSelected && (
                <span className="absolute bottom-1 h-1 w-1 rounded-full bg-olive" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
