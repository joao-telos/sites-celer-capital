"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { MenuCelular } from "@/components/ui/menu-celular";
import { useScrolled } from "@/hooks/use-scrolled";
import { LOGIN_URL, NAV_LINKS } from "@/lib/navegacao";
import { cn } from "@/lib/utils";

/*
  Abaixo de `lg` os links ficam no menu que abre ao toque, e a barra só tem
  espaço para um dos dois botões em tela de celular. No topo aparece o Login,
  porque o Hero logo abaixo já traz o botão de antecipar. Depois de rolar, a
  logo encolhe e entra o "Antecipar agora". Antes os dois disputavam a
  largura e o de antecipar saía cortado: ia até 421px numa tela de 375.
*/
export function Navbar() {
  const scrolled = useScrolled();
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 sm:px-4">
      <nav
        aria-label="Navegação principal"
        className={cn(
          "flex w-full items-center justify-between transition-[max-width,margin,padding,border-radius,background-color,box-shadow] duration-300 ease-out",
          scrolled
            ? "mt-3 max-w-4xl rounded-full bg-navy/95 px-5 py-2 shadow-lg shadow-black/20 ring-1 ring-white/10 backdrop-blur-md"
            : "mt-0 max-w-7xl rounded-none bg-transparent px-3 py-6"
        )}
      >
        {/* #top é âncora padrão do HTML: sobe até o topo da home. */}
        <Link
          href="/#top"
          aria-label="Celer Capital — página inicial"
          className={cn(
            "relative shrink-0 overflow-hidden transition-[width] duration-300 ease-out",
            scrolled ? "h-8 w-8" : "h-9 w-[150px]"
          )}
        >
          <Image
            src="/logo/celer-horizontal.png"
            alt=""
            fill
            priority
            sizes="150px"
            className={cn(
              "object-contain object-left transition-opacity duration-300",
              scrolled ? "opacity-0" : "opacity-100"
            )}
          />
          <Image
            src="/logo/celer-icon.png"
            alt=""
            fill
            sizes="32px"
            className={cn(
              "object-contain object-left transition-opacity duration-300",
              scrolled ? "opacity-100" : "opacity-0"
            )}
          />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const atual = link.href === pathname;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={atual ? "page" : undefined}
                  className={cn(
                    "text-caption font-medium tracking-wide transition-colors hover:text-white",
                    atual ? "text-gold-light" : "text-white/70"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href={LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-auto rounded-full border-white/25 bg-transparent px-4 py-2 text-caption font-bold tracking-wider text-white/70 uppercase transition-colors hover:bg-white/10 hover:text-white",
              scrolled && "max-sm:hidden"
            )}
          >
            Login
          </a>
          {/* Aponta para o formulário, não mais para o WhatsApp — o
              WhatsApp virou o botão flutuante, presente em toda a página. */}
          <Link
            href="/#formulario"
            className={cn(
              buttonVariants({ size: "sm" }),
              "h-auto rounded-full bg-gold px-4 py-2 text-caption font-bold tracking-wider text-navy uppercase hover:bg-gold-light",
              !scrolled && "max-sm:hidden"
            )}
          >
            Antecipar agora
            <ArrowRight className="size-3" aria-hidden="true" />
          </Link>
          <MenuCelular className="lg:hidden" />
        </div>
      </nav>
    </header>
  );
}
