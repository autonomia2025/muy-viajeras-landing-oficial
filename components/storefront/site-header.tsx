import Link from "next/link";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Catálogo", href: "/catalogo" },
  { label: "Promociones", href: "/promociones" },
  { label: "Organizadores", href: "/organizadores" },
  { label: "Accesorios", href: "/accesorios" },
  { label: "Más", href: "/mas" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-bubblegum/40 bg-cream/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <span className="block font-script text-3xl italic text-ruby-petals">
            Muy Viajeras
          </span>
          <span className="block text-xs font-bold uppercase tracking-[0.24em] text-cherry-soda">
            Chile
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-5 text-sm font-medium text-ink/80 lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-ruby-petals"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-sm font-semibold text-ruby-petals">
          <Link href="/buscar" aria-label="Buscar productos">
            Buscar
          </Link>
          <Link href="/cuenta" aria-label="Cuenta">
            Cuenta
          </Link>
          <Link href="/carrito" aria-label="Carrito">
            Carrito
          </Link>
        </div>
      </div>
    </header>
  );
}
