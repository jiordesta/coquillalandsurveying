import { useCallback, useEffect, useState } from "react";
import { calendarService } from "../services/calendarService";
import type {
  AvailableDay,
  BookingConfirmation,
  BookingFormData,
  BookingStep,
} from "../types/booking";

interface UseBookingSchedulerReturn {
  step: BookingStep;
  availableDays: AvailableDay[];
  selectedDate: string | null;
  selectedSlotId: string | null;
  formData: BookingFormData;
  confirmation: BookingConfirmation | null;
  isLoading: boolean;
  error: string | null;
  currentMonth: number;
  currentYear: number;
  setFormField: <K extends keyof BookingFormData>(
    field: K,
    value: BookingFormData[K],
  ) => void;
  selectDate: (date: string) => void;
  selectSlot: (slotId: string) => void;
  goToForm: () => void;
  goBackToCalendar: () => void;
  submitBooking: () => Promise<void>;
  reset: () => void;
  changeMonth: (delta: number) => void;
  getSlotsForDate: (date: string) => AvailableDay["slots"];
}

const INITIAL_FORM: BookingFormData = {
  name: "",
  email: "",
  propertyAddress: "",
  surveyType: "consultation",
};

export function useBookingScheduler(): UseBookingSchedulerReturn {
  const today = new Date();
  const [step, setStep] = useState<BookingStep>("calendar");
  const [availableDays, setAvailableDays] = useState<AvailableDay[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [formData, setFormData] = useState<BookingFormData>(INITIAL_FORM);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const loadAvailability = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const days = await calendarService.getAvailableDays(currentMonth, currentYear);
      setAvailableDays(days);
    } catch {
      setError("Unable to load availability. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [currentMonth, currentYear]);

  useEffect(() => {
    loadAvailability();
  }, [loadAvailability]);

  const setFormField = useCallback(
    <K extends keyof BookingFormData>(field: K, value: BookingFormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const selectDate = useCallback((date: string) => {
    setSelectedDate(date);
    setSelectedSlotId(null);
  }, []);

  const selectSlot = useCallback((slotId: string) => {
    setSelectedSlotId(slotId);
  }, []);

  const goToForm = useCallback(() => {
    if (selectedDate && selectedSlotId) {
      setStep("form");
      setError(null);
    }
  }, [selectedDate, selectedSlotId]);

  const goBackToCalendar = useCallback(() => {
    setStep("calendar");
    setError(null);
  }, []);

  const submitBooking = useCallback(async () => {
    if (!selectedDate || !selectedSlotId) return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await calendarService.createBooking({
        ...formData,
        date: selectedDate,
        slotId: selectedSlotId,
      });
      setConfirmation(result);
      setStep("confirmation");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [selectedDate, selectedSlotId, formData]);

  const reset = useCallback(() => {
    setStep("calendar");
    setSelectedDate(null);
    setSelectedSlotId(null);
    setFormData(INITIAL_FORM);
    setConfirmation(null);
    setError(null);
    loadAvailability();
  }, [loadAvailability]);

  const changeMonth = useCallback((delta: number) => {
    setCurrentMonth((prev) => {
      let newMonth = prev + delta;
      let newYear = currentYear;

      if (newMonth > 11) {
        newMonth = 0;
        newYear += 1;
      } else if (newMonth < 0) {
        newMonth = 11;
        newYear -= 1;
      }

      setCurrentYear(newYear);
      setSelectedDate(null);
      setSelectedSlotId(null);
      return newMonth;
    });
  }, [currentYear]);

  const getSlotsForDate = useCallback(
    (date: string) => {
      return availableDays.find((d) => d.date === date)?.slots ?? [];
    },
    [availableDays],
  );

  return {
    step,
    availableDays,
    selectedDate,
    selectedSlotId,
    formData,
    confirmation,
    isLoading,
    error,
    currentMonth,
    currentYear,
    setFormField,
    selectDate,
    selectSlot,
    goToForm,
    goBackToCalendar,
    submitBooking,
    reset,
    changeMonth,
    getSlotsForDate,
  };
}
