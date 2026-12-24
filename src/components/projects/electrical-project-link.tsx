"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { portfolioOrigin } from "@/lib/portfolio-origin";

type Props = { href?: string; children?: string };

function ProjectLink({ href, children, from }: Props & { from?: string | null }) {
  if (href) {
    return <Link href={from ? `${href}?from=${from}` : href} className="py-2 underline underline-offset-4">{children}</Link>;
  }
  return (
    <Link href={from ? `/${from}#projects` : "/electrical"} className="py-2 text-primary">
      Back to {from ?? "electrical"} projects
    </Link>
  );
}

function ContextLink(props: Props) {
  const from = portfolioOrigin(useSearchParams().get("from"));
  return <ProjectLink {...props} from={from} />;
}

export function ElectricalProjectLink(props: Props) {
  return <Suspense fallback={<ProjectLink {...props} />}><ContextLink {...props} /></Suspense>;
}
