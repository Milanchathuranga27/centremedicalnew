import {
  BadgeCheck,
  CalendarDays,
  ClipboardPlus,
  FlaskConical,
  HeartHandshake,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export type Feature = {
  title: string;
  body: string;
  icon: LucideIcon;
  iconClass: string;
};

/** Why patients choose us — SITE-PLAN §2 row 5. */
export const features: Feature[] = [
  {
    title: "Bulk billing",
    body: "Our GPs and most allied health services bulk bill, so most visits cost eligible patients nothing out of pocket.",
    icon: HeartHandshake,
    iconClass: "bg-green-100 text-green",
  },
  {
    title: "Female GPs available",
    body: "Experienced female doctors are part of our independent GP team — just tell reception your preference when you book.",
    icon: UserRound,
    iconClass: "bg-rose-100 text-rose",
  },
  {
    title: "Allied health under one roof",
    body: "Physiotherapy, podiatry, dietetics, exercise physiology, audiology and a clinical pharmacist, all in the same centre.",
    icon: BadgeCheck,
    iconClass: "bg-primary-100 text-primary-700",
  },
  {
    title: "Onsite Laverty pathology",
    body: "Have your tests collected right here straight after your appointment instead of making a second trip.",
    icon: FlaskConical,
    iconClass: "bg-amber-100 text-amber",
  },
  {
    title: "Open seven days",
    body: "Weekdays 8:30am–6pm plus Saturday and Sunday mornings, so care fits around work and school.",
    icon: CalendarDays,
    iconClass: "bg-indigo-100 text-indigo",
  },
  {
    title: "Chronic disease care plans",
    body: "Ongoing conditions managed with a GP care plan, coordinating your allied health visits alongside your medical care.",
    icon: ClipboardPlus,
    iconClass: "bg-purple-100 text-purple",
  },
];
