import { notFound, permanentRedirect } from "next/navigation";

import { villas } from "@/content/site";

export function generateStaticParams() {
  return villas.map((v) => ({ slug: v.slug }));
}

/**
 * The villas used to have a page each; they now share /villas, one row per
 * villa. Old links (search results, shared URLs) land on the villa's row.
 */
export default async function VillaRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!villas.some((v) => v.slug === slug)) notFound();
  permanentRedirect(`/villas#${slug}`);
}
