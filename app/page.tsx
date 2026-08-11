import Hero from "@/components/sections/Hero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import AboutBento from "@/components/sections/AboutBento";
import WhyUs from "@/components/sections/WhyUs";
import DoctorsRail from "@/components/sections/DoctorsRail";
import HoursBillingCall from "@/components/sections/HoursBillingCall";
import HowBooking from "@/components/sections/HowBooking";
import CtaGradient from "@/components/sections/CtaGradient";
// import Testimonials from "@/components/sections/Testimonials"; — hidden for now
import Faq from "@/components/sections/Faq";
import LocationContact from "@/components/sections/LocationContact";

/**
 * Home — the scroll narrative from SITE-PLAN.md §2:
 * reassure → what we do → who we are → who you'll see → how it works →
 * proof → answers → come find us.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      {/* <TrustStrip /> — hidden for now */}
      <ServicesGrid />
      <AboutBento />
      <WhyUs />
      <DoctorsRail />
      <HowBooking />
      <HoursBillingCall />
      <CtaGradient />
      {/* <Testimonials /> — hidden for now */}
      <Faq />
      <LocationContact />
    </>
  );
}
