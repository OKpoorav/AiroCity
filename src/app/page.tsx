import { Closing } from "@/components/closing";
import { Comparison } from "@/components/comparison";
import { DestinationGrid } from "@/components/destination-grid";
import { Events } from "@/components/events";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { ProcessingTicker } from "@/components/processing-ticker";
import { Services } from "@/components/services";
import { SiteHeader } from "@/components/site-header";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ProcessingTicker />
        <DestinationGrid />
        <HowItWorks />
        <Services />
        <Comparison />
        <Testimonials />
        <Faq />
        <Events />
        <Closing />
      </main>
    </>
  );
}
