import {
  Activity,
  Apple,
  Dumbbell,
  Ear,
  FlaskConical,
  Footprints,
  Pill,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { alliedHealth, doctors } from "@/lib/data/doctors";

export type ServiceGroup = "Medical" | "Allied Health" | "Diagnostics";

export type Service = {
  slug: string;
  name: string;
  /** one-line description used on cards */
  blurb: string;
  icon: LucideIcon;
  group: ServiceGroup;

  /* --- accent classes: literal strings so the Tailwind scanner picks them up --- */
  /** icon tile — tint background + accent text together */
  iconClass: string;
  /** accent text on white */
  textClass: string;
  /** accent tint background */
  tintClass: string;

  /* --- detail page (`/services/[slug]`) --- */
  /** sub-heading under the H1 on the detail banner */
  heroBody: string;
  /** 3:1 banner, shown from `lg` up (CLAUDE.md §6 — dummy unless a real photo has been supplied) */
  banner: string;
  /** portrait-cropped banner shown below `lg`; falls back to `banner` if omitted */
  mobileBanner?: string;
  /** 4:3 image beside the overview copy */
  photo: string;
  /** H2 above the overview paragraphs */
  overviewTitle: string;
  /** overview paragraphs */
  intro: string[];
  /** at-a-glance card beside the overview */
  facts: { label: string; value: string }[];
  /** chip list — "what we treat" / "what's included" */
  treats: { title: string; body: string; items: string[] };
  /** 6 cards — what the service actually involves */
  offer: { title: string; body: string; items: { name: string; body: string }[] };
  /** 4 numbered steps — what a visit looks like */
  approach: { name: string; body: string }[];
  /** service-specific fees & rebates panel */
  billing: { headline: string; points: string[] };
  /** names resolved against `doctors` / `alliedHealth` */
  practitioners: string[];
  /** slugs of 3 sibling services */
  related: string[];
};

/** The 8 service categories offered at the centre (CLAUDE.md §3). */
export const services: Service[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "general-practice",
    name: "General Practice",
    blurb:
      "Bulk billed GP care for the whole family, covering check-ups, chronic disease management, immunisations and everyday health.",
    icon: Stethoscope,
    iconClass: "bg-primary-100 text-primary-700",
    textClass: "text-primary-700",
    tintClass: "bg-primary-100",
    group: "Medical",

    heroBody:
      "Bulk billed family medicine from six independent GPs — check-ups, immunisations, chronic disease care and everything in between, seven days a week.",
    banner: "/images/servicesinner/banner.png",
    mobileBanner: "/images/servicesinner/bannerm.png",
    photo: "/images/servicesinner/ataglance.png",
    overviewTitle: "One GP practice for every stage of family life.",
    intro: [
      "Our centre is fully computerised and equipped to provide general medical care for every member of your family — from a child’s first immunisations through to long-term management of a chronic condition.",
      "All six of our GPs are independent practitioners, and they bulk bill patients with a valid Medicare card. Standard appointments run for 15 minutes; if you think you’ll need longer, just say so when you book.",
    ],
    facts: [
      { label: "Billing", value: "Bulk billed with a valid Medicare card" },
      { label: "Appointment", value: "15 minutes standard, longer on request" },
      { label: "Practitioners", value: "Six independent GPs" },
      { label: "Open", value: "Mon–Fri 8:30am–6pm · Sat & Sun 9am–1pm" },
    ],
    treats: {
      title: "What’s included in GP care",
      body: "The full range of general practice services available at the centre.",
      items: [
        "Women’s, men’s & child health",
        "Childhood immunisations",
        "Medical check-ups",
        "Chronic disease management",
        "Acute disease management",
        "Travel vaccinations",
        "Antenatal & postnatal care",
        "Family planning",
        "Implanon insertion & removal",
        "Minor surgery",
        "Pre-employment & insurance medicals",
        "Occupational health & WorkCover",
        "Cryotherapy",
        "Onsite pathology collection",
      ],
    },
    offer: {
      title: "How our GPs help",
      body: "One practice that knows your history, so care carries over from visit to visit.",
      items: [
        {
          name: "Everyday illness & injury",
          body: "Coughs, infections, skin problems and the unexpected — with same-week appointments and walk-ins welcome.",
        },
        {
          name: "Chronic disease management",
          body: "Ongoing review and care planning for long-term conditions, coordinated with our allied health team.",
        },
        {
          name: "Preventive health checks",
          body: "Medical check-ups, screening and vaccinations that keep small problems small.",
        },
        {
          name: "Women’s, men’s & child health",
          body: "Family planning, antenatal and postnatal care, Implanon insertion and removal, and childhood immunisations.",
        },
        {
          name: "Minor procedures",
          body: "Minor surgery and cryotherapy performed on site, so there’s no separate referral for simple work.",
        },
        {
          name: "Medicals & certificates",
          body: "Pre-employment and insurance medicals, occupational health and WorkCover consultations.",
        },
      ],
    },
    approach: [
      {
        name: "Book or walk in",
        body: "Book online or call reception. Walk-ins are welcome, though booking keeps your wait short.",
      },
      {
        name: "See your GP",
        body: "A 15-minute consult by default. Tell reception at booking if you need longer, or if more than one family member needs to be seen.",
      },
      {
        name: "Tests on site",
        body: "If pathology is needed, Laverty collects right here at the centre — no second trip, no second carpark.",
      },
      {
        name: "Results & follow-up",
        body: "We’ll ask you back in for results. Results aren’t given over the phone except in special circumstances.",
      },
    ],
    billing: {
      headline:
        "Our GPs bulk bill patients who hold a valid Medicare or DVA card.",
      points: [
        "Without a valid Medicare or DVA card the full private fee applies and no rebate can be claimed.",
        "Certain private medical examinations are charged at $100.00.",
        "Some vaccines and services attract a fee — check with reception before your appointment.",
        "Work-related injuries are billed to your employer or insurer. Tell your doctor at the start of the consult.",
        "We accept cash, EFTPOS, Visa and Mastercard.",
      ],
    },
    practitioners: doctors.map((d) => d.name),
    related: ["pathology-collection", "physiotherapy", "community-pharmacist"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "physiotherapy",
    name: "Physiotherapy",
    blurb:
      "Hands-on treatment and rehab for neck, shoulder, spinal, sports and work injuries. HICAPS claiming on the spot.",
    icon: Activity,
    iconClass: "bg-secondary-100 text-secondary-700",
    textClass: "text-secondary-700",
    tintClass: "bg-secondary-100",
    group: "Allied Health",

    heroBody:
      "Assessment, hands-on treatment and rehabilitation for pain and injury — with HICAPS claiming on the spot for your private health Extras cover.",
    banner: "/images/physiotherapy/banner.png",
    mobileBanner: "/images/physiotherapy/bannerm.png",
    photo: "/images/physiotherapy/overview.png",
    overviewTitle: "Find the cause of the pain, then treat it properly.",
    intro: [
      "Our experienced independent physiotherapists see patients at the centre on selected days each week. Every appointment starts with a thorough assessment, so treatment addresses what is actually causing the pain — not just where you feel it.",
      "Treatment combines hands-on therapy in the room with a stretch and exercise program you take home, and your physiotherapist reports back to your referring doctor or specialist so your care stays joined up.",
    ],
    facts: [
      { label: "Availability", value: "Selected days each week — ask reception" },
      { label: "Billing", value: "Fees apply · HICAPS claiming on the spot" },
      { label: "Health funds", value: "NIB, HCF and MBF “Extras” cover" },
      { label: "Reporting", value: "Written reports to referring doctors" },
    ],
    treats: {
      title: "Conditions we treat",
      body: "Physiotherapy at the centre covers pain and injury from head to lower back — acute, chronic and post-surgical.",
      items: [
        "Headaches",
        "Jaw (TMJ) pain and clicking",
        "Neck pain",
        "Shoulder pain",
        "Sports injuries",
        "Spinal and back injuries",
        "Rehabilitation after surgery",
        "Work injuries",
        "Pain following a motor vehicle accident",
      ],
    },
    offer: {
      title: "Treatment and techniques",
      body: "A thorough assessment first, then a treatment plan built from the techniques that suit your injury.",
      items: [
        {
          name: "Thorough assessment",
          body: "A full history and physical assessment to find the source of the problem before any treatment begins.",
        },
        {
          name: "Manual therapy",
          body: "Hands-on joint and soft-tissue techniques to restore movement and ease pain.",
        },
        {
          name: "Ultrasound & electrotherapy",
          body: "Clinical modalities used alongside manual treatment where they suit your injury.",
        },
        {
          name: "Stretch & exercise programs",
          body: "A tailored home program so progress keeps going between appointments.",
        },
        {
          name: "Ergonomics advice",
          body: "Practical changes to how you sit, lift and move at work and at home, so the injury doesn’t come back.",
        },
        {
          name: "Reports for your doctor",
          body: "Professional reporting back to referring doctors and specialists after assessment and review.",
        },
      ],
    },
    approach: [
      {
        name: "Call reception",
        body: "Physiotherapy runs on selected days. Reception will confirm the next available appointment and the current fee.",
      },
      {
        name: "Assessment",
        body: "Your physiotherapist takes a full history and completes a thorough physical assessment.",
      },
      {
        name: "Treatment",
        body: "Hands-on treatment in the room, plus a stretch and exercise program to take home with you.",
      },
      {
        name: "Review & report",
        body: "Progress is reviewed at follow-ups, with a written report to your referring doctor or specialist where needed.",
      },
    ],
    billing: {
      headline:
        "Physiotherapy attracts a fee — please confirm the current price with reception when you book.",
      points: [
        "We’re set up with HICAPS, so private health “Extras” cover is claimed on the spot and you only pay the gap.",
        "Claims are processed for the major funds, including NIB, HCF and MBF.",
        "The gap amount is set by your fund and your level of cover, not by the practice.",
        "Work-related injuries are billed to your employer or insurer — mention it when you book.",
        "We accept cash, EFTPOS, Visa and Mastercard.",
      ],
    },
    practitioners: ["Pooja Solanki", "Anthony Ruggeri"],
    related: ["exercise-physiology", "podiatry", "general-practice"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "podiatry",
    name: "Podiatry",
    blurb:
      "Foot and lower limb care, from routine treatment through to biomechanical assessment and orthotics advice.",
    icon: Footprints,
    iconClass: "bg-purple-100 text-purple",
    textClass: "text-purple",
    tintClass: "bg-purple-100",
    group: "Allied Health",

    heroBody:
      "Care for feet, ankles and lower limbs — routine treatment, biomechanical assessment and practical footwear advice.",
    banner: "/images/servicesinner/banner.png",
    mobileBanner: "/images/servicesinner/bannerm.png",
    photo: "/images/servicesinner/ataglance.png",
    overviewTitle: "Feet you can stand on, all day, without thinking about it.",
    intro: [
      "Your feet carry you through the day, and small problems have a habit of changing how you walk. Our independent podiatrist treats what’s bothering you now, then looks at the mechanics behind it so it doesn’t keep coming back.",
      "Podiatry runs on selected days at the centre. Call reception for current availability and fees, and let us know if your GP has suggested a care plan.",
    ],
    facts: [
      { label: "Availability", value: "Selected days each week — ask reception" },
      { label: "Billing", value: "Fees may apply — check with reception" },
      { label: "Care plans", value: "Ask your GP whether a plan could apply" },
      { label: "Who it’s for", value: "Adults and children" },
    ],
    treats: {
      title: "What we treat",
      body: "From routine nail and skin care through to the mechanics of how you walk and run.",
      items: [
        "General foot and nail care",
        "Corns and callus",
        "Ingrown toenails",
        "Heel and arch pain",
        "Sports-related foot and ankle problems",
        "Diabetic foot assessment",
        "Children’s foot development",
        "Footwear and orthotics advice",
      ],
    },
    offer: {
      title: "How our podiatrist helps",
      body: "Treatment on the day, plus a plan for the underlying cause.",
      items: [
        {
          name: "Assessment & diagnosis",
          body: "A close look at the foot, ankle and lower limb to work out what’s driving the problem.",
        },
        {
          name: "Routine treatment",
          body: "Nail and skin care, callus and corn treatment, and management of ingrown toenails.",
        },
        {
          name: "Biomechanical assessment",
          body: "How you stand, walk and run — and where that’s loading joints it shouldn’t.",
        },
        {
          name: "Orthotics advice",
          body: "Whether orthoses would help, what type, and what they would realistically change.",
        },
        {
          name: "Diabetes foot checks",
          body: "Regular assessment for people managing diabetes, coordinated with your GP.",
        },
        {
          name: "Footwear guidance",
          body: "What to look for in shoes for work, sport and everyday wear.",
        },
      ],
    },
    approach: [
      {
        name: "Call reception",
        body: "Reception will confirm the next podiatry day, appointment length and the current fee.",
      },
      {
        name: "Assessment",
        body: "A history of the problem, a physical assessment, and a look at your footwear.",
      },
      {
        name: "Treatment",
        body: "Treatment on the day where appropriate, plus advice on managing things at home.",
      },
      {
        name: "Review",
        body: "A follow-up if you need one, and a note back to your GP where it helps your ongoing care.",
      },
    ],
    billing: {
      headline:
        "Some allied health services charge a fee — always check with reception before your appointment.",
      points: [
        "Reception will confirm the current podiatry fee when you book, so there are no surprises.",
        "If you’re managing a chronic condition, ask your GP whether a care plan could apply to your podiatry visits.",
        "Private health “Extras” cover may reduce what you pay — check the rebate with your fund.",
        "Work-related injuries are billed to your employer or insurer — mention it at booking.",
        "We accept cash, EFTPOS, Visa and Mastercard.",
      ],
    },
    practitioners: ["Alhan Ramez"],
    related: ["physiotherapy", "exercise-physiology", "general-practice"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "exercise-physiology",
    name: "Exercise Physiology",
    blurb:
      "Tailored exercise programs for chronic condition management, injury recovery and long-term wellbeing.",
    icon: Dumbbell,
    iconClass: "bg-orange-100 text-orange",
    textClass: "text-orange",
    tintClass: "bg-orange-100",
    group: "Allied Health",

    heroBody:
      "Structured, progressive exercise programs for chronic conditions, injury recovery and getting safely back to activity.",
    banner: "/images/servicesinner/banner.png",
    mobileBanner: "/images/servicesinner/bannerm.png",
    photo: "/images/servicesinner/ataglance.png",
    overviewTitle: "Exercise prescribed the way a medication would be.",
    intro: [
      "Exercise physiology treats movement as treatment. Rather than a generic gym program, you get a plan built around your condition, your history and what you can realistically keep doing.",
      "It suits people managing a long-term condition, recovering from injury or surgery, or returning to activity after a long break. Exercise physiology runs on selected days — call reception for current availability and fees.",
    ],
    facts: [
      { label: "Availability", value: "Selected days each week — ask reception" },
      { label: "Billing", value: "Fees may apply — check with reception" },
      { label: "Referral", value: "Not required, but talk to your GP first" },
      { label: "Works with", value: "Your GP, physiotherapist and dietitian" },
    ],
    treats: {
      title: "What it helps with",
      body: "Exercise prescribed and supervised the way medication would be — dosed, progressed and reviewed.",
      items: [
        "Type 2 diabetes",
        "Heart health and blood pressure",
        "Osteoarthritis and joint pain",
        "Back and neck pain",
        "Weight management",
        "Recovery after injury or surgery",
        "Balance and falls prevention",
        "Returning to activity safely",
      ],
    },
    offer: {
      title: "What a program involves",
      body: "Start with an assessment, finish with something you can sustain without supervision.",
      items: [
        {
          name: "Initial assessment",
          body: "Health history, current activity, and what you actually want to be able to do again.",
        },
        {
          name: "Personalised program",
          body: "A written program matched to your condition, your equipment and the time you have.",
        },
        {
          name: "Supervised progression",
          body: "Technique checked and load progressed as you improve, so the program stays effective and safe.",
        },
        {
          name: "Home or gym options",
          body: "Programs that work with a gym membership, or with nothing more than a chair and floor space.",
        },
        {
          name: "Chronic disease support",
          body: "Exercise built around a long-term condition, in step with the plan your GP has set.",
        },
        {
          name: "Coordinated care",
          body: "Notes back to your GP, and joint planning with physio or dietetics where it helps.",
        },
      ],
    },
    approach: [
      {
        name: "Talk to your GP",
        body: "A quick conversation with your doctor helps make sure the program starts in the right place.",
      },
      {
        name: "Assessment",
        body: "A one-on-one appointment covering health history, movement and current activity levels.",
      },
      {
        name: "Your program",
        body: "A written, progressive program you can do at home or at a gym, explained in plain English.",
      },
      {
        name: "Review & progress",
        body: "Follow-ups to adjust the load, fix technique and keep the program matched to your progress.",
      },
    ],
    billing: {
      headline:
        "Some allied health services charge a fee — always check with reception before your appointment.",
      points: [
        "Reception will confirm the current exercise physiology fee when you book.",
        "If you’re managing a chronic condition, ask your GP whether a care plan could apply.",
        "Private health “Extras” cover may reduce what you pay — check the rebate with your fund.",
        "Work-related injuries are billed to your employer or insurer — mention it at booking.",
        "We accept cash, EFTPOS, Visa and Mastercard.",
      ],
    },
    practitioners: [],
    related: ["physiotherapy", "dietetics", "general-practice"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dietetics",
    name: "Dietetics",
    blurb:
      "Practical nutrition guidance from an Accredited Practising Dietitian, covering weight, digestive health and diabetes.",
    icon: Apple,
    iconClass: "bg-rose-100 text-rose",
    textClass: "text-rose",
    tintClass: "bg-rose-100",
    group: "Allied Health",

    heroBody:
      "Personalised nutrition advice from an Accredited Practising Dietitian — no fad diets, just food that fits your life.",
    banner: "/images/servicesinner/banner.png",
    mobileBanner: "/images/servicesinner/bannerm.png",
    photo: "/images/servicesinner/ataglance.png",
    overviewTitle: "Nutrition advice that survives a busy week.",
    intro: [
      "Anna Jia is an Accredited Practising Dietitian consulting from the centre. Her approach is practical: what you actually eat, what you actually cook, and small changes that survive a busy week.",
      "Dietetics pairs naturally with GP care for conditions like type 2 diabetes and high cholesterol, and with exercise physiology when you’re working on weight or fitness. Call reception for current availability and fees.",
    ],
    facts: [
      { label: "Practitioner", value: "Anna Jia, Accredited Practising Dietitian" },
      { label: "Availability", value: "Selected days each week — ask reception" },
      { label: "Billing", value: "Fees may apply — check with reception" },
      { label: "Works with", value: "Your GP and our exercise physiology service" },
    ],
    treats: {
      title: "What we can help with",
      body: "Nutrition support for medical conditions, life stages, and everyday eating habits.",
      items: [
        "Weight management",
        "Type 2 diabetes",
        "High cholesterol and blood pressure",
        "Digestive health and IBS",
        "Food intolerances and allergies",
        "Nutrition in pregnancy",
        "Children’s eating and fussy eaters",
        "Healthy ageing and nutrition",
      ],
    },
    offer: {
      title: "What an appointment involves",
      body: "An honest look at how you eat now, then a plan you can actually follow.",
      items: [
        {
          name: "Nutrition assessment",
          body: "Your medical history, current eating patterns, and the goals that matter to you.",
        },
        {
          name: "A personalised plan",
          body: "Realistic changes matched to your household, your budget and your cooking time.",
        },
        {
          name: "Label reading & shopping",
          body: "How to read a nutrition panel and make faster decisions in the supermarket.",
        },
        {
          name: "Meal planning",
          body: "Simple structures for the week, so healthy eating stops being a daily decision.",
        },
        {
          name: "Condition-specific support",
          body: "Nutrition planning that works alongside the treatment your GP has prescribed.",
        },
        {
          name: "Review appointments",
          body: "Follow-ups to adjust the plan as things change — and to keep the momentum going.",
        },
      ],
    },
    approach: [
      {
        name: "Book with reception",
        body: "Call the practice to check dietetics days and confirm the current fee.",
      },
      {
        name: "Assessment",
        body: "A full appointment covering medical history, current eating and your goals.",
      },
      {
        name: "Your plan",
        body: "A written, practical nutrition plan you leave with — not a printed generic handout.",
      },
      {
        name: "Review",
        body: "Follow-up appointments to adjust the plan and work through what’s proving difficult.",
      },
    ],
    billing: {
      headline:
        "Some allied health services charge a fee — always check with reception before your appointment.",
      points: [
        "Reception will confirm the current dietetics fee when you book.",
        "If you’re managing a chronic condition, ask your GP whether a care plan could apply.",
        "Private health “Extras” cover may reduce what you pay — check the rebate with your fund.",
        "Bring a list of your current medications and any recent test results to your first visit.",
        "We accept cash, EFTPOS, Visa and Mastercard.",
      ],
    },
    practitioners: ["Anna Jia"],
    related: ["exercise-physiology", "general-practice", "community-pharmacist"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "community-pharmacist",
    name: "Community Pharmacist",
    blurb:
      "Sit down with a clinical pharmacist to review your medicines, understand interactions and simplify your routine.",
    icon: Pill,
    iconClass: "bg-indigo-100 text-indigo",
    textClass: "text-indigo",
    tintClass: "bg-indigo-100",
    group: "Allied Health",

    heroBody:
      "A proper sit-down review of everything you take — what it’s for, how it interacts, and how to make the routine simpler.",
    banner: "/images/servicesinner/banner.png",
    mobileBanner: "/images/servicesinner/bannerm.png",
    photo: "/images/servicesinner/ataglance.png",
    overviewTitle: "The medicines conversation there’s never time for at the counter.",
    intro: [
      "Lara Lotkin is a clinical pharmacist consulting from the centre. A medicines review is the appointment there’s never quite time for at the pharmacy counter — unhurried, one-on-one, and focused on your whole list rather than one prescription.",
      "It’s particularly worth doing if you take several medicines, if your prescriptions have changed recently, or if you’ve noticed side effects you haven’t mentioned to anyone yet.",
    ],
    facts: [
      { label: "Practitioner", value: "Lara Lotkin, Clinical Pharmacist" },
      { label: "Availability", value: "Selected days each week — ask reception" },
      { label: "Billing", value: "Fees may apply — check with reception" },
      { label: "Bring with you", value: "Every medicine, vitamin and supplement you take" },
    ],
    treats: {
      title: "What a medicines review covers",
      body: "Everything you take — prescribed or not — looked at as one list rather than in isolation.",
      items: [
        "Prescription medicines",
        "Over-the-counter medicines",
        "Vitamins and supplements",
        "Possible interactions",
        "Side effects you’ve noticed",
        "Dosing and timing routines",
        "Storage and expiry",
        "Questions to raise with your GP",
      ],
    },
    offer: {
      title: "What you get out of it",
      body: "Clarity about what you’re taking, and a shorter, simpler routine where that’s possible.",
      items: [
        {
          name: "One-on-one review",
          body: "Unhurried time to go through your full list, without a queue behind you.",
        },
        {
          name: "Interaction checks",
          body: "A clinical check across everything you take, including supplements people often forget to mention.",
        },
        {
          name: "Plain-English answers",
          body: "What each medicine does, why you’re on it, and what to expect from it.",
        },
        {
          name: "A simpler routine",
          body: "Timing and packaging suggestions that make daily medicines easier to remember.",
        },
        {
          name: "Side effect discussion",
          body: "A safe place to raise anything that hasn’t felt right since a medicine started.",
        },
        {
          name: "Feedback to your GP",
          body: "Anything worth acting on goes back to your doctor, so the next consult starts informed.",
        },
      ],
    },
    approach: [
      {
        name: "Book a review",
        body: "Call reception to check pharmacist days and confirm the current fee.",
      },
      {
        name: "Bring everything",
        body: "Bring all your medicines, vitamins and supplements — the packets, not just the names.",
      },
      {
        name: "The review",
        body: "A full run-through of your list, your routine, and anything that hasn’t been working.",
      },
      {
        name: "Back to your GP",
        body: "Recommendations go to your doctor. Any change to a prescription is made by your GP, not the pharmacist.",
      },
    ],
    billing: {
      headline:
        "Some allied health services charge a fee — always check with reception before your appointment.",
      points: [
        "Reception will confirm the current fee for a medicines review when you book.",
        "A review is advice only — changes to your prescriptions are always made by your GP.",
        "Prescriptions and referrals require a consultation with a doctor and can’t be issued over the phone.",
        "Bring your Medicare card and a current list of your medicines to every visit.",
        "We accept cash, EFTPOS, Visa and Mastercard.",
      ],
    },
    practitioners: ["Lara Lotkin"],
    related: ["general-practice", "dietetics", "pathology-collection"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "audiology",
    name: "Audiology",
    blurb:
      "Hearing assessments and follow-up support delivered on site by qualified audiology professionals.",
    icon: Ear,
    iconClass: "bg-teal-100 text-teal",
    textClass: "text-teal",
    tintClass: "bg-teal-100",
    group: "Allied Health",

    heroBody:
      "Hearing assessment and follow-up support on site — with results explained properly and sent back to your GP.",
    banner: "/images/servicesinner/banner.png",
    mobileBanner: "/images/servicesinner/bannerm.png",
    photo: "/images/servicesinner/ataglance.png",
    overviewTitle: "A clear measurement, instead of a guess.",
    intro: [
      "Hearing tends to change slowly enough that other people notice first. An audiology appointment gives you a clear measurement instead of a guess, and a straightforward explanation of what it means.",
      "Audiology is available at the centre on selected days. Call reception for current availability and fees, and ask your GP if you’d like a referral organised first.",
    ],
    facts: [
      { label: "Availability", value: "Selected days each week — ask reception" },
      { label: "Billing", value: "Fees may apply — check with reception" },
      { label: "Referral", value: "Ask your GP if you’d like one arranged" },
      { label: "Results", value: "Explained on the day and sent to your GP" },
    ],
    treats: {
      title: "What we assess",
      body: "Common hearing concerns, measured properly and explained in plain language.",
      items: [
        "Difficulty following conversation",
        "Hearing changes with age",
        "Tinnitus (ringing in the ears)",
        "Noise-related hearing concerns",
        "Ear fullness or blockage",
        "Trouble hearing in noisy places",
        "Hearing aid questions",
        "Follow-up after a previous test",
      ],
    },
    offer: {
      title: "What an appointment involves",
      body: "A measured assessment, a clear explanation, and a sensible next step.",
      items: [
        {
          name: "Hearing assessment",
          body: "A structured test of how well you hear across the range of speech and other sounds.",
        },
        {
          name: "Results explained",
          body: "Your results walked through on the day, without jargon, so you know exactly where you stand.",
        },
        {
          name: "Hearing aid advice",
          body: "Whether a device would help, what the options look like, and what to expect from them.",
        },
        {
          name: "Communication strategies",
          body: "Practical ways to manage conversations at work, at home and in noisy rooms.",
        },
        {
          name: "Follow-up appointments",
          body: "Review appointments to track changes over time or check in after a device is fitted.",
        },
        {
          name: "Reports to your GP",
          body: "Results sent back to your doctor so any further referral is straightforward.",
        },
      ],
    },
    approach: [
      {
        name: "Talk to your GP",
        body: "Your doctor can rule out simple causes and arrange a referral if one is needed.",
      },
      {
        name: "Book with reception",
        body: "Call the practice to check audiology days and confirm the current fee.",
      },
      {
        name: "Assessment",
        body: "A quiet, structured hearing assessment at the centre.",
      },
      {
        name: "Results & next steps",
        body: "Results explained on the day, sent to your GP, with a plan for follow-up if you need it.",
      },
    ],
    billing: {
      headline:
        "Some allied health services charge a fee — always check with reception before your appointment.",
      points: [
        "Reception will confirm the current audiology fee when you book.",
        "Private health “Extras” cover may reduce what you pay — check the rebate with your fund.",
        "Ask your GP whether you’re eligible for any government-funded hearing programs.",
        "Bring your Medicare card, and any previous hearing results you have.",
        "We accept cash, EFTPOS, Visa and Mastercard.",
      ],
    },
    practitioners: [],
    related: ["general-practice", "community-pharmacist", "pathology-collection"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pathology-collection",
    name: "Pathology Collection",
    blurb:
      "Laverty pathology collects right here at the centre, so there’s no second trip after your appointment.",
    icon: FlaskConical,
    iconClass: "bg-amber-100 text-amber",
    textClass: "text-amber",
    tintClass: "bg-amber-100",
    group: "Diagnostics",

    heroBody:
      "A Laverty Pathology collection centre inside the practice — the test your doctor just ordered happens before you leave the building.",
    banner: "/images/servicesinner/banner.png",
    mobileBanner: "/images/servicesinner/bannerm.png",
    photo: "/images/servicesinner/ataglance.png",
    overviewTitle: "Your blood test, before you leave the building.",
    intro: [
      "Laverty Pathology collects on site at the centre. When your GP orders tests you can have them collected straight after your consultation — no second appointment, no second carpark, no chasing down a collection centre across town.",
      "Some tests need fasting or need to be taken at a particular time of day. Your doctor or the collector will tell you exactly what’s required before you go ahead.",
    ],
    facts: [
      { label: "Provider", value: "Laverty Pathology" },
      { label: "Location", value: "Inside the centre, Shop No. 2" },
      { label: "Bring with you", value: "The request form from your doctor" },
      { label: "Results", value: "Sent to the GP who ordered them" },
    ],
    treats: {
      title: "What can be collected here",
      body: "The everyday tests your GP orders during a consultation.",
      items: [
        "Routine blood tests",
        "Full blood count",
        "Cholesterol and lipid studies",
        "Blood glucose and HbA1c",
        "Thyroid and iron studies",
        "Urine samples",
        "Chronic disease monitoring",
        "Pre-surgical and pre-employment screening",
      ],
    },
    offer: {
      title: "Why on-site collection matters",
      body: "Fewer moving parts between the order and the answer.",
      items: [
        {
          name: "No second trip",
          body: "Walk from the consulting room to collection. Most people are done within minutes.",
        },
        {
          name: "Fasting made easier",
          body: "Book an early appointment and get the fasting test done in the same visit.",
        },
        {
          name: "Fewer forms lost",
          body: "The request form goes straight from your doctor to the collector.",
        },
        {
          name: "Faster follow-up",
          body: "Results return to the GP who ordered them, so your follow-up consult isn’t held up.",
        },
        {
          name: "Chronic disease monitoring",
          body: "Regular monitoring bloods for long-term conditions, without the extra logistics.",
        },
        {
          name: "One familiar place",
          body: "Same building, same reception, same people — which matters more than it sounds.",
        },
      ],
    },
    approach: [
      {
        name: "See your doctor",
        body: "Your GP decides which tests are needed and gives you a pathology request form.",
      },
      {
        name: "Walk to collection",
        body: "The Laverty collection centre is inside the practice — no appointment needed elsewhere.",
      },
      {
        name: "Sample taken",
        body: "The collector takes your sample and confirms any fasting or timing requirements.",
      },
      {
        name: "Results to your GP",
        body: "Results go back to the doctor who ordered them. Book a follow-up to discuss what they show.",
      },
    ],
    billing: {
      headline:
        "Pathology billing is handled by Laverty Pathology, not by the practice.",
      points: [
        "Bring the request form your doctor gives you — collection can’t go ahead without it.",
        "Ask the collector about any fee before your sample is taken, and bring your Medicare card.",
        "Follow any fasting or timing instructions your doctor gives you, or the test may need repeating.",
        "Results are sent to the GP who ordered them — they aren’t given over the phone except in special circumstances.",
        "Book a follow-up appointment with your doctor to discuss your results.",
      ],
    },
    practitioners: [],
    related: ["general-practice", "community-pharmacist", "physiotherapy"],
  },
];

export const serviceGroups: ServiceGroup[] = [
  "Medical",
  "Allied Health",
  "Diagnostics",
];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);

/** What's included in GP care — the 14 services listed by the practice. */
export const gpServices = services[0].treats.items;

export type ResolvedPractitioner = {
  name: string;
  role: string;
  photo: string;
};

/**
 * Resolve a service's practitioner names against the people we actually have
 * on file (CLAUDE.md §3) — never invents a person who isn't listed there.
 */
export const resolvePractitioners = (names: string[]): ResolvedPractitioner[] =>
  names.flatMap((name) => {
    const doc = doctors.find((d) => d.name === name);
    if (doc) return [{ name: doc.name, role: doc.quals, photo: doc.photo }];

    const allied = alliedHealth.find((a) => a.name === name);
    if (allied)
      return [{ name: allied.name, role: allied.role, photo: allied.photo }];

    return [];
  });
