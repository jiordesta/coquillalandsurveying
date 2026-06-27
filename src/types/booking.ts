export type SurveyType =
  | "boundary"
  | "topographic"
  | "construction"
  | "drone-mapping"
  | "consultation";

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface AvailableDay {
  date: string;
  slots: TimeSlot[];
}

export interface BookingFormData {
  name: string;
  email: string;
  propertyAddress: string;
  surveyType: SurveyType;
  notes?: string;
}

export interface BookingRequest extends BookingFormData {
  date: string;
  slotId: string;
}

export interface BookingConfirmation {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  surveyType: SurveyType;
  name: string;
  email: string;
  propertyAddress: string;
}

export type BookingStep = "calendar" | "form" | "confirmation";
