"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import {
  ArrowDown,
  ChartNoAxesCombined,
  Handshake,
  ShieldCheck,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { TallyEmbed } from "@/components/ui/tally-embed";
import { cn } from "@/lib/utils";

/* Os campos vivem no painel do Tally, no formulário "Investidores". */
const FORM_ID = "J1L0qz";

const PILARES = [
  { icon: ChartNoAxesCombined, titulo: "Remuneração competitiva" },
  { icon: ShieldCheck, titulo: "Gestão de riscos" },
  { icon: Handshake, titulo: "Atendimento personalizado" },
];

export function Investir() {
  const [aberto, setAberto] = useState(false);
  const formulario = useRef<HTMLElement>(null);

  function abrirFormulario(evento: MouseEvent<HTMLAnchorElement>) {
    // Ctrl, Cmd ou Shift + clique seguem o link, em outra aba ou janela.
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();

    // flushSync: a seção precisa existir no DOM antes de rolar até ela.
    flushSync(() => setAberto(true));
    formulario.current?.scrollIntoView();
    formulario.current?.focus({ preventScroll: true });
  }

  /*
    Depois do envio o formulário de umas 2.400px vira um agradecimento de
    200px. A página encolhe e a pessoa cairia no rodapé, sem ver que deu
    certo. Aqui ela volta para o topo da seção, onde o aviso aparece.
  */
  useEffect(() => {
    function aoEnviar(evento: MessageEvent) {
      if (evento.origin !== "https://tally.so") return;
      if (typeof evento.data !== "string") return;
      if (!evento.data.includes("Tally.FormSubmitted")) return;
      formulario.current?.scrollIntoView();
    }

    window.addEventListener("message", aoEnviar);
    return () => window.removeEventListener("message", aoEnviar);
  }, []);

  return (
    <>
      <section className="surface-wash-down">
        <div className="mx-auto max-w-7xl px-6 pt-14 pb-10 text-center sm:px-10 lg:pt-20 lg:pb-14">
          <p className="text-caption font-bold tracking-wider text-gold-dark uppercase">
            Novas oportunidades para o seu capital
          </p>
          <h1 className="font-heading text-h2 mt-4 font-bold text-navy">
            Seja um investidor Celer Capital!
          </h1>
          <div aria-hidden="true" className="mx-auto mt-6 h-0.5 w-14 bg-gold" />

          <div className="text-body mx-auto mt-8 flex max-w-[68ch] flex-col gap-5 font-light text-navy/70">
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

          {/*
            É um link de verdade para o formulário no Tally, que o clique
            transforma em "abrir aqui mesmo". Se o JavaScript não carregar,
            o botão ainda leva ao formulário.
          */}
          <a
            href={`https://tally.so/r/${FORM_ID}`}
            onClick={abrirFormulario}
            className={cn(
              buttonVariants({ size: "lg" }),
              "text-caption mt-10 h-auto rounded-full bg-navy px-7 py-3.5 font-bold tracking-wider text-gold-light uppercase hover:bg-navy-bright"
            )}
          >
            Fale com um especialista
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </a>

          <ul className="mx-auto mt-14 grid max-w-4xl gap-8 border-t border-navy/10 pt-10 sm:grid-cols-3">
            {PILARES.map(({ icon: Icone, titulo }) => (
              <li key={titulo} className="flex flex-col items-center gap-3">
                <Icone
                  className="size-7 text-gold-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="text-body font-bold text-navy">{titulo}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {aberto && (
        <section
          ref={formulario}
          id="formulario-investidor"
          tabIndex={-1}
          aria-label="Formulário para investidores"
          className="bg-cream px-4 pt-4 pb-12 outline-none sm:px-10"
        >
          <div className="mx-auto max-w-3xl animate-in rounded-3xl bg-white px-4 py-6 shadow-sm ring-1 ring-navy/8 duration-500 fade-in slide-in-from-top-2 sm:px-10 sm:py-8">
            {/*
              2800 cobre o pior caso medido: 2.785px numa tela de 320px. O
              Tally às vezes leva mais de 6s para ajustar a altura, e nesse
              intervalo o iframe não rola: com menos que isso o botão de
              enviar ficaria escondido no celular.
            */}
            <TallyEmbed
              formId={FORM_ID}
              altura={2800}
              titulo="Formulário para investidores da Celer Capital"
            />
          </div>
        </section>
      )}
    </>
  );
}
