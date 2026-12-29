import type { Metadata } from "next";

import { Footer } from "@/components/footer";
import { Investir } from "@/components/investir";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "Quero investir | Celer Capital",
  description:
    "Conheça as soluções de investimento da Celer Capital: crédito privado de curto prazo, análise criteriosa de crédito e atendimento próximo.",
};

export default function InvestirPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Investir />
      </main>
      <Footer />
    </>
  );
}
