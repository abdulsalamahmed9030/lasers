import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/cta-laser.jpg')",
        }}
      />

      {/* Blue / Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-blue-800/80 to-slate-900/90" />

      {/* Soft Highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(255,255,255,0.08)_0%,_transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Start Your Laser Journey?
          </h2>

          <p className="text-lg text-white/80 mb-10 leading-relaxed">
            Book your free consultation today and take the first step towards
            smooth, hair-free skin. Our expert team is ready to create a
            personalized treatment plan just for you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button asChild size="xl" variant="heroOutline" className="group">
              <Link to="/client-forms">
                Book Free Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>

            <Button asChild size="xl" variant="heroOutline">
              <a href="tel:903-519-9882" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call 903-519-9882
              </a>
            </Button>
          </div>

          <p className="text-sm text-white/60">
            Free consultation • No obligation • Same-day appointments available
          </p>
        </div>
      </div>
    </section>
  );
}
