import { Award, Clock, Heart } from "lucide-react";
import { Button } from "../ui/Button";

interface HeroSectionProps {
  onBookSurvey: () => void;
  onViewServices: () => void;
}

const trustIcons = {
  award: Award,
  clock: Clock,
  heart: Heart,
};

export function HeroSection({ onBookSurvey, onViewServices }: HeroSectionProps) {
  return (
    <section id="home" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="mb-3 text-sm font-medium text-terracotta">
            Welcome, landowner 👋
          </p>
          <h1 className="font-serif text-4xl leading-tight font-semibold text-charcoal sm:text-5xl lg:text-[3.25rem]">
            Precision Mapping &amp; Land Surveying, Trusted Locally.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-charcoal-light">
            From boundary surveys to drone mapping — accurate results delivered
            with the care and expertise your property deserves.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" onClick={onBookSurvey}>
              Book a Consultation
            </Button>
            <Button size="lg" variant="secondary" onClick={onViewServices}>
              View Our Services
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-6">
            {[
              { icon: "award" as const, label: "Licensed pros" },
              { icon: "clock" as const, label: "Fast turnaround" },
              { icon: "heart" as const, label: "Local & trusted" },
            ].map(({ icon, label }) => {
              const Icon = trustIcons[icon];
              return (
                <div key={label} className="flex items-center gap-2 text-sm text-charcoal-light">
                  <Icon className="h-4 w-4 text-olive" strokeWidth={1.75} />
                  <span>{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-olive/5" />
            <img
              src="/images/hero-surveyor.jpg"
              alt="Professional surveyor using a total station on a scenic sunlit landscape"
              className="relative w-full rounded-[1.75rem] object-cover shadow-xl"
              style={{ aspectRatio: "4/3" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
