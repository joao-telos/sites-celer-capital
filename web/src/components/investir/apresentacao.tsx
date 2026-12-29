import Image from "next/image";
import { ArrowDown } from "lucide-react";

import {
  BotaoFormulario,
  type AbrirFormulario,
} from "@/components/investir/botao-formulario";

/* Copy da primeira versão da página, aprovada pelo jurídico do cliente. */
export function Apresentacao({ aoClicar }: { aoClicar: AbrirFormulario }) {
  return (
    <section className="bg-celeste">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[0.85fr_1fr] lg:items-center lg:gap-16 lg:py-24">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:aspect-[4/5]">
          <Image
            src="/fotos/crescimento.webp"
            alt="Duas pessoas analisando um relatório com gráficos"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-tr from-navy/70 via-navy-bright/25 to-navy-bright/10"
          />
        </div>

        <div>
          <h2 className="font-heading text-h2 font-bold text-balance text-navy">
            Seja um investidor Celer Capital!
          </h2>
          <div className="text-body mt-6 flex max-w-[62ch] flex-col gap-4 font-light text-navy/80">
            <p>
              As soluções de investimento da Celer Capital destinam-se a
              investidores que buscam remuneração competitiva atrelada ao CDI,
              por meio de uma estrutura pautada na transparência, na gestão de
              riscos e na experiência no mercado financeiro.
            </p>
            <p>
              Com alternativas de investimento de curto prazo e condições
              diferenciadas de remuneração, a Celer Capital atua com critérios
              rigorosos de análise de crédito e monitoramento contínuo da
              carteira de recebíveis.
            </p>
            <p>
              Entre em contato com a equipe especializada e conheça as
              possibilidades de investimento de acordo com seu perfil e seus
              objetivos financeiros.
            </p>
          </div>
          <BotaoFormulario
            aoClicar={aoClicar}
            className="mt-9 bg-navy text-gold-light hover:bg-navy-bright"
          >
            Fale com um especialista
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </BotaoFormulario>
        </div>
      </div>
    </section>
  );
}
