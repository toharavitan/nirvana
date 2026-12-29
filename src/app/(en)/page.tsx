import type { Metadata } from "next";

import { HomePage, homeMetadata } from "@/views/HomePage";

export const metadata: Metadata = homeMetadata("en");

export default function Page() {
  return <HomePage locale="en" />;
}
