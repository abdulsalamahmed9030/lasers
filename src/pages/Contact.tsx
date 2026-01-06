import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { ContactForm } from "@/components/shared/ContactForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    content: "903-519-9882",
    href: "tel:903-519-9882",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@affordablelasertexas.com",
    href: "mailto:info@affordablelasertexas.com",
  },
  {
    icon: MapPin,
    title: "Location",
    content: "Dallas/Ft Worth Metroplex, Texas",
    href: null,
  },
  {
    icon: Clock,
    title: "Hours",
    content: "Mon-Sat: 9am - 7pm",
    href: null,
  },
];

const Contact = () => {
  return (
    <Layout>
      <PageHeader
        badge="Contact Us"
        title="Start Your Laser Journey Today"
        description="We're here to answer your questions and help you achieve smooth, hair-free skin. Reach out today!"
      />

      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Get in Touch</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                We'd Love to Hear From You
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10">
                Have questions about our services, pricing, or what to expect during treatment? Our friendly team is here to help. Reach out by phone, email, or fill out the form and we'll get back to you promptly.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="p-6 rounded-xl bg-background border border-border">
                    <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center mb-4">
                      <info.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-primary hover:underline"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-muted-foreground">{info.content}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <ContactForm
                showMessage={true}
                title="Send Us a Message"
                description="Fill out the form below and we'll get back to you as soon as possible."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 gradient-soft">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Visit Us</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
              Serving the Dallas/Ft Worth Area
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We proudly serve clients from across the Dallas/Ft Worth metroplex and beyond. Whether you're local or traveling from outside the area, we're here to provide you with the best laser hair removal experience.
            </p>
            <div className="aspect-video rounded-2xl overflow-hidden shadow-card gradient-hero flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="w-16 h-16 text-primary-foreground mx-auto mb-4" />
                <h3 className="font-display text-2xl font-semibold text-primary-foreground mb-2">
                  Dallas/Ft Worth, Texas
                </h3>
                <p className="text-primary-foreground/70">
                  Contact us for our exact location
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
