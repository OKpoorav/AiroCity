import { type Destination, formatFee, mrzLine } from "@/lib/destinations";
import { StampMark } from "./stamp-mark";

type VisaStickerProps = {
  destination: Destination;
  /** hero renders larger type and a permanent stamp; card is the grid unit. */
  variant?: "hero" | "card";
  /** Off when the parent animates its own stamp on top. */
  stamp?: boolean;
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
  stamp = true,
  className = "",
}: VisaStickerProps) {
  const isHero = variant === "hero";

  return (
    <article
      className={`guilloche group relative flex flex-col overflow-hidden rounded-sticker border border-rule bg-card transition-[transform,box-shadow,border-color] duration-300 ease-out ${
        isHero
          ? ""
          : "hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_18px_40px_-24px_rgba(16,27,45,0.45)]"
      } ${className}`}
    >
      {/* Sticker header — issuing authority band */}
      <header className="flex items-center justify-between gap-3 border-b border-dashed border-rule px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="text-base leading-none">{d.flag}</span>
          <span className="mrz truncate text-ink-50">{d.officialName}</span>
        </div>
        <span className="field-label shrink-0 rounded-full bg-ink/6 px-2 py-0.5 text-ink-70">
          {d.category}
        </span>
      </header>

      <div className={`flex flex-1 flex-col ${isHero ? "p-6" : "p-4"}`}>
        <h3
          className={`display text-ink ${
            isHero ? "tt-md text-[2rem] sm:text-[3rem]" : "tt-sm text-[1.6rem]"
          }`}
        >
          {d.country}
        </h3>

        <div
          className={`grid grid-cols-2 gap-3 ${isHero ? "mt-8 sm:gap-6" : "mt-4"}`}
        >
          <Field label="Category" value={`${d.category} visa`} />
          <Field label="Processing time" value={d.processing} />
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <div className="field-label text-ink-50">Fee quoted</div>
            <div
              className={`display tt-sm mt-1 text-ink ${
                isHero ? "text-3xl" : "text-2xl"
              }`}
            >
              {formatFee(d)}
            </div>
          </div>
          <span className="field-label text-ink-70 underline decoration-rule decoration-1 underline-offset-4 transition-colors group-hover:decoration-stamp">
            Apply
          </span>
        </div>
      </div>

      {/* Machine-readable zone — the same data, printed the way a visa prints it */}
      <div
        className={`mrz border-t px-4 py-2 ${
          isHero
            ? "border-rule bg-ink text-paper/70"
            : "border-rule bg-ink/4 text-ink-50/80"
        }`}
      >
        {mrzLine(d)}
      </div>

      {stamp ? (
        <StampMark
          label={d.issuedAs}
          sub={d.processing}
          size={isHero ? "md" : "sm"}
          className={`absolute transition-[opacity,transform] duration-300 ease-out ${
            isHero
              ? "top-14 right-7 rotate-[-11deg]"
              : "top-11 right-3 rotate-[-11deg] scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100"
          }`}
        />
      ) : null}
    </article>
  );
}
