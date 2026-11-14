import type { Metadata } from "next";

import { ExperiencesPage, experiencesMetadata } from "@/views/ExperiencesPage";

export const metadata: Metadata = experiencesMetadata("en");

export default function Page() {
  return <ExperiencesPage locale="en" />;
}
