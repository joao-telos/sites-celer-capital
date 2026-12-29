import type { MouseEvent, ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* Os campos vivem no painel do Tally, no formulário "Investidores". */
export const FORM_ID = "J1L0qz";

export type AbrirFormulario = (evento: MouseEvent<HTMLAnchorElement>) => void;

interface BotaoFormularioProps {
  aoClicar: AbrirFormulario;
  className?: string;
  children: ReactNode;
}

/**
 * É um link de verdade para o formulário no Tally, que o clique transforma
 * em "abrir aqui mesmo". Se o JavaScript não carregar, o botão ainda leva ao
 * formulário.
 */
export function BotaoFormulario({
  aoClicar,
  className,
  children,
}: BotaoFormularioProps) {
  return (
    <a
      href={`https://tally.so/r/${FORM_ID}`}
      onClick={aoClicar}
      className={cn(
        buttonVariants({ size: "lg" }),
        "text-caption h-auto rounded-full px-7 py-3.5 font-bold tracking-wider uppercase",
        className
      )}
    >
      {children}
    </a>
  );
}
