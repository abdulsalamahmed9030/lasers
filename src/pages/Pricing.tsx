import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { CTASection } from "@/components/home/CTASection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Star } from "lucide-react";

const pricingCategories = [
  {
    title: "Face & Neck",
    description: "Precision treatments for facial areas",
    items: [
      { name: "Upper Lip", price: "$35" },
      { name: "Chin", price: "$40" },
      { name: "Full Face", price: "$150" },
      { name: "Neck", price: "$75" },
      { name: "Sideburns", price: "$50" },
    ],
  },
  {
    title: "Body - Small Areas",
    description: "Quick treatments for smaller zones",
    items: [
      { name: "Underarms", price: "$60" },
      { name: "Bikini Line", price: "$75" },
      { name: "Brazilian", price: "$125" },
      { name: "Hands or Feet", price: "$45" },
      { name: "Areola", price: "$35" },
    ],
  },
  {
    title: "Body - Large Areas",
    description: "Comprehensive coverage for larger zones",
    items: [
      { name: "Full Legs", price: "$275" },
      { name: "Half Legs", price: "$150" },
      { name: "Full Arms", price: "$175" },
      { name: "Half Arms", price: "$100" },
      { name: "Full Back", price: "$250" },
    ],
  },
  {
    title: "Body - Extra Large",
    description: "Full coverage treatments",
    items: [
      { name: "Chest", price: "$175" },
      { name: "Abdomen", price: "$150" },
      { name: "Shoulders", price: "$125" },
      { name: "Full Body (Women)", price: "$750" },
      { name: "Full Body (Men)", price: "$850" },
    ],
  },
];

const packages = [
  {
    name: "Starter Package",
    description: "Perfect for trying laser hair removal",
    sessions: "3 Sessions",
    discount: "10% Off",
    popular: false,
  },
  {
    name: "Complete Package",
    description: "Most popular choice for best results",
    sessions: "6 Sessions",
    discount: "20% Off",
    popular: true,
  },
  {
    name: "Maintenance Package",
    description: "Keep your smooth skin year-round",
    sessions: "12 Sessions",
    discount: "30% Off",
    popular: false,
  },
];

const Pricing = () => {
  return (
    <Layout>
      <PageHeader
        badge="Pricing"
        title="Transparent Pricing"
        description="Clear, honest pricing with no hidden fees. We believe in affordable luxury for everyone."
      />

      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Per Session</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
              Treatment Pricing
            </h2>
            <p className="text-lg text-muted-foreground">
              Prices shown are per session. Package discounts available.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {pricingCategories.map((category, index) => (
              <div key={index} className="p-8 rounded-2xl bg-background border border-border">
                <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                  {category.title}
                </h3>
                <p className="text-muted-foreground mb-6">{category.description}</p>
                <div className="space-y-3">
                  {category.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                      <span className="text-foreground">{item.name}</span>
                      <span className="font-semibold text-primary">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 gradient-soft">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Save More</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
              Package Discounts
            </h2>
            <p className="text-lg text-muted-foreground">
              Book multiple sessions and save. The more you book, the more you save.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl ${
                  pkg.popular
                    ? "gradient-hero text-primary-foreground scale-105"
                    : "bg-card border border-border"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary-foreground text-primary text-sm font-semibold flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Most Popular
                  </div>
                )}
                <div className="text-center">
                  <h3 className={`font-display text-xl font-semibold mb-2 ${pkg.popular ? "text-primary-foreground" : "text-foreground"}`}>
                    {pkg.name}
                  </h3>
                  <p className={`text-sm mb-4 ${pkg.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {pkg.description}
                  </p>
                  <div className={`text-3xl font-bold mb-2 ${pkg.popular ? "text-primary-foreground" : "text-primary"}`}>
                    {pkg.sessions}
                  </div>
                  <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    pkg.popular
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-primary/10 text-primary"
                  }`}>
                    {pkg.discount}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Get Started</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
              Ready for a Personalized Quote?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Every person is unique. Contact us for a free consultation and personalized treatment plan tailored to your specific needs and goals.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Button asChild size="lg" className="group">
                <Link to="/client-forms">
                  Book Free Consultation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                Free consultation
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                No hidden fees
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                Flexible payment plans
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Pricing;
