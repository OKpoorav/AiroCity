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
          className={`grid grid-cols-2 gap-3 ${isHero ? "mt-7 sm:gap-6" : "mt-4"}`}
        >
          <Field label="Issued as" value={d.issuedAs} />
          <Field label="Processing time" value={d.processing} />
        </div>

        <div className="mt-auto pt-5">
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

      {/* Agents sign in for net rates; everyone else asks us. */}
      <div className="flex items-stretch border-t border-rule">
        <a
          href="#b2b-login"
          className="focus-ring flex-1 px-4 py-3 text-center text-[0.88rem] font-semibold text-stamp transition-colors duration-100 hover:bg-stamp/6 active:bg-stamp/12"
        >
          Login for B2B
        </a>
        <span className="w-px self-stretch bg-rule" aria-hidden />
        <a
          href="#enquire"
          className="focus-ring flex-1 px-4 py-3 text-center text-[0.88rem] font-semibold text-brand transition-colors duration-100 hover:bg-brand/6 active:bg-brand/12"
        >
          Enquire
        </a>
      </div>
    </article>
  );
}
