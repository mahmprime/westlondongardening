import { MapPin } from "lucide-react";

const areas = [
  { name: "West Ealing", highlight: true },
  { name: "Ealing", highlight: false },
  { name: "Acton", highlight: false },
  { name: "Harrow", highlight: true },
  { name: "Richmond", highlight: true },
  { name: "Twickenham", highlight: true },
  { name: "Chiswick", highlight: false },
  { name: "Hounslow", highlight: false },
  { name: "Isleworth", highlight: false },
  { name: "Brentford", highlight: false },
  { name: "Southall", highlight: false },
  { name: "Hanwell", highlight: false },
];

const AreasWeCover = () => {
  return (
    <section id="areas" className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Service Areas
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Areas We Cover
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Based in West Ealing, we serve homeowners and businesses across West
            London and surrounding areas.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {areas.map((area, index) => (
            <div
              key={index}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                area.highlight
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-primary/10"
              }`}
            >
              <MapPin className="h-4 w-4" />
              <span className="font-medium">{area.name}</span>
            </div>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-8">
          Don't see your area?{" "}
          <a
            href="#contact"
            className="text-primary font-medium hover:underline"
          >
            Get in touch
          </a>{" "}
          – we may still be able to help!
        </p>
      </div>
    </section>
  );
};

export default AreasWeCover;
