import { ArrowRight, Compass } from "lucide-react";
import { SERVICES } from "../../constants/content";
import { Card } from "../ui/Card";
import { SectionHeader } from "../ui/SectionHeader";

interface ServicesSectionProps {
  onBookSurvey: () => void;
}

export function ServicesSection({ onBookSurvey }: ServicesSectionProps) {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="What We Offer"
        title="Our Services"
        subtitle="Professional surveying solutions tailored to your property and project needs."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service) => (
          <Card key={service.id} hover className="flex flex-col">
            <div className="mb-4 overflow-hidden rounded-2xl">
              <img
                src={service.image}
                alt={service.title}
                className="h-40 w-full object-cover"
              />
            </div>
            <h3 className="font-serif text-xl font-semibold text-charcoal">
              {service.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-light">
              {service.description}
            </p>
            <p className="mt-4 text-sm font-semibold text-terracotta">
              {service.price}
            </p>
          </Card>
        ))}

        <button
          onClick={onBookSurvey}
          className="group flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-olive/30 bg-olive/5 p-6 text-center transition-all hover:border-olive/50 hover:bg-olive/10"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-olive/10">
            <Compass className="h-7 w-7 text-olive" />
          </div>
          <span className="font-serif text-lg font-semibold text-charcoal">
            See all services
          </span>
          <span className="mt-2 flex items-center gap-1 text-sm text-olive group-hover:gap-2 transition-all">
            Book a consultation
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
      </div>
    </section>
  );
}
