import Image from "next/image";

// The source artwork is white on transparent; `.brand-logo` flips it to the
// dark version in light mode (see globals.css).
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/dabb-logo.webp"
      alt="DABB"
      width={500}
      height={167}
      priority={priority}
      unoptimized
      className={`brand-logo w-auto ${className ?? ""}`}
    />
  );
}
