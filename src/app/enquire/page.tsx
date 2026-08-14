import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { destinations } from "@/lib/destinations";
import { PageChrome } from "@/components/page-chrome";

export const metadata: Metadata = {
  title: "Send an enquiry — Airocity Visas",
  description:
    "Ask Airocity Visas for a quote on a tourist or business visa, or request a B2B partner account for your travel agency or corporate travel desk.",
  alternates: { canonical: "/enquire" },
};

const offices = [
  { city: "New Delhi", detail: "402, Rohit House, 3 Tolstoy Marg, Connaught Place" },
  { city: "Mumbai", detail: "Branch office" },
  { city: "Chennai", detail: "Branch office" },
  { city: "Guwahati", detail: "Branch office" },
];

function ModeFromQuery({
  searchParams,
}: {
  searchParams: { type?: string; to?: string };
}) {
  // ?to=<slug> arrives from a destination card, so the route is prefilled.
  const preset = destinations.find((d) => d.slug === searchParams.to);
  return (
    <EnquiryForm
      initialMode={searchParams.type === "partner" ? "partner" : "visa"}
      initialDestination={preset?.country}
    />
  );
}

export default async function EnquirePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; to?: string }>;
}) {
  const params = await searchParams;

  return (
    <PageChrome>
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[0.85fr_1fr] lg:gap-16 lg:py-20">
        <section>
          <p className="field-label text-ink-50">Send enquiry</p>
          <h1 className="display tt-lg mt-4 text-[clamp(2rem,4.4vw,3rem)] text-ink">
            Tell us the route. We&apos;ll tell you the cost and the date.
          </h1>
          <p className="mt-5 max-w-[32rem] text-[1.02rem] leading-relaxed text-ink-70">
            One form for both: a quote on a specific visa, or a B2B account for
            your agency. Our team replies within one working day.
          </p>

          <dl className="mt-9 space-y-4">
            <div className="flex gap-4 rounded-sticker border border-rule bg-paper p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Phone size={18} aria-hidden />
              </span>
              <div>
                <dt className="text-[0.98rem] font-semibold text-ink">
                  Call the desk
                </dt>
                <dd className="mt-1 text-[0.93rem] text-ink-70">
                  <a href="tel:+919084597345" className="focus-ring hover:text-ink">
                    +91 90845 97345
                  </a>{" "}
                  · answered 24×7
                </dd>
              </div>
            </div>

            <div className="flex gap-4 rounded-sticker border border-rule bg-paper p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <MessageCircle size={18} aria-hidden />
              </span>
              <div>
                <dt className="text-[0.98rem] font-semibold text-ink">
                  WhatsApp
                </dt>
                <dd className="mt-1 text-[0.93rem] text-ink-70">
                  <a
                    href="https://wa.me/919821811221"
                    className="focus-ring hover:text-ink"
                    rel="noopener"
                  >
                    +91 98218 11221
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex gap-4 rounded-sticker border border-rule bg-paper p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Clock size={18} aria-hidden />
              </span>
              <div>
                <dt className="text-[0.98rem] font-semibold text-ink">
                  Office hours
                </dt>
                <dd className="mt-1 text-[0.93rem] text-ink-70">
                  Monday to Saturday, 11:00–18:00
                </dd>
              </div>
            </div>

            <div className="flex gap-4 rounded-sticker border border-rule bg-paper p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <MapPin size={18} aria-hidden />
              </span>
              <div>
                <dt className="text-[0.98rem] font-semibold text-ink">
                  Offices
                </dt>
                <dd className="mt-1 space-y-0.5 text-[0.93rem] text-ink-70">
                  {offices.map((o) => (
                    <span key={o.city} className="block">
                      <strong className="font-semibold text-ink">
                        {o.city}
                      </strong>{" "}
                      — {o.detail}
                    </span>
                  ))}
                </dd>
              </div>
            </div>
          </dl>

          <p className="mt-8 text-[0.92rem] text-ink-70">
            Already a partner?{" "}
            <Link
              href="/b2b-login"
              className="focus-ring rounded-sm font-semibold text-brand hover:text-ink"
            >
              Sign in to your B2B account
            </Link>
          </p>
        </section>

        <section>
          <div className="rounded-2xl border border-rule bg-paper p-6 shadow-[0_24px_60px_-40px_rgba(29,42,51,0.55)] sm:p-8">
            <Suspense fallback={null}>
              <ModeFromQuery searchParams={params} />
            </Suspense>
          </div>
        </section>
      </div>
    </PageChrome>
  );
}
