import { Clock } from "lucide-react";
import type { TimeSlot } from "../../types/booking";

interface TimeSlotPickerProps {
  slots: TimeSlot[];
  selectedSlotId: string | null;
  onSelectSlot: (slotId: string) => void;
  selectedDate: string | null;
}

function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, "0")} ${period}`;
}

export function TimeSlotPicker({
  slots,
  selectedSlotId,
  onSelectSlot,
  selectedDate,
}: TimeSlotPickerProps) {
  if (!selectedDate) {
    return (
      <div className="flex h-full min-h-[200px] items-center justify-center rounded-2xl border border-dashed border-cream-muted bg-cream-dark/50 p-6 text-center">
        <p className="text-sm text-charcoal-light">
          Select a date to view available time slots
        </p>
      </div>
    );
  }

  const availableSlots = slots.filter((s) => s.available);

  if (availableSlots.length === 0) {
    return (
      <div className="flex h-full min-h-[200px] items-center justify-center rounded-2xl border border-cream-muted bg-white p-6 text-center">
        <p className="text-sm text-charcoal-light">
          No available slots on this date. Please choose another day.
        </p>
      </div>
    );
  }

  const formattedDate = new Date(selectedDate + "T12:00:00").toLocaleDateString(
    "en-US",
    { weekday: "long", month: "long", day: "numeric" },
  );

  return (
    <div className="rounded-2xl border border-cream-muted bg-white p-4">
      <div className="mb-4 flex items-center gap-2">
        <Clock className="h-4 w-4 text-olive" />
        <p className="text-sm font-medium text-charcoal">{formattedDate}</p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {availableSlots.map((slot) => {
          const isSelected = selectedSlotId === slot.id;
          return (
            <button
              key={slot.id}
              onClick={() => onSelectSlot(slot.id)}
              className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                isSelected
                  ? "bg-olive text-white shadow-sm"
                  : "border border-cream-muted text-charcoal hover:border-olive/40 hover:bg-olive/5"
              }`}
            >
              {formatTime(slot.startTime)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
