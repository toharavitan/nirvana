import type { Metadata } from "next";

import { RootLayout, rootMetadata } from "@/i18n/RootLayout";

export { viewport } from "@/i18n/RootLayout";

export const metadata: Metadata = rootMetadata("es");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootLayout locale="es">{children}</RootLayout>;
}
