type StampMarkProps = {
  label?: string;
  sub?: string;
  size?: "sm" | "md";
  className?: string;
};

/** A rubber consular stamp: double rule, bitten ink edges, off-axis. */
export function StampMark({
  label = "Granted",
  sub = "AIROCITY · MUMBAI",
  size = "md",
  className = "",
}: StampMarkProps) {
  const md = size === "md";

  return (
    <div
      aria-hidden
      className={`ink-rough pointer-events-none flex select-none flex-col items-center justify-center border-[3px] border-stamp text-stamp ${
        md ? "px-3.5 py-2" : "px-2.5 py-1.5"
      } ${className}`}
    >
      <div
        className={`border-2 border-stamp text-center ${
          md ? "px-3 py-1.5" : "px-2 py-1"
        }`}
      >
        <div
          className={`font-mono font-semibold tracking-[0.3em] uppercase ${
            md ? "text-[0.95rem]" : "text-[0.7rem]"
          }`}
        >
          {label}
        </div>
        <div
          className={`mt-1 font-mono tracking-[0.16em] uppercase ${
            md ? "text-[0.58rem]" : "text-[0.48rem]"
          }`}
        >
          {sub}
        </div>
      </div>
    </div>
  );
}
