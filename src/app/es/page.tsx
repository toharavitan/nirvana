import type { Metadata } from "next";

import { HomePage, homeMetadata } from "@/views/HomePage";

export const metadata: Metadata = homeMetadata("es");

export default function Page() {
  return <HomePage locale="es" />;
}
