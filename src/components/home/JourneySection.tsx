import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Sparkles } from "lucide-react";

const benefits = [
  "Quick & effective treatments",
  "Non-invasive procedure",
  "No more waxing, shaving, plucking, or bleaching",
  "Same professional on each visit",
  "Highest quality laser technology",
];

export function JourneySection() {
  return (
    <section className="py-20 lg:py-28 gradient-soft">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Content */}
          <div>
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Your Journey Begins Here
            </span>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
              Silky Smooth Skin Awaits You
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              If you're like most men and women who want hair-free and silky smooth skin,
              you are at the right place. At Affordable Laser, we offer the highest quality
              laser hair removal technology. You will be treated by the same professional
              on each visit.
            </p>

            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>

            <Button asChild size="lg" className="group">
              <Link to="/about">
                Learn More About Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elevated relative">

              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/journey-laser.jpg')",
                }}
              />

              {/* Overlay for contrast */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-slate-900/80" />

              {/* Content */}
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Sparkles className="w-12 h-12 text-white" />
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-white mb-2">
                    Advanced Technology
                  </h3>

                  <p className="text-white/70">
                    Safe, effective, and comfortable treatments
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-silver-light rounded-2xl -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
}
