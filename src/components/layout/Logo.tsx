import { MapPin } from "lucide-react";

interface LogoProps {
  compact?: boolean;
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-olive/10">
        <MapPin className="h-5 w-5 text-olive" strokeWidth={2} />
      </div>
      {!compact && (
        <div className="leading-tight">
          <span className="block font-serif text-lg font-semibold text-charcoal">
            Coquilla
          </span>
          <span className="block text-xs tracking-wide text-charcoal-light uppercase">
            Surveying Services
          </span>
        </div>
      )}
    </div>
  );
}
