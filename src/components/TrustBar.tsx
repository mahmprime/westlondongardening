import { Calendar, Award, MapPin, FileCheck } from "lucide-react";

const trustItems = [
  {
    icon: Calendar,
    title: "Since 1999",
    description: "Family-run business",
  },
  {
    icon: Award,
    title: "25+ Years",
    description: "Of experience",
  },
  {
    icon: MapPin,
    title: "Local Experts",
    description: "West London specialists",
  },
  {
    icon: FileCheck,
    title: "Free Estimates",
    description: "No obligation quotes",
  },
];

const TrustBar = () => {
  return (
    <section className="bg-primary py-8 md:py-12">
      <div className="container-narrow mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {trustItems.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center gap-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center mb-2">
                <item.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-semibold text-primary-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-primary-foreground/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
