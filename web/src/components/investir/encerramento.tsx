import { ArrowDown } from "lucide-react";

import {
  BotaoFormulario,
  type AbrirFormulario,
} from "@/components/investir/botao-formulario";
import { FotoAzul } from "@/components/ui/foto-azul";
import {
  GradientBackground,
  HERO_GRADIENT,
} from "@/components/ui/gradient-background";

export function Encerramento({ aoClicar }: { aoClicar: AbrirFormulario }) {
  return (
    <section className="relative isolate overflow-hidden px-6 py-20 text-center sm:px-10 lg:py-28">
      <GradientBackground gradient={HERO_GRADIENT} />
      <FotoAzul
        src="/fotos/sobre-fundo.webp"
        sizes="100vw"
        className="object-[50%_45%] opacity-65 brightness-[0.6] contrast-125"
      />
      {/* Mais escuro no centro, onde fica o texto, para as mãos continuarem
          visíveis nas laterais. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,26,75,0.72)_0%,rgba(0,26,75,0.6)_45%,rgba(0,26,75,0.15)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="text-caption font-bold tracking-wider text-gold-light uppercase">
          Celer Capital | Investidores
        </p>
        <h2 className="font-heading text-h2 mt-4 font-bold text-balance text-white">
          Grandes decisões financeiras começam com conhecimento.
        </h2>
        <p className="text-body mx-auto mt-5 max-w-[56ch] font-light text-white/80">
          Conheça o mercado de crédito privado, esclareça suas dúvidas e entenda
          as características dessa modalidade de investimento.
        </p>
        <BotaoFormulario
          aoClicar={aoClicar}
          className="mt-9 bg-gold text-navy hover:bg-gold-light"
        >
          Fale com nossa equipe
          <ArrowDown className="size-3.5" aria-hidden="true" />
        </BotaoFormulario>
      </div>
    </section>
  );
}
