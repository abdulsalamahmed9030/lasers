import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { ContactForm } from "@/components/shared/ContactForm";
import { Shield, Clock, CheckCircle } from "lucide-react";

const ClientForms = () => {
  return (
    <Layout>
      <PageHeader
        badge="Client Forms"
        title="Book Your Consultation"
        description="Fill out our secure intake form to get started on your journey to smooth, hair-free skin."
      />

      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Get Started</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                Your Information
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Please fill out the form below and one of our specialists will contact you to schedule your free consultation. We'll discuss your goals, answer any questions, and create a personalized treatment plan.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Secure & Private</h3>
                    <p className="text-sm text-muted-foreground">
                      Your information is encrypted and never shared with third parties.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Quick Response</h3>
                    <p className="text-sm text-muted-foreground">
                      We typically respond within 24 hours to schedule your consultation.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">No Obligation</h3>
                    <p className="text-sm text-muted-foreground">
                      Your consultation is completely free with no pressure to commit.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <ContactForm
                showMessage={false}
                title="Intake Form"
                description="Fill out your details and we'll be in touch soon."
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ClientForms;
