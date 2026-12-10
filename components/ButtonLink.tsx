import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "attention" | "secondary";

const variantClass: Record<Variant, string> = {
  // The one main action in a view.
  primary: "bg-signal text-on-signal hover:bg-signal-strong",
  // Once per page: the CV download.
  attention: "bg-attention text-on-signal hover:brightness-110",
  // Other ways out.
  secondary: "border border-control text-ink hover:border-signal hover:text-signal",
};

export function ButtonLink({
  href,
  variant = "primary",
  download,
  className: extraClassName = "",
  children,
}: {
  href: string;
  variant?: Variant;
  download?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const className = `inline-flex h-11 items-center justify-center gap-2 rounded-sm px-4 text-base font-medium transition-colors duration-150 ${variantClass[variant]} ${extraClassName}`;

  // Routes inside the app go through next/link for client-side navigation.
  if (href.startsWith("/") && !download) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className} download={download || undefined}>
      {children}
    </a>
  );
}
