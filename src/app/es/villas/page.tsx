import type { Metadata } from "next";

import { VillasPage, villasMetadata } from "@/views/VillasPage";

export const metadata: Metadata = villasMetadata("es");

export default function Page() {
  return <VillasPage locale="es" />;
}
