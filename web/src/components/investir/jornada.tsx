"use client";

import { FotoAzul } from "@/components/ui/foto-azul";
import {
  GradientBackground,
  HERO_GRADIENT,
} from "@/components/ui/gradient-background";
import { useInViewOnce } from "@/hooks/use-in-view-once";
import { cn } from "@/lib/utils";

const ETAPAS = [
  {
    titulo: "Conversa inicial e alinhamento de perfil",
    texto:
      "Um primeiro contato com nossa equipe para conhecer seu perfil, seus objetivos financeiros e suas expectativas de investimento.",
  },
  {
    titulo: "Apresentação das condições",
    texto:
      "Esclarecimento sobre a modalidade, remuneração, prazos, riscos e características contratuais.",
  },
  {
    titulo: "Formalização",
    texto:
      "Análise da documentação e formalização contratual das condições acordadas entre as partes.",
  },
  {
    titulo: "Acompanhamento do investimento",
    texto:
      "Relacionamento contínuo com a equipe da Celer Capital e acompanhamento das condições estabelecidas.",
  },
];

/*
  A estrada com rastro de luz é a jornada, e a linha dourada que liga as
  etapas se desenha quando a seção entra na tela, na mesma direção. É a única
  animação da página.

  As etapas em si nunca ficam escondidas: só a linha se move.
*/
export function Jornada() {
  const { ref, inView } = useInViewOnce<HTMLOListElement>({
    rootMargin: "0px 0px -20% 0px",
  });

  return (
    <section
      id="jornada"
      className="relative isolate overflow-hidden px-6 py-20 sm:px-10 lg:py-28"
    >
      <GradientBackground gradient={HERO_GRADIENT} />
      <FotoAzul
        src="/fotos/celeridade.webp"
        sizes="100vw"
        className="object-[50%_22%] opacity-70 brightness-[0.55]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-navy/30" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <h2 className="font-heading text-h2 font-bold text-white">
          Jornada do Investidor
        </h2>

        <ol
          ref={ref}
          className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-8"
        >
          {ETAPAS.map((etapa, i) => (
            <li
              key={etapa.titulo}
              className="relative grid grid-cols-[3rem_1fr] gap-5 lg:block"
            >
              {/* Trecho até o próximo círculo: em pé no celular, deitado no
                  desktop. O negativo cobre o espaço entre as etapas. */}
              {i < ETAPAS.length - 1 && (
                <span
                  aria-hidden="true"
                  style={{ transitionDelay: `${i * 0.35}s` }}
                  className={cn(
                    "absolute top-12 -bottom-10 left-6 w-px origin-top bg-gold-light/70 transition-transform duration-500 ease-out lg:top-6 lg:-right-8 lg:bottom-auto lg:left-12 lg:h-px lg:w-auto lg:origin-left",
                    inView
                      ? "scale-100"
                      : "scale-y-0 lg:scale-x-0 lg:scale-y-100"
                  )}
                />
              )}
              <span className="font-heading flex size-12 items-center justify-center rounded-full border-2 border-gold-light bg-navy text-2xl font-bold text-gold-light">
                {i + 1}
              </span>
              <div className="pt-2 lg:pt-6 lg:pr-4">
                <h3 className="text-h3 font-bold text-balance text-white lg:min-h-[2lh]">
                  {etapa.titulo}
                </h3>
                <p className="text-body mt-3 max-w-[48ch] font-light text-white/80">
                  {etapa.texto}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
