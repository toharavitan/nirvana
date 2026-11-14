import type { Metadata } from "next";

import { RootLayout, rootMetadata } from "@/i18n/RootLayout";

export { viewport } from "@/i18n/RootLayout";

export const metadata: Metadata = rootMetadata("en");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootLayout locale="en">{children}</RootLayout>;
}
