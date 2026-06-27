import { useBookingScheduler } from "../../hooks/useBookingScheduler";
import { Button } from "../ui/Button";
import { SectionHeader } from "../ui/SectionHeader";
import { BookingConfirmationView } from "../scheduling/BookingConfirmation";
import { BookingForm } from "../scheduling/BookingForm";
import { CalendarWidget } from "../scheduling/CalendarWidget";
import { TimeSlotPicker } from "../scheduling/TimeSlotPicker";

export function SchedulerSection() {
  const scheduler = useBookingScheduler();

  const getSlotTime = (slotId: string): string => {
    const slots = scheduler.getSlotsForDate(scheduler.selectedDate ?? "");
    const slot = slots.find((s) => s.id === slotId);
    if (!slot) return "";
    const [hours] = slot.startTime.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;
    return `${displayHours}:00 ${period}`;
  };

  return (
    <section id="schedule" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Client Portal"
        title="Schedule a Consultation"
        subtitle="Pick a date and time that works for you. Our team will confirm your appointment within 24 hours."
        align="center"
      />

      <div className="mx-auto max-w-3xl">
        {scheduler.step === "confirmation" && scheduler.confirmation ? (
          <BookingConfirmationView
            confirmation={scheduler.confirmation}
            onReset={scheduler.reset}
          />
        ) : scheduler.step === "form" && scheduler.selectedDate && scheduler.selectedSlotId ? (
          <BookingForm
            formData={scheduler.formData}
            selectedDate={scheduler.selectedDate}
            selectedSlotId={scheduler.selectedSlotId}
            getSlotTime={getSlotTime}
            onFieldChange={scheduler.setFormField}
            onSubmit={scheduler.submitBooking}
            onBack={scheduler.goBackToCalendar}
            isLoading={scheduler.isLoading}
            error={scheduler.error}
          />
        ) : (
          <div className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <CalendarWidget
                availableDays={scheduler.availableDays}
                selectedDate={scheduler.selectedDate}
                currentMonth={scheduler.currentMonth}
                currentYear={scheduler.currentYear}
                onSelectDate={scheduler.selectDate}
                onChangeMonth={scheduler.changeMonth}
                isLoading={scheduler.isLoading}
              />
              <TimeSlotPicker
                slots={scheduler.getSlotsForDate(scheduler.selectedDate ?? "")}
                selectedSlotId={scheduler.selectedSlotId}
                onSelectSlot={scheduler.selectSlot}
                selectedDate={scheduler.selectedDate}
              />
            </div>

            {scheduler.error && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                {scheduler.error}
              </p>
            )}

            <Button
              onClick={scheduler.goToForm}
              disabled={!scheduler.selectedDate || !scheduler.selectedSlotId}
              className="w-full"
              size="lg"
            >
              Continue to Details
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
