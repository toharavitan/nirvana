import type { Metadata } from "next";

import { AccessibilityPage, accessibilityMetadata } from "@/views/AccessibilityPage";

export const metadata: Metadata = accessibilityMetadata("es");

export default function Page() {
  return <AccessibilityPage locale="es" />;
}
