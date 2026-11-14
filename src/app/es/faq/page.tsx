import type { Metadata } from "next";

import { FaqPage, faqMetadata } from "@/views/FaqPage";

export const metadata: Metadata = faqMetadata("es");

export default function Page() {
  return <FaqPage locale="es" />;
}
