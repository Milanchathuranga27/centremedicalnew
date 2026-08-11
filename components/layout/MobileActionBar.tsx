import Link from "next/link";
import { CalendarPlus, Phone } from "lucide-react";
import { practice } from "@/lib/data/practice";
import { routes } from "@/lib/nav";
import { telHref } from "@/lib/utils";

/** Sticky Call / Book bar below 960px (CLAUDE.md §7). */
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-90 border-t border-gray-200 bg-white/95 backdrop-blur-md lg:hidden">
      <div className="flex gap-2.5 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <a
          href={telHref(practice.phone)}
          className="btn btn-outline flex-1 text-[0.9rem]"
        >
          <Phone className="size-4.5" />
          Call
        </a>
        <Link href={routes.book} className="btn btn-primary flex-1 text-[0.9rem]">
          <CalendarPlus className="size-4.5" />
          Book now
        </Link>
      </div>
    </div>
  );
}
