import type { Metadata } from "next";

import { TermsPage, termsMetadata } from "@/views/TermsPage";

export const metadata: Metadata = termsMetadata("es");

export default function Page() {
  return <TermsPage locale="es" />;
}
