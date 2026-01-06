import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { CTASection } from "@/components/home/CTASection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Users, Sparkles } from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Consultation",
    description: "Meet with our specialist to discuss your goals, assess your skin type, and create a personalized treatment plan.",
  },
  {
    number: "02",
    title: "Preparation",
    description: "The treatment area is cleaned and a cooling gel may be applied for your comfort.",
  },
  {
    number: "03",
    title: "Treatment",
    description: "The laser targets hair follicles with precise pulses of light, disabling future hair growth.",
  },
  {
    number: "04",
    title: "Results",
    description: "Over the following weeks, treated hair falls out and you'll notice smoother, hair-free skin.",
  },
];

const LaserHairRemoval = () => {
  return (
    <Layout>
      <PageHeader
        badge="Laser Hair Removal"
        title="How Laser Hair Removal Works"
        description="Discover the science behind our advanced laser technology and how it delivers permanent hair reduction safely and effectively."
      />

      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">The Technology</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                World-Leading Laser Technology
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Laser hair removal uses concentrated light energy to target the pigment (melanin) in hair follicles. The light is absorbed by the melanin and converted to heat, which damages the follicle and inhibits future hair growth.
                </p>
                <p>
                  Our advanced laser systems are designed to work safely and effectively on all skin types, from fair to dark. The built-in cooling technology ensures your comfort throughout the treatment.
                </p>
                <p>
                  Unlike shaving, waxing, or plucking, laser hair removal provides long-lasting results by targeting the root cause of hair growth. Most clients see significant permanent hair reduction after a series of treatments.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden gradient-hero flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                    <Sparkles className="w-12 h-12 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-primary-foreground mb-2">
                    90% Hair Reduction
                  </h3>
                  <p className="text-primary-foreground/70">
                    Typical results after full treatment
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-silver-light rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 gradient-soft">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">The Process</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
              Your Treatment Journey
            </h2>
            <p className="text-lg text-muted-foreground">
              From your first consultation to your final results, we guide you through every step.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="p-6 rounded-2xl bg-card shadow-soft h-full">
                  <span className="font-display text-4xl font-bold text-primary/20">{step.number}</span>
                  <h3 className="font-display text-xl font-semibold text-foreground mt-4 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 text-primary/30">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">For Everyone</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                Who Is It For?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our laser hair removal treatments are suitable for both men and women who want to eliminate unwanted hair. Whether you're tired of daily shaving or want to address specific areas, we can help.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-background border border-border">
                  <Users className="w-10 h-10 text-primary mb-4" />
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">For Women</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      Bikini & Brazilian
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      Legs & Arms
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      Face & Underarms
                    </li>
                  </ul>
                </div>
                <div className="p-6 rounded-xl bg-background border border-border">
                  <Users className="w-10 h-10 text-primary mb-4" />
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">For Men</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      Back & Chest
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      Shoulders & Arms
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      Neck & Face
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Why Choose Us</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                What Makes Us Different
              </h2>
              <div className="space-y-4">
                {[
                  "Latest generation laser technology",
                  "Experienced certified specialists",
                  "Customized treatment plans",
                  "Comfortable, cooling technology",
                  "All skin types welcome",
                  "Affordable pricing options",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <Button asChild size="lg" className="mt-8 group">
                <Link to="/client-forms">
                  Book Your Consultation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default LaserHairRemoval;
