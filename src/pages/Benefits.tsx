import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { CTASection } from "@/components/home/CTASection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, DollarSign, Heart, Sparkles, Zap, Shield, Star, Check } from "lucide-react";

const mainBenefits = [
  {
    icon: Sparkles,
    title: "Long-Term Hair Reduction",
    description: "Unlike temporary solutions, laser hair removal provides permanent reduction. Most clients see 80-90% permanent hair loss after completing their treatment series.",
  },
  {
    icon: Heart,
    title: "Smooth, Silky Skin",
    description: "Enjoy consistently smooth skin without the stubble, ingrown hairs, or irritation that comes with shaving and waxing. Wake up every day feeling confident.",
  },
  {
    icon: Clock,
    title: "Time-Saving",
    description: "Stop spending hours every week on hair removal. After your treatment series, you'll have more time for the things that matter most to you.",
  },
  {
    icon: DollarSign,
    title: "Cost-Effective",
    description: "When you add up the lifetime cost of razors, shaving cream, and waxing appointments, laser hair removal is the more economical choice in the long run.",
  },
  {
    icon: Zap,
    title: "Quick Treatments",
    description: "Sessions are surprisingly fast – small areas like the upper lip take just minutes, while larger areas like legs can be completed in under an hour.",
  },
  {
    icon: Shield,
    title: "Safe & Non-Invasive",
    description: "Our FDA-approved technology is safe for all skin types. There's no surgery, no needles, and no downtime – you can return to your daily activities immediately.",
  },
];

const comparisonData = [
  { method: "Shaving", frequency: "Every 1-3 days", pain: "Risk of cuts", longevity: "Hours to days" },
  { method: "Waxing", frequency: "Every 3-6 weeks", pain: "Moderate to high", longevity: "3-6 weeks" },
  { method: "Plucking", frequency: "Ongoing", pain: "Moderate", longevity: "2-6 weeks" },
  { method: "Laser", frequency: "6-8 sessions", pain: "Minimal", longevity: "Permanent" },
];

const Benefits = () => {
  return (
    <Layout>
      <PageHeader
        badge="Benefits"
        title="The Benefits of Laser Hair Removal"
        description="Discover why laser hair removal is the preferred choice for permanent hair reduction and smooth, beautiful skin."
      />

      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainBenefits.map((benefit, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-background border border-border hover:border-primary/20 hover:shadow-card transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 gradient-soft">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Comparison</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
              Laser vs. Traditional Methods
            </h2>
            <p className="text-lg text-muted-foreground">
              See how laser hair removal compares to traditional hair removal methods.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="gradient-hero">
                      <th className="px-6 py-4 text-left text-primary-foreground font-semibold">Method</th>
                      <th className="px-6 py-4 text-left text-primary-foreground font-semibold">Frequency</th>
                      <th className="px-6 py-4 text-left text-primary-foreground font-semibold">Discomfort</th>
                      <th className="px-6 py-4 text-left text-primary-foreground font-semibold">Results Last</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((row, index) => (
                      <tr key={index} className={`${row.method === "Laser" ? "bg-primary/5" : "bg-background"} border-t border-border`}>
                        <td className="px-6 py-4">
                          <span className={`font-medium ${row.method === "Laser" ? "text-primary" : "text-foreground"}`}>
                            {row.method}
                            {row.method === "Laser" && <Star className="w-4 h-4 inline ml-2 text-primary" />}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{row.frequency}</td>
                        <td className="px-6 py-4 text-muted-foreground">{row.pain}</td>
                        <td className="px-6 py-4">
                          <span className={row.method === "Laser" ? "text-primary font-semibold" : "text-muted-foreground"}>
                            {row.longevity}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">No More</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                Say Goodbye To...
              </h2>
              <div className="space-y-4">
                {[
                  "Daily shaving routines",
                  "Painful waxing appointments",
                  "Razor burn and irritation",
                  "Ingrown hairs and bumps",
                  "Stubble and regrowth",
                  "Expensive razors and products",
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

            <div className="text-center">
              <div className="p-10 rounded-2xl gradient-hero">
                <Sparkles className="w-16 h-16 text-primary-foreground mx-auto mb-6" />
                <h3 className="font-display text-2xl font-bold text-primary-foreground mb-4">
                  Ready for Smooth Skin?
                </h3>
                <p className="text-primary-foreground/80 mb-8">
                  Join thousands of satisfied clients who have made the switch to laser hair removal.
                </p>
                <Button asChild size="lg" variant="heroOutline" className="group">
                  <Link to="/client-forms">
                    Book Your Consultation
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Benefits;
