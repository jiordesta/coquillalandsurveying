import { ArrowLeft } from "lucide-react";
import { SURVEY_TYPE_LABELS } from "../../constants/navigation";
import type { BookingFormData, SurveyType } from "../../types/booking";
import { Button } from "../ui/Button";

interface BookingFormProps {
  formData: BookingFormData;
  selectedDate: string;
  selectedSlotId: string;
  getSlotTime: (slotId: string) => string;
  onFieldChange: <K extends keyof BookingFormData>(
    field: K,
    value: BookingFormData[K],
  ) => void;
  onSubmit: () => void;
  onBack: () => void;
  isLoading: boolean;
  error: string | null;
}

const SURVEY_TYPES: SurveyType[] = [
  "boundary",
  "topographic",
  "construction",
  "drone-mapping",
  "consultation",
];

export function BookingForm({
  formData,
  selectedDate,
  selectedSlotId,
  getSlotTime,
  onFieldChange,
  onSubmit,
  onBack,
  isLoading,
  error,
}: BookingFormProps) {
  const formattedDate = new Date(selectedDate + "T12:00:00").toLocaleDateString(
    "en-US",
    { weekday: "long", month: "long", day: "numeric" },
  );

  const isValid =
    formData.name.trim() &&
    formData.email.trim() &&
    formData.propertyAddress.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-charcoal-light transition-colors hover:text-olive"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to calendar
      </button>

      <div className="rounded-2xl bg-olive/5 px-4 py-3 text-sm">
        <span className="font-medium text-olive">{formattedDate}</span>
        <span className="mx-2 text-charcoal-light">·</span>
        <span className="text-charcoal">{getSlotTime(selectedSlotId)}</span>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal">
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => onFieldChange("name", e.target.value)}
            placeholder="John Smith"
            className="w-full rounded-xl border border-cream-muted bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light/50 focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => onFieldChange("email", e.target.value)}
            placeholder="john@example.com"
            className="w-full rounded-xl border border-cream-muted bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light/50 focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
          />
        </div>

        <div>
          <label htmlFor="address" className="mb-1.5 block text-sm font-medium text-charcoal">
            Property Address *
          </label>
          <input
            id="address"
            type="text"
            value={formData.propertyAddress}
            onChange={(e) => onFieldChange("propertyAddress", e.target.value)}
            placeholder="123 Main St, City, State"
            className="w-full rounded-xl border border-cream-muted bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light/50 focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
          />
        </div>

        <div>
          <label htmlFor="surveyType" className="mb-1.5 block text-sm font-medium text-charcoal">
            Survey Type *
          </label>
          <select
            id="surveyType"
            value={formData.surveyType}
            onChange={(e) => onFieldChange("surveyType", e.target.value as SurveyType)}
            className="w-full rounded-xl border border-cream-muted bg-white px-4 py-3 text-sm text-charcoal focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
          >
            {SURVEY_TYPES.map((type) => (
              <option key={type} value={type}>
                {SURVEY_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-charcoal">
            Additional Notes
          </label>
          <textarea
            id="notes"
            value={formData.notes ?? ""}
            onChange={(e) => onFieldChange("notes", e.target.value)}
            placeholder="Tell us about your property or project..."
            rows={3}
            className="w-full resize-none rounded-xl border border-cream-muted bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light/50 focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
          />
        </div>
      </div>

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      )}

      <Button
        onClick={onSubmit}
        disabled={!isValid || isLoading}
        className="w-full"
        size="lg"
      >
        {isLoading ? "Confirming..." : "Confirm Booking"}
      </Button>
    </div>
  );
}
