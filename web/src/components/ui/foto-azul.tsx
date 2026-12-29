import Image from "next/image";

import { cn } from "@/lib/utils";

interface FotoAzulProps {
  src: string;
  sizes: string;
  /** Classes da imagem: opacidade, recorte e máscara. */
  className?: string;
  /** Use só na foto que aparece antes de rolar a página. */
  carregarJa?: boolean;
}

/**
 * Foto de fundo pintada com o azul da seção.
 *
 * O `luminosity` aproveita só o claro e escuro da foto e tira a cor do que
 * está atrás. É o véu de marca do manual feito de outro jeito: a rodovia
 * vermelha de Celeridade vira uma estrada de luz azul, em vez de vermelho
 * escurecido.
 *
 * Quem calibra o contraste do texto é a opacidade passada em `className`. A
 * seção precisa ser `relative isolate` e ter o fundo escuro nela mesma ou
 * num irmão anterior, senão não há azul para a foto pegar.
 */
export function FotoAzul({ src, sizes, className, carregarJa }: FotoAzulProps) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      fill
      sizes={sizes}
      loading={carregarJa ? "eager" : "lazy"}
      fetchPriority={carregarJa ? "high" : "auto"}
      className={cn(
        "pointer-events-none object-cover mix-blend-luminosity",
        className
      )}
    />
  );
}
