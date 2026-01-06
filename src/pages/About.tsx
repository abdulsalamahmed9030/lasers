import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { CTASection } from "@/components/home/CTASection";
import { Check, Heart, Award, Users } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We use only the most advanced laser technology to deliver outstanding results.",
  },
  {
    icon: Heart,
    title: "Care",
    description: "Your comfort and satisfaction are our top priorities at every step.",
  },
  {
    icon: Users,
    title: "Consistency",
    description: "You'll be treated by the same experienced professional on each visit.",
  },
];

const About = () => {
  return (
    <Layout>
      <PageHeader
        badge="About Us"
        title="Our Mission & Values"
        description="Bringing the most advanced laser hair removal technology combined with experienced specialists to help you achieve silky smooth skin."
      />

      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Story</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                Dedicated to Your Smooth Skin Journey
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  At Affordable Laser, our mission is to bring the most advanced laser hair removal technology combined with an experienced laser hair removal specialist to every client who walks through our doors.
                </p>
                <p>
                  We believe that everyone deserves access to high-quality, professional laser hair removal services without breaking the bank. That's why we've built our practice on three core principles: affordability, professionalism, and consistency of care.
                </p>
                <p>
                  When you choose Affordable Laser, you're not just getting a treatment – you're getting a partner in your journey to smooth, hair-free skin. Our experienced team takes the time to understand your unique needs and create a personalized treatment plan that delivers real results.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden gradient-hero flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                    <Award className="w-12 h-12 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-primary-foreground mb-2">
                    15+ Years
                  </h3>
                  <p className="text-primary-foreground/70">
                    of professional experience
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-silver-light rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 gradient-soft">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Values</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
              What Sets Us Apart
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-8 rounded-2xl bg-card shadow-soft">
                <div className="w-16 h-16 mx-auto mb-6 rounded-xl gradient-hero flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Commitment</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
                Why Clients Trust Us
              </h2>
            </div>

            <div className="space-y-4">
              {[
                "Advanced laser technology for all skin types",
                "Experienced and certified specialists",
                "Personalized treatment plans",
                "Comfortable and welcoming environment",
                "Transparent pricing with no hidden fees",
                "Consistent care from the same professional",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default About;
