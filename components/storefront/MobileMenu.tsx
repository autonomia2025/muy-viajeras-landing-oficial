"use client";

import Link from "next/link";
import { ChevronDown, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useState } from "react";

export type StorefrontNavItem = {
  label: string;
  href: string;
  active?: boolean;
};

type MobileMenuProps = {
  navItems: StorefrontNavItem[];
  moreItems: StorefrontNavItem[];
  accountHref: string;
};

export function MobileMenu({
  navItems,
  moreItems,
  accountHref,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        aria-expanded={isOpen}
        aria-controls="mobile-storefront-menu"
        className="inline-flex size-11 items-center justify-center rounded-full bg-white/80 text-ruby-petals shadow-sm ring-1 ring-bubblegum/50 transition hover:bg-pink-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
      >
        <span className="sr-only">Abrir menú</span>
        {isOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
      </button>

      {isOpen ? (
        <div
          id="mobile-storefront-menu"
          className="absolute inset-x-4 top-[calc(100%+0.75rem)] z-50 rounded-2xl border border-bubblegum/60 bg-white/95 p-4 shadow-xl backdrop-blur"
        >
          <nav aria-label="Navegación móvil" className="grid gap-1">
            {[...navItems, ...moreItems].map((item) => (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-ink transition hover:bg-pink-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-bubblegum/50 pt-4 text-ruby-petals">
            <Link
              href="/buscar"
              className="inline-flex size-10 items-center justify-center rounded-full bg-pink-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
              aria-label="Buscar productos"
            >
              <Search aria-hidden="true" size={19} />
            </Link>
            <Link
              href={accountHref}
              className="inline-flex size-10 items-center justify-center rounded-full bg-pink-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
              aria-label="Cuenta"
            >
              <UserRound aria-hidden="true" size={19} />
            </Link>
            <Link
              href="/carrito"
              className="relative inline-flex size-10 items-center justify-center rounded-full bg-pink-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
              aria-label="Carrito"
            >
              <ShoppingBag aria-hidden="true" size={19} />
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-cherry-soda text-[10px] font-bold text-white">
                0
              </span>
            </Link>
          </div>

          {moreItems.length > 0 ? (
            <p className="mt-3 inline-flex items-center gap-1 px-4 text-xs font-semibold uppercase tracking-[0.18em] text-ruby-petals/75">
              Más categorías <ChevronDown aria-hidden="true" size={14} />
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
