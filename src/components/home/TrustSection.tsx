import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Users, Award, ArrowRight } from "lucide-react";

export function TrustSection() {
  return (
    <section className="py-20 lg:py-28 gradient-soft">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-8">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Serving Dallas/Ft Worth & Beyond</span>
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Trusted by Clients Across Texas
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-2xl mx-auto">
            We proudly serve clients from the Dallas/Ft Worth metroplex and beyond. Our reputation for excellence has attracted clients from across Texas who trust us with their laser hair removal needs.
          </p>

          <div className="grid sm:grid-cols-3 gap-8 mb-12">
            <div className="p-6 rounded-2xl bg-card shadow-soft">
              <Users className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="font-display text-3xl font-bold text-foreground mb-2">5,000+</h3>
              <p className="text-muted-foreground">Satisfied Clients</p>
            </div>
            <div className="p-6 rounded-2xl bg-card shadow-soft">
              <Award className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="font-display text-3xl font-bold text-foreground mb-2">15+</h3>
              <p className="text-muted-foreground">Years of Experience</p>
            </div>
            <div className="p-6 rounded-2xl bg-card shadow-soft">
              <MapPin className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="font-display text-3xl font-bold text-foreground mb-2">50+</h3>
              <p className="text-muted-foreground">Cities Served</p>
            </div>
          </div>

          <Button asChild size="lg" className="group">
            <Link to="/contact">
              Start Your Journey Today
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
