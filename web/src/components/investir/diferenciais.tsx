import {
  CalendarClock,
  ChartPie,
  FileCheckCorner,
  Percent,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

import { FotoAzul } from "@/components/ui/foto-azul";
import { SOBRE_BOX_GRADIENT } from "@/components/ui/gradient-background";

const DIFERENCIAIS = [
  {
    icon: Percent,
    titulo: "Remuneração referenciada ao CDI",
    texto:
      "Condições de remuneração definidas contratualmente, conforme as características de cada investimento.",
  },
  {
    icon: CalendarClock,
    titulo: "Horizonte de curto prazo",
    texto:
      "Operações de crédito com ciclos de vencimento de curto prazo, respeitadas as condições de liquidez do investimento.",
  },
  {
    icon: ShieldCheck,
    titulo: "Análise criteriosa de crédito",
    texto:
      "Avaliação cadastral, financeira e documental das empresas envolvidas nas operações.",
  },
  {
    icon: ChartPie,
    titulo: "Gestão da carteira",
    texto:
      "Acompanhamento dos recebíveis, vencimentos, liquidações e indicadores de inadimplência.",
  },
  {
    icon: FileCheckCorner,
    titulo: "Clareza contratual",
    texto:
      "Conhecimento prévio das condições, dos prazos, dos riscos e das obrigações estabelecidas.",
  },
  {
    icon: UsersRound,
    titulo: "Relacionamento personalizado",
    texto:
      "Comunicação direta com a equipe responsável e proximidade no acompanhamento do investimento.",
  },
];

/*
  O título mora dentro da foto. No desktop ela acompanha a altura dos seis
  cartões; no celular vira a capa da seção.
*/
export function Diferenciais() {
  return (
    <section id="diferenciais" className="bg-celeste">
      <div className="mx-auto grid max-w-7xl gap-5 px-6 py-16 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
        <div
          className="relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-[2rem] p-8 sm:p-10"
          style={{ background: SOBRE_BOX_GRADIENT }}
        >
          <FotoAzul
            src="/fotos/compromisso.webp"
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="object-[50%_30%] opacity-75 brightness-90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-navy via-navy/85 via-55% to-transparent lg:via-navy/75 lg:via-40%"
          />
          <div className="relative">
            <p className="text-caption leading-normal font-bold tracking-wider text-gold-light uppercase">
              Diferenciais do modelo de investimento
            </p>
            <h2 className="font-heading text-h2 mt-3 font-bold text-balance text-white">
              O que existe por trás da remuneração do seu capital?
            </h2>
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {DIFERENCIAIS.map(({ icon: Icone, titulo, texto }) => (
            <li
              key={titulo}
              className="rounded-2xl bg-white p-7 ring-1 ring-navy-bright/12"
            >
              <Icone
                className="size-8 text-gold"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="text-h3 mt-5 font-bold text-balance text-navy">
                {titulo}
              </h3>
              <p className="text-body mt-2 font-light text-navy/80">{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
