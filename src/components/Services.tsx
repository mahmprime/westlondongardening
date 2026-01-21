import { Card, CardContent } from "@/components/ui/card";
import maintenanceImg from "@/assets/service-maintenance.jpg";
import makeoverImg from "@/assets/service-makeover.jpg";
import landscapingImg from "@/assets/service-landscaping.jpg";
import deckingImg from "@/assets/service-decking.jpg";
import patioImg from "@/assets/service-patio.jpg";
import clearanceImg from "@/assets/service-clearance.jpg";
import railingsImg from "@/assets/service-railings.jpg";
import developmentImg from "@/assets/service-development.jpg";

const services = [
  {
    title: "Garden Maintenance",
    description:
      "Regular lawn care, hedge trimming, weeding, and seasonal upkeep to keep your garden looking immaculate year-round.",
    image: maintenanceImg,
  },
  {
    title: "Garden Makeovers",
    description:
      "Complete garden transformations from overgrown spaces to stunning outdoor retreats tailored to your vision.",
    image: makeoverImg,
  },
  {
    title: "Full Landscaping",
    description:
      "Comprehensive landscape design and installation including planting, lawns, patios, and structural elements.",
    image: landscapingImg,
  },
  {
    title: "Decking",
    description:
      "Custom-built timber and composite decking areas perfect for entertaining and outdoor living.",
    image: deckingImg,
  },
  {
    title: "Patios & Indian Sandstone",
    description:
      "Beautiful natural stone patios expertly laid with precision pointing for lasting elegance.",
    image: patioImg,
  },
  {
    title: "Garden Clearances",
    description:
      "Professional clearance of overgrown gardens, waste removal, and site preparation for new projects.",
    image: clearanceImg,
  },
  {
    title: "Railings & Steps",
    description:
      "Safety railings and garden steps installed with care, combining functionality with style.",
    image: railingsImg,
  },
  {
    title: "Development Projects",
    description:
      "Garden installation for new builds and development sites. We work with builders and developers across London.",
    image: developmentImg,
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Everything Your Garden Needs
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From regular maintenance to complete transformations, we deliver
            exceptional results with attention to detail.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 shadow-soft hover:shadow-elevated transition-all duration-300 bg-card"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-5">
                <h3 className="font-display text-lg font-semibold text-card-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
