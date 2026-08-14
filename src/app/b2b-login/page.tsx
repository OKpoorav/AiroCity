import type { Metadata } from "next";
import { BadgeIndianRupee, Headset, LayoutDashboard, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/login-form";
import { PageChrome } from "@/components/page-chrome";

export const metadata: Metadata = {
  title: "B2B login — Airocity Visas",
  description:
    "Sign in to the Airocity partner account for exclusive agency rates, bulk filing, visa status tracking and a dedicated support desk.",
  alternates: { canonical: "/b2b-login" },
  robots: { index: false, follow: true },
};

/* Wording taken from airocity.in's "Why partner with Airocity Visas" page. */
const benefits = [
  {
    icon: BadgeIndianRupee,
    title: "Exclusive rates",
    body: "The best rates in the market, exclusively for our valued partners.",
  },
  {
    icon: Headset,
    title: "Processing support",
    body: "Quick and efficient visa processing with dedicated support for all your needs and status tracking.",
  },
  {
    icon: LayoutDashboard,
    title: "Platform tools",
    body: "Easy-to-use tools for seamless query resolutions and visa status tracking.",
  },
  {
    icon: ShieldCheck,
    title: "Confidentiality",
    body: "Complete assurance of confidentiality for your customer details and bookings.",
  },
];

export default function B2BLoginPage() {
  return (
    <PageChrome>
      <div className="mx-auto grid max-w-[1140px] items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_0.92fr] lg:gap-14 lg:py-24">
        {/* Why the account is worth having, in Airocity's own words */}
        <section className="order-2 lg:order-1">
          <p className="field-label text-ink-50">
            Why partner with Airocity Visas
          </p>
          <h1 className="display tt-lg mt-4 text-[clamp(2rem,4.4vw,3rem)] text-ink">
            We are here to serve you in the best way.
          </h1>

          <ul className="mt-8 space-y-1">
            {benefits.map((b) => (
              <li
                key={b.title}
                className="flex gap-4 rounded-sticker px-4 py-3.5 transition-colors duration-200 hover:bg-paper"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <b.icon size={18} aria-hidden />
                </span>
                <div>
                  <h2 className="text-[0.98rem] font-semibold text-ink">
                    {b.title}
                  </h2>
                  <p className="mt-1 text-[0.93rem] leading-relaxed text-ink-70">
                    {b.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <p className="meta mt-9 text-ink-50">
            Partner desk · +91 90845 97345 · 24×7
          </p>
        </section>

        {/* Sign in */}
        <section className="order-1 lg:order-2">
          <div className="rounded-2xl border border-rule bg-paper p-6 shadow-[0_24px_60px_-40px_rgba(29,42,51,0.55)] sm:p-8">
            <p className="field-label text-stamp">Partner account</p>
            <h2 className="display tt-md mt-3 text-[1.85rem] text-ink">
              Sign in to see your net rates.
            </h2>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-70">
              Signing in reprices every destination to your agency rate and
              opens bulk filing and status tracking.
            </p>

            <div className="mt-7">
              <LoginForm />
            </div>
          </div>

          <p className="mt-4 text-center text-[0.85rem] leading-relaxed text-ink-50">
            Trouble signing in? Call the partner desk on +91 90845 97345 or
            write to info@airocity.in.
          </p>
        </section>
      </div>
    </PageChrome>
  );
}
