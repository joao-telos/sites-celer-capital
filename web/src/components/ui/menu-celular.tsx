"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Popover } from "@base-ui/react/popover";
import { Menu, X } from "lucide-react";

import { LOGIN_URL, NAV_LINKS } from "@/lib/navegacao";
import { cn } from "@/lib/utils";

const ITEM =
  "text-body block rounded-xl px-4 py-3 font-medium transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none";

/**
 * Menu de navegação das telas menores, onde os links não cabem na barra.
 * O Popover do Base UI cuida do foco, do Esc e do toque fora para fechar.
 */
export function MenuCelular({ className }: { className?: string }) {
  const [aberto, setAberto] = useState(false);
  const pathname = usePathname();
  const Icone = aberto ? X : Menu;

  return (
    <Popover.Root open={aberto} onOpenChange={setAberto}>
      <Popover.Trigger
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none",
          className
        )}
      >
        <Icone className="size-6" aria-hidden="true" />
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner
          side="bottom"
          align="end"
          sideOffset={12}
          collisionPadding={12}
          className="z-50 lg:hidden"
        >
          <Popover.Popup
            aria-label="Menu"
            className="w-64 origin-top-right rounded-3xl bg-navy p-2 text-white shadow-lg ring-1 shadow-black/20 ring-white/10 transition-[opacity,scale] duration-200 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
          >
            <ul>
              {NAV_LINKS.map((link) => {
                const atual = link.href === pathname;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setAberto(false)}
                      aria-current={atual ? "page" : undefined}
                      className={cn(ITEM, atual && "text-gold-light")}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li className="mt-2 border-t border-white/10 pt-2">
                <a
                  href={LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setAberto(false)}
                  className={ITEM}
                >
                  Login
                </a>
              </li>
            </ul>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
