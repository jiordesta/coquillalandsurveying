import { Heart, Mail, Phone, Share2 } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-terracotta-muted">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:items-center">
          <div className="flex justify-center md:justify-start">
            <img
              src="/images/footer-illustration.jpg"
              alt="Stylized illustration of land plots and topography"
              className="h-28 w-auto rounded-2xl object-cover"
            />
          </div>

          <div className="text-center">
            <p className="font-serif text-xl text-charcoal">
              Mapping your land with care
            </p>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-charcoal-light">
              Proudly serving our community
              <Heart className="h-4 w-4 fill-terracotta text-terracotta" />
            </p>
            <div className="mt-4 flex flex-col items-center gap-2 text-sm text-charcoal-light sm:flex-row sm:justify-center sm:gap-6">
              <a href="tel:+15551234567" className="flex items-center gap-1.5 hover:text-olive">
                <Phone className="h-4 w-4" />
                (555) 123-4567
              </a>
              <a href="mailto:info@coquillasurveying.com" className="flex items-center gap-1.5 hover:text-olive">
                <Mail className="h-4 w-4" />
                info@coquillasurveying.com
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 md:items-end">
            <p className="text-sm font-medium text-charcoal">Follow us</p>
            <div className="flex gap-3">
              {[
                { label: "Facebook" },
                { label: "Instagram" },
              ].map(({ label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/60 text-olive transition-colors hover:bg-white hover:text-olive-dark"
                >
                  <Share2 className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="text-xs text-charcoal-light">@coquillasurveying</p>
          </div>
        </div>

        <div className="mt-10 border-t border-terracotta/20 pt-6 text-center text-xs text-charcoal-light">
          © {new Date().getFullYear()} Coquilla Surveying Services. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
