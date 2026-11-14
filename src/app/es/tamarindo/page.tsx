import type { Metadata } from "next";

import { TamarindoPage, tamarindoMetadata } from "@/views/TamarindoPage";

export const metadata: Metadata = tamarindoMetadata("es");

export default function Page() {
  return <TamarindoPage locale="es" />;
}
