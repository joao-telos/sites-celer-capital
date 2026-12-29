import { ChartNoAxesCombined, Handshake, ShieldCheck } from "lucide-react";

import { FotoAzul } from "@/components/ui/foto-azul";
import {
  GradientBackground,
  HERO_GRADIENT,
} from "@/components/ui/gradient-background";

const PILARES = [
  { icon: ChartNoAxesCombined, titulo: "Crédito privado" },
  { icon: ShieldCheck, titulo: "Gestão de riscos" },
  { icon: Handshake, titulo: "Atendimento próximo" },
];

/*
  Sem botão de propósito: o cliente riscou o "Entenda como funciona" do
  rascunho. O primeiro botão da página fica na apresentação, logo abaixo.

  A foto ocupa a metade direita e some em direção ao texto. No celular não
  há metade livre, então ela vira fundo inteiro e bem mais apagada.

  A mesa e os papéis são quase brancos. Com a foto mais forte (0.75), eles
  estouravam num azul claro, e o cliente pediu para suavizar (2026-12-29).
*/
export function Topo() {
  return (
    <section className="relative isolate flex min-h-[88vh] flex-col overflow-hidden">
      <GradientBackground gradient={HERO_GRADIENT} />
      <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
        <FotoAzul
          src="/fotos/parceria.webp"
          sizes="(min-width: 1024px) 58vw, 100vw"
          carregarJa
          className="object-[50%_30%] opacity-45 brightness-[0.45] lg:[mask-image:linear-gradient(to_right,transparent_8%,black_60%)] lg:opacity-55 lg:brightness-[0.6]"
        />
      </div>
      {/* A navbar é transparente no topo e tem texto branco: sem isto, a
          parte clara da foto passaria por trás do Login. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-navy/80 to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-32 pb-14 sm:px-10">
        <div className="max-w-[40rem]">
          <p className="text-caption font-bold tracking-wider text-gold-light uppercase">
            Investimentos | Celer Capital
          </p>
          <h1 className="font-heading text-stat mt-5 font-bold text-balance text-white">
            Novas perspectivas{" "}
            <span className="font-light text-gold-light">
              para o crescimento do seu patrimônio.
            </span>
          </h1>
          <p className="text-lead mt-7 max-w-[34rem] font-light text-white/80">
            O crédito privado como alternativa de diversificação patrimonial,
            com foco em operações de curto prazo, análise criteriosa de crédito
            e acompanhamento contínuo da carteira de recebíveis.
          </p>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/15 bg-navy/55 backdrop-blur-sm">
        <ul className="mx-auto grid max-w-7xl gap-5 px-6 py-7 sm:grid-cols-3 sm:px-10">
          {PILARES.map(({ icon: Icone, titulo }) => (
            <li key={titulo} className="flex items-center gap-4">
              <Icone
                className="size-7 shrink-0 text-gold-light"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="text-body font-bold text-white">{titulo}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
