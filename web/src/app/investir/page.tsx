import type { Metadata } from "next";

import { Footer } from "@/components/footer";
import { Investir } from "@/components/investir";
import { Navbar } from "@/components/navbar";
import {
  GradientBackground,
  HERO_GRADIENT,
} from "@/components/ui/gradient-background";

export const metadata: Metadata = {
  title: "Quero investir | Celer Capital",
  description:
    "Conheça as soluções de investimento da Celer Capital: remuneração competitiva atrelada ao CDI, gestão de riscos e atendimento especializado.",
};

export default function InvestirPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        {/*
          A navbar é transparente no topo e tem logo e links brancos, então
          precisa de um fundo escuro atrás. Na home quem faz isso é o Hero;
          aqui é esta faixa, com o mesmo gradiente e a altura da navbar.
        */}
        <div aria-hidden="true" className="relative h-[84px] shrink-0">
          <GradientBackground gradient={HERO_GRADIENT} />
        </div>
        <Investir />
      </main>
      <Footer />
    </>
  );
}
