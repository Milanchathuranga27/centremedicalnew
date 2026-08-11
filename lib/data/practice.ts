/**
 * Single source of truth for practice facts (CLAUDE.md §3).
 * Do not invent conflicting data.
 */
export const practice = {
  name: "Centre Medical & Allied Health",
  shortName: "Centre Medical",
  aka: "Centre Medical Practice",
  taglines: {
    primary: "Passion for excellence",
    secondary: "Our Centre is You",
    tertiary: "We care about your health",
  },
  suburb: "Kings Langley",
  state: "NSW",
  phone: "(02) 9624 4449",
  fax: "02 9620 4495",
  email: "manager.klmc@gmail.com",
  emailDisclaimer:
    "Email is not monitored continuously — please don’t use it for clinical, urgent or privacy matters.",
  address: {
    line1: "Shop No. 2, Kings Langley Shopping Centre",
    line2: "125 James Cook Drive",
    suburb: "Kings Langley NSW 2147",
  },
  facebook: "https://www.facebook.com/CentreMedicalPractice",
  accreditation: ["AGPAL accredited", "JAS-ANZ registered"],
  afterHours: {
    name: "13SICK, National Home Doctor Service",
    phone: "13 74 25",
    site: "13sick.com.au",
    detail:
      "Home visits, bulk billed with a valid Medicare card. Weeknights from 6pm, Saturdays from 12 noon, and all day Sunday and public holidays.",
  },
  emergency: [
    { label: "Emergency", value: "000" },
    { label: "Ambulance booking", value: "131 233" },
    { label: "Poisons Information", value: "131 126" },
    { label: "Blacktown Hospital", value: "(02) 9881 8000" },
    { label: "Norwest Private Hospital", value: "(02) 8882 8882" },
  ],
} as const;

export const hours = [
  { days: "Monday – Friday", time: "8:30am – 6:00pm" },
  { days: "Saturday", time: "9:00am – 1:00pm" },
  { days: "Sunday", time: "9:00am – 1:00pm" },
] as const;

export const hoursCaveat = "Hours may vary on public holidays.";

export const paymentMethods = ["Cash", "EFTPOS", "Visa", "Mastercard"] as const;
