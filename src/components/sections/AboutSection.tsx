export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-medium tracking-wide text-terracotta uppercase">
            About Us
          </p>
          <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Local expertise, professional precision
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-charcoal-light">
            Coquilla Surveying Services has been the trusted partner for landowners,
            developers, and municipalities across the region. Our team combines
            decades of field experience with cutting-edge GNSS and drone technology
            to deliver survey results you can rely on.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-charcoal-light">
            Whether you need a simple boundary determination or a comprehensive
            topographic map, we treat every project with the same attention to
            detail and commitment to accuracy.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: "15+", label: "Years of experience" },
            { value: "2,500+", label: "Surveys completed" },
            { value: "±1cm", label: "GNSS accuracy" },
            { value: "100%", label: "Licensed & insured" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="rounded-3xl border border-cream-muted bg-white p-6 text-center"
            >
              <p className="font-serif text-3xl font-semibold text-olive">{value}</p>
              <p className="mt-1 text-sm text-charcoal-light">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
