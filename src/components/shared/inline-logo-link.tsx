import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

export function InlineLogo({ src }: { src: string }) {
  return (
    <Image
      alt=""
      className="inline-block size-[1em] mb-0.75 object-contain rounded-xs align-text-bottom"
      height={16}
      src={src}
      width={16}
    />
  );
}

export function InlineLogoLink({
  children,
  href,
  logo,
  themeColor,
}: {
  children: ReactNode;
  href: string;
  logo: string;
  themeColor?: CSSProperties["color"];
}) {
  return (
    <a
      className="ml-0.5 inline-block rounded-sm px-1 text-foreground hover:text-link"
      href={href}
      style={
        themeColor
          ? {
              backgroundColor: `color-mix(in srgb, ${themeColor} 18%, transparent)`,
            }
          : undefined
      }
    >
      <InlineLogo src={logo} /> {children}
    </a>
  );
}
