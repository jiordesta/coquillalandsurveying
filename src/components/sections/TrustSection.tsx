import { TRUST_INDICATORS } from "../../constants/content";

export function TrustSection() {
  return (
    <section className="bg-cream-dark">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_INDICATORS.map(({ id, icon: Icon, title, description }) => (
            <div key={id} className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-olive/10">
                <Icon className="h-6 w-6 text-olive" strokeWidth={1.75} />
              </div>
              <h3 className="font-serif text-lg font-semibold text-charcoal">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-light">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
