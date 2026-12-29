"use client";

import Script from "next/script";

const EMBED = "https://tally.so/widgets/embed.js";

/*
  Os parâmetros são nossos, não os do snippet do Tally. `dynamicHeight` é o
  que faz o iframe acompanhar a altura do formulário; sem ele a altura fixa
  corta o conteúdo. `formEventsForwarding` repassa os eventos do formulário
  (enviado, trocou de página) para o site. Caminho `/embed/`, não `/r/`: é o
  otimizado para iframe.
*/
const PARAMETROS =
  "?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&formEventsForwarding=1";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

interface TallyEmbedProps {
  /** Id do formulário no Tally, o trecho final de tally.so/r/ID. */
  formId: string;
  /** Altura em px até o script do Tally assumir, ou se ele não carregar. */
  altura: number;
  titulo: string;
}

/**
 * Formulário do Tally embutido na página.
 *
 * O `src` vai direto no iframe, e não em `data-tally-src` como no snippet
 * que o Tally entrega: assim o formulário aparece mesmo com o embed.js
 * bloqueado por extensão ou fora do ar. O script só acrescenta a altura
 * dinâmica. Sem ele o iframe mantém `altura` e rola por dentro.
 */
export function TallyEmbed({ formId, altura, titulo }: TallyEmbedProps) {
  return (
    <>
      <iframe
        src={`https://tally.so/embed/${formId}${PARAMETROS}`}
        loading="lazy"
        width="100%"
        height={altura}
        title={titulo}
        className="w-full border-0"
      />
      {/*
        onReady, não onLoad. O onLoad roda uma vez só, no primeiro
        carregamento do script; quem navega entre a home e /investir monta
        um iframe novo com o script já carregado, e ele ficaria sem altura
        dinâmica. O onReady roda também a cada montagem.

        afterInteractive, não lazyOnload: o lazyOnload espera o navegador
        ficar ocioso, e numa aba que nunca fica o script não chega.
      */}
      <Script
        src={EMBED}
        strategy="afterInteractive"
        onReady={() => window.Tally?.loadEmbeds()}
      />
    </>
  );
}
