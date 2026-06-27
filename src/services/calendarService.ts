import type {
  AvailableDay,
  BookingConfirmation,
  BookingRequest,
} from "../types/booking";
import { formatDateLocal, startOfToday } from "../utils/date";

const WORK_START = 8;
const WORK_END = 17;

function generateSlots(date: Date): AvailableDay["slots"] {
  const day = date.getDay();
  if (day === 0 || day === 6) return [];

  const slots: AvailableDay["slots"] = [];
  const dateStr = formatDateLocal(date);

  for (let hour = WORK_START; hour < WORK_END; hour++) {
    const startTime = `${hour.toString().padStart(2, "0")}:00`;
    const endTime = `${(hour + 1).toString().padStart(2, "0")}:00`;
    const seed = date.getDate() + hour;
    const available = seed % 3 !== 0 && seed % 5 !== 0;

    slots.push({
      id: `${dateStr}-${startTime}`,
      startTime,
      endTime,
      available,
    });
  }

  return slots;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const calendarService = {
  async getAvailableDays(month: number, year: number): Promise<AvailableDay[]> {
    await delay(400);

    const days: AvailableDay[] = [];
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      if (date < startOfToday()) continue;

      const slots = generateSlots(date);
      if (slots.some((s) => s.available)) {
        days.push({
          date: formatDateLocal(date),
          slots,
        });
      }
    }

    return days;
  },

  async createBooking(request: BookingRequest): Promise<BookingConfirmation> {
    await delay(800);

    const day = await this.getAvailableDays(
      new Date(request.date).getMonth(),
      new Date(request.date).getFullYear(),
    );
    const slot = day
      .find((d) => d.date === request.date)
      ?.slots.find((s) => s.id === request.slotId);

    if (!slot?.available) {
      throw new Error("This time slot is no longer available. Please select another.");
    }

    return {
      id: `BK-${Date.now().toString(36).toUpperCase()}`,
      date: request.date,
      startTime: slot.startTime,
      endTime: slot.endTime,
      surveyType: request.surveyType,
      name: request.name,
      email: request.email,
      propertyAddress: request.propertyAddress,
    };
  },
};
