"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { Apresentacao } from "@/components/investir/apresentacao";
import {
  FORM_ID,
  type AbrirFormulario,
} from "@/components/investir/botao-formulario";
import { Diferenciais } from "@/components/investir/diferenciais";
import { Encerramento } from "@/components/investir/encerramento";
import { Jornada } from "@/components/investir/jornada";
import { Topo } from "@/components/investir/topo";
import { TallyEmbed } from "@/components/ui/tally-embed";

export function Investir() {
  const [aberto, setAberto] = useState(false);
  const formulario = useRef<HTMLElement>(null);

  const abrirFormulario: AbrirFormulario = (evento) => {
    // Ctrl, Cmd ou Shift + clique seguem o link, em outra aba ou janela.
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();

    // flushSync: a seção precisa existir no DOM antes de rolar até ela.
    flushSync(() => setAberto(true));
    formulario.current?.scrollIntoView();
    formulario.current?.focus({ preventScroll: true });
  };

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
      <Topo />
      <Apresentacao aoClicar={abrirFormulario} />
      <Jornada />
      <Diferenciais />
      <Encerramento aoClicar={abrirFormulario} />

      {/* Os dois botões da página abrem o mesmo formulário, aqui no fim. */}
      {aberto && (
        <section
          ref={formulario}
          id="formulario-investidor"
          tabIndex={-1}
          aria-label="Formulário para investidores"
          className="bg-celeste px-4 py-12 outline-none sm:px-10"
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
