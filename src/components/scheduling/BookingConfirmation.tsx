import { Calendar, CheckCircle, MapPin } from "lucide-react";
import { SURVEY_TYPE_LABELS } from "../../constants/navigation";
import type { BookingConfirmation } from "../../types/booking";
import { Button } from "../ui/Button";

interface BookingConfirmationViewProps {
  confirmation: BookingConfirmation;
  onReset: () => void;
}

function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, "0")} ${period}`;
}

export function BookingConfirmationView({
  confirmation,
  onReset,
}: BookingConfirmationViewProps) {
  const formattedDate = new Date(confirmation.date + "T12:00:00").toLocaleDateString(
    "en-US",
    { weekday: "long", month: "long", day: "numeric", year: "numeric" },
  );

  return (
    <div className="text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-olive/10">
        <CheckCircle className="h-8 w-8 text-olive" />
      </div>

      <h3 className="font-serif text-2xl font-semibold text-charcoal">
        Booking Confirmed!
      </h3>
      <p className="mt-2 text-sm text-charcoal-light">
        Confirmation #{confirmation.id}
      </p>

      <div className="mt-8 space-y-4 rounded-2xl border border-cream-muted bg-white p-6 text-left">
        <div className="flex items-start gap-3">
          <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-olive" />
          <div>
            <p className="text-sm font-medium text-charcoal">{formattedDate}</p>
            <p className="text-sm text-charcoal-light">
              {formatTime(confirmation.startTime)} – {formatTime(confirmation.endTime)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-olive" />
          <div>
            <p className="text-sm font-medium text-charcoal">
              {SURVEY_TYPE_LABELS[confirmation.surveyType]}
            </p>
            <p className="text-sm text-charcoal-light">{confirmation.propertyAddress}</p>
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-charcoal-light">
        A confirmation email has been sent to{" "}
        <span className="font-medium text-charcoal">{confirmation.email}</span>.
      </p>

      <Button onClick={onReset} variant="secondary" className="mt-8">
        Book Another Survey
      </Button>
    </div>
  );
}
