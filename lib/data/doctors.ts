import { doctorPhoto } from "@/lib/images";

export type Doctor = {
  slug: string;
  name: string;
  short: string;
  quals: string;
  /**
   * Tags are derived only from the doctor's stated qualifications and the
   * practice's published service list — nothing invented (CLAUDE.md §8).
   * DCH = Diploma in Child Health.
   */
  tags: string[];
  /**
   * Single-line card label, derived from `quals` only: DCH holders read
   * "Child health", everyone else "Family medicine" (the plain-English name
   * for general practice, which FRACGP already states). Nothing invented.
   */
  focus: string;
  /** Square (1254×1254) headshot in `public/images/doctors/<slug>.png`. */
  photo: string;
};

/** All six GPs are independent practitioners (CLAUDE.md §3). */
export const doctors: Doctor[] = [
  {
    slug: "thushitha-pranavendran",
    name: "Dr. Thushitha Pranavendran",
    short: "Dr. Thushitha P.",
    quals: "MBBS, FRACGP, DCH",
    tags: ["General practice", "Child health"],
    focus: "Child health",
    photo: doctorPhoto("thushitha-pranavendran"),
  },
  {
    slug: "nausheen-talpur-ahmed",
    name: "Dr. Nausheen Talpur Ahmed",
    short: "Dr. Nausheen A.",
    quals: "MBBS, FRACGP",
    tags: ["General practice", "Bulk billed"],
    focus: "Family medicine",
    photo: doctorPhoto("nausheen-talpur-ahmed"),
  },
  {
    slug: "baha-somasundaram",
    name: "Dr. Baha Somasundaram",
    short: "Dr. Baha S.",
    quals: "MBBS, FRACGP",
    tags: ["General practice", "Bulk billed"],
    focus: "Family medicine",
    photo: doctorPhoto("baha-somasundaram"),
  },
  {
    slug: "aileen-romulo",
    name: "Dr. Aileen Romulo",
    short: "Dr. Aileen R.",
    quals: "MBBS, DCH, FRACGP",
    tags: ["General practice", "Child health"],
    focus: "Child health",
    photo: doctorPhoto("aileen-romulo"),
  },
  {
    slug: "pubudu-indika-jayaweera",
    name: "Dr. Pubudu Indika Jayaweera",
    short: "Dr. Pubudu J.",
    quals: "MBBS, FRACGP",
    tags: ["General practice", "Bulk billed"],
    focus: "Family medicine",
    photo: doctorPhoto("pubudu-indika-jayaweera"),
  },
  {
    slug: "thiri-may",
    name: "Dr. Thiri May",
    short: "Dr. Thiri M.",
    quals: "MBBS, FRACGP",
    tags: ["General practice", "Bulk billed"],
    focus: "Family medicine",
    photo: doctorPhoto("thiri-may"),
  },
];

export const nurses = ["Michelle", "Gabby", "Astha"];
export const adminTeam = ["Robyn", "Leshini", "Donna"];

export type AlliedPro = {
  slug: string;
  name: string;
  role: string;
  photo: string;
};

export const alliedHealth: AlliedPro[] = [
  {
    slug: "anna-jia",
    name: "Anna Jia",
    role: "Accredited Practising Dietitian",
    photo: doctorPhoto("anna-jia"),
  },
  {
    slug: "pooja-solanki",
    name: "Pooja Solanki",
    role: "Physiotherapist",
    photo: doctorPhoto("pooja-solanki", "jpg"),
  },
  {
    slug: "anthony-ruggeri",
    name: "Anthony Ruggeri",
    role: "Physiotherapist",
    photo: doctorPhoto("anthony-ruggeri"),
  },
  {
    slug: "alhan-ramez",
    name: "Alhan Ramez",
    role: "Podiatrist",
    photo: doctorPhoto("alhan-ramez"),
  },
  {
    slug: "lara-lotkin",
    name: "Lara Lotkin",
    role: "Clinical Pharmacist",
    photo: doctorPhoto("lara-lotkin"),
  },
];
