import {
  Shield,
  Users,
  Eye,
  Sparkles,
  Heart,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Reliable & Professional",
    description: "We turn up when we say we will and complete work on time.",
  },
  {
    icon: Users,
    title: "Experienced Gardeners",
    description: "Over 25 years of hands-on experience in all aspects of gardening.",
  },
  {
    icon: Eye,
    title: "Attention to Detail",
    description: "We take pride in the finer details that make gardens exceptional.",
  },
  {
    icon: Sparkles,
    title: "Clean & Tidy Work",
    description: "We always leave your property spotless after every visit.",
  },
  {
    icon: Heart,
    title: "Friendly Local Service",
    description: "Personable, approachable team who care about your garden.",
  },
  {
    icon: CheckCircle2,
    title: "Fixed Pricing Available",
    description: "No surprises. Get a clear quote before any work begins.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="section-padding bg-secondary">
      <div className="container-narrow mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Trusted by Homeowners Across West London
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              We're a small family business that takes immense pride in every
              garden we work on. When you choose us, you're getting dedicated
              professionals who treat your garden as if it were our own.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="bg-card rounded-2xl p-8 md:p-10 shadow-elevated">
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                  25+
                </div>
                <p className="text-muted-foreground">Years Experience</p>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                  1999
                </div>
                <p className="text-muted-foreground">Established</p>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                  500+
                </div>
                <p className="text-muted-foreground">Happy Customers</p>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-primary mb-2">
                  100%
                </div>
                <p className="text-muted-foreground">Satisfaction Focus</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <blockquote className="text-center">
                <p className="text-foreground italic mb-4">
                  "We treat every garden as if it were our own. Quality work and
                  happy customers are what drive us."
                </p>
                <footer className="text-sm text-muted-foreground">
                  — The West London Gardeners Team
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
