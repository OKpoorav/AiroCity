import { AudienceSplit } from "@/components/audience-split";
import { Closing } from "@/components/closing";
import { Affiliations } from "@/components/affiliations";
import { Comparison } from "@/components/comparison";
import { DestinationGrid } from "@/components/destination-grid";
import { Events } from "@/components/events";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { faqs } from "@/lib/faqs";
import { ProcessingTicker } from "@/components/processing-ticker";
import { Services } from "@/components/services";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { Testimonials } from "@/components/testimonials";
import { TrustStrip } from "@/components/trust-strip";

export default function Home() {
  return (
    <>
      <StructuredData faqs={faqs} />
      <SiteHeader />
      <main id="main">
        <Hero />
        <TrustStrip />
        <ProcessingTicker />
        <AudienceSplit />
        <DestinationGrid />
        <HowItWorks />
        <Services />
        <Comparison />
        <Affiliations />
        <Testimonials />
        <Faq />
        <Events />
        <Closing />
      </main>
    </>
  );
}
