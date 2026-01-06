import { Link } from "react-router-dom";
import { Zap, Clock, DollarSign, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    icon: Zap,
    title: "Quick & Effective",
    description: "Sessions are fast, typically 15-60 minutes depending on the area.",
  },
  {
    icon: Heart,
    title: "Non-Invasive",
    description: "No surgery, no downtime. Get back to your day immediately.",
  },
  {
    icon: Clock,
    title: "Time-Saving",
    description: "Say goodbye to daily shaving and monthly waxing appointments.",
  },
  {
    icon: DollarSign,
    title: "Cost-Effective",
    description: "Long-term savings compared to a lifetime of razors and waxing.",
  },
];

export function BenefitsPreview() {
  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Why Choose Laser</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Benefits That Last a Lifetime
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover why thousands of clients trust us for their laser hair removal journey.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-background border border-border hover:border-primary/20 hover:shadow-card transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <benefit.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link to="/benefits">View All Benefits</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
