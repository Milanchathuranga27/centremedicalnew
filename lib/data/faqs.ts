export type Faq = { q: string; a: string };

/** Answers must stay true to the practice's published policies (CLAUDE.md §3). */
export const faqs: Faq[] = [
  {
    q: "Is the practice bulk billed?",
    a: "Our GPs and most allied health services bulk bill. Some allied health practitioners charge a fee, certain private medical examinations are $100.00, and some vaccines and services attract a fee — please check with reception before your appointment so there are no surprises.",
  },
  {
    q: "What if I don’t have a Medicare or DVA card?",
    a: "Without a valid Medicare or DVA card the full private fee applies and no rebate can be claimed. Bring your card to every visit, and let reception know if your details have changed.",
  },
  {
    q: "Do you take walk-ins?",
    a: "Walk-ins are welcome, but we strongly encourage booking ahead so you’re not waiting. Urgent medical needs always take priority, which can occasionally delay booked appointments.",
  },
  {
    q: "How long is a standard appointment?",
    a: "Standard appointments are 15 minutes. If you need more time — several concerns, a care plan, or a procedure — ask for a longer consultation when you book. Please also tell reception if more than one family member needs to be seen.",
  },
  {
    q: "Can I get a prescription or referral over the phone?",
    a: "No. Prescriptions and referrals require an examination, so you’ll need to book a consultation. Test results are also not given over the phone except in special circumstances.",
  },
  {
    q: "Who do I call after hours?",
    a: "Call 13SICK, National Home Doctor Service on 13 74 25 for a bulk billed home visit with a valid Medicare card — weeknights from 6pm, Saturdays from 12 noon, and all day Sunday and public holidays. In an emergency, always call 000.",
  },
  {
    q: "Do you have pathology on site?",
    a: "Yes — Laverty pathology collects at the centre, so you can have your tests done straight after your appointment without a second trip.",
  },
  {
    q: "Are female doctors available?",
    a: "Yes. Our independent GPs include experienced female doctors. Let reception know your preference when booking and we’ll match you with an available doctor.",
  },
];
