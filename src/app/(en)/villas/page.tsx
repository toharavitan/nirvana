import type { Metadata } from "next";

import { VillasPage, villasMetadata } from "@/views/VillasPage";

export const metadata: Metadata = villasMetadata("en");

export default function Page() {
  return <VillasPage locale="en" />;
}
