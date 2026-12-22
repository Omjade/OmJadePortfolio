import Link from "next/link";
import type { ComponentProps } from "react";
import { isLive, type SectionKey } from "@/lib/sections";

type Props = ComponentProps<typeof Link> & { section: SectionKey; fallback?: string };

// A link to a section that may not be live yet: links to the fallback, or shows plain text.
export default function MaybeLink({ section, fallback, href, children, style, ...rest }: Props) {
  if (isLive(section)) return <Link href={href} style={style} {...rest}>{children}</Link>;
  if (fallback) return <Link href={fallback} style={style} {...rest}>{children}</Link>;
  const { className } = rest;
  return <span className={className} style={{ ...style, textDecoration: "none" }}>{children}</span>;
}
