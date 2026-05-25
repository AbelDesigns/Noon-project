import ServiceCard from "./ServiceCard";
import { SERVICES } from "@/lib/content/services";

export default function Services() {
  return (
    <div id="services" className="flex flex-col gap-24">
      {SERVICES.map((s) => (
        <ServiceCard key={s.title} {...s} />
      ))}
    </div>
  );
}
