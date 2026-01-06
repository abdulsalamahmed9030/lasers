import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/laser-hero.jpg')",
        }}
      />

      {/* Blue + Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/85 via-blue-800/75 to-slate-900/85" />

      {/* Soft Highlight Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.08)_0%,_transparent_50%)]" />

      {/* Decorative Blur Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-fade-up">
            <Sparkles className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">
              World’s Leading Laser Technology
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            Unwanted Hair Gone with the World’s Leading Laser Technology
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Laser hair removal is one of the most popular cosmetic procedures
            performed. Experience permanent results with advanced technology
            and expert care.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Button asChild size="xl" variant="heroOutline" className="group">
              <Link to="/client-forms">
                Book Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>

            <Button asChild size="xl" variant="heroOutline">
              <Link to="/pricing">View Pricing</Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div
            className="mt-12 flex flex-wrap items-center gap-8 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">15+</span>
              </div>
              <span className="text-sm text-white/70">
                Years
                <br />
                Experience
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">5K+</span>
              </div>
              <span className="text-sm text-white/70">
                Happy
                <br />
                Clients
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">98%</span>
              </div>
              <span className="text-sm text-white/70">
                Satisfaction
                <br />
                Rate
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
