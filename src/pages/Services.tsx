import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { CTASection } from "@/components/home/CTASection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Zap, Target } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Full Body Laser Hair Removal",
    description: "Comprehensive treatment for smooth, hair-free skin from head to toe. Perfect for those seeking complete transformation.",
    features: ["Arms & Legs", "Back & Chest", "Bikini Area", "Underarms"],
  },
  {
    icon: Target,
    title: "Face & Neck Treatment",
    description: "Precision treatments for facial hair removal including upper lip, chin, sideburns, and neck areas.",
    features: ["Upper Lip", "Chin", "Sideburns", "Full Face"],
  },
  {
    icon: Shield,
    title: "Sensitive Area Treatment",
    description: "Gentle yet effective treatments for sensitive areas with our advanced cooling technology for maximum comfort.",
    features: ["Bikini Line", "Brazilian", "Underarms", "Inner Thighs"],
  },
  {
    icon: Zap,
    title: "Express Touch-Up Sessions",
    description: "Quick maintenance sessions for previously treated areas to ensure long-lasting, smooth results.",
    features: ["15-30 Minutes", "Targeted Areas", "Maintenance Plans", "Flexible Scheduling"],
  },
];

const Services = () => {
  return (
    <Layout>
      <PageHeader
        badge="Our Services"
        title="Special Services"
        description="Advanced laser treatments using state-of-the-art technology for safe, effective, and comfortable hair removal."
      />

      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-background border border-border hover:border-primary/20 hover:shadow-card transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-sm bg-primary/5 text-primary rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 gradient-soft">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Technology</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                Advanced Laser Equipment
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
                <p>
                  We use only the most advanced laser hair removal technology available. Our equipment is FDA-approved and designed to work effectively on all skin types while ensuring your comfort and safety.
                </p>
                <p>
                  Our lasers feature built-in cooling systems that protect your skin and minimize discomfort during treatment. This advanced technology allows for faster treatments with better results.
                </p>
              </div>
              <Button asChild size="lg" className="group">
                <Link to="/laser-hair-removal">
                  Learn More About Our Technology
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden gradient-hero flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                    <Shield className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-primary-foreground mb-2">
                    FDA Approved
                  </h3>
                  <p className="text-primary-foreground/70">
                    Safe & Effective Technology
                  </p>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-silver-light rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Services;
