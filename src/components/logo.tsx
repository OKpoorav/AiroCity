import Image from "next/image";

/** The supplied mark, at its own aspect ratio (1304 × 326). */
export function Logo({
  className = "",
  width = 168,
  priority = false,
}: {
  className?: string;
  width?: number;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/airocity-logo.png"
      alt="Airocity Visas — your visa partner"
      width={width}
      height={Math.round((width * 326) / 1304)}
      priority={priority}
      className={className}
    />
  );
}
