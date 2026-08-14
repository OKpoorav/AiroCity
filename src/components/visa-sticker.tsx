import { ArrowRight } from "lucide-react";
import { type Destination, formatFee } from "@/lib/destinations";

type VisaStickerProps = {
  destination: Destination;
  /** hero renders larger type; card is the grid unit. */
  variant?: "hero" | "card";
  className?: string;
};

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="field-label text-ink-50">{label}</div>
      <div className="mt-1 text-[0.9rem] leading-tight font-medium text-ink">
        {value}
      </div>
    </div>
  );
}

export function VisaSticker({
  destination: d,
  variant = "card",
  className = "",
}: VisaStickerProps) {
  const isHero = variant === "hero";

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-sticker border border-rule bg-card transition-[transform,box-shadow,border-color] duration-300 ease-out ${
        isHero
          ? ""
          : "hover:-translate-y-1 hover:border-brand/35 hover:shadow-[0_18px_40px_-26px_rgba(29,42,51,0.5)]"
      } ${className}`}
    >
      <header className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="text-base leading-none">{d.flag}</span>
          <span className="meta truncate text-ink-50">{d.officialName}</span>
        </div>
        <span className="field-label shrink-0 rounded-full bg-brand/8 px-2 py-0.5 text-brand">
          {d.category}
        </span>
      </header>

      <div className={`flex flex-1 flex-col ${isHero ? "p-6" : "p-4"}`}>
        <h3
          className={`display text-ink ${
            isHero ? "tt-md text-[2rem] sm:text-[2.8rem]" : "tt-sm text-[1.6rem]"
          }`}
        >
          {d.country}
        </h3>

        <div
          className={`grid grid-cols-2 gap-3 ${isHero ? "mt-5 sm:gap-6" : "mt-4"}`}
        >
          <Field label="Issued as" value={d.issuedAs} />
          <Field label="Processing time" value={d.processing} />
        </div>

        <div className={`mt-auto ${isHero ? "pt-8" : "pt-5"}`}>
          <div className="field-label text-ink-50">Fee quoted</div>
          <div
            className={`display tt-sm mt-1 text-ink ${
              isHero ? "text-3xl" : "text-2xl"
            }`}
          >
            {formatFee(d)}
          </div>
        </div>
      </div>

      {/* One obvious action. Net rates are the reason to sign in, so that
          line stays secondary and explains itself. */}
      <div className="border-t border-rule">
        <a
          href={`/enquire?to=${d.slug}`}
          className="focus-ring group/cta flex items-center justify-center gap-1.5 px-4 py-3.5 text-[0.9rem] font-semibold text-stamp transition-colors duration-100 hover:bg-stamp/6 active:bg-stamp/12"
        >
          Start this visa
          <ArrowRight
            size={15}
            aria-hidden
            className="transition-transform duration-200 ease-out group-hover/cta:translate-x-0.5"
          />
        </a>
        <a
          href="/b2b-login"
          className="focus-ring block border-t border-rule px-4 py-2.5 text-center text-[0.78rem] text-ink-50 transition-colors duration-100 hover:bg-brand/5 hover:text-brand active:bg-brand/10"
        >
          Agent? Sign in for net rates
        </a>
      </div>
    </article>
  );
}
