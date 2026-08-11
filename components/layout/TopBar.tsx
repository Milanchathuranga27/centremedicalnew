import { Clock, MapPin, Phone } from "lucide-react";
import { practice } from "@/lib/data/practice";
import { telHref } from "@/lib/utils";

export default function TopBar() {
  return (
    <div className="bg-secondary-700 text-[0.82rem] text-secondary-100">
      <div className="container-x flex h-10 items-center justify-between">
        <div className="flex items-center gap-6">
          <a
            href={telHref(practice.phone)}
            className="flex items-center gap-1.5 opacity-90 transition-opacity hover:opacity-100"
          >
            <Phone className="size-3.5 shrink-0" />
            {practice.phone}
          </a>
          <span className="hidden items-center gap-1.5 opacity-90 md:flex">
            <Clock className="size-3.5 shrink-0" />
            Mon–Fri 8:30am–6pm
          </span>
        </div>
        <span className="flex items-center gap-1.5 opacity-90">
          <MapPin className="size-3.5 shrink-0" />
          {practice.suburb}, {practice.state}
        </span>
      </div>
    </div>
  );
}
