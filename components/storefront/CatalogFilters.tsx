"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useCallback, useEffect, useRef, useState } from "react";
import { Filter, Search, X } from "lucide-react";

export type CatalogFilterCategory = {
  name: string;
  slug: string;
};

type CatalogFiltersProps = {
  categories: CatalogFilterCategory[];
};

function useCatalogParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pushParam = useCallback((updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (!value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    params.delete("pagina");
    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  }, [pathname, router, searchParams]);

  return { searchParams, pushParam };
}

function FilterPanel({
  categories,
  onNavigate,
}: CatalogFiltersProps & { onNavigate?: () => void }) {
  const { searchParams, pushParam } = useCatalogParams();
  const selectedCategory = searchParams.get("categoria");
  const onlyPromos = searchParams.get("promociones") === "true";
  const currentQuery = searchParams.get("q") ?? "";
  const [searchValue, setSearchValue] = useState(currentQuery);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (searchValue !== currentQuery) {
        pushParam({ q: searchValue.trim() || null });
      }
    }, 400);

    return () => window.clearTimeout(timeout);
  }, [searchValue, currentQuery, pushParam]);

  function handleCategory(slug: string | null) {
    pushParam({ categoria: slug });
    onNavigate?.();
  }

  function handlePromotions(event: ChangeEvent<HTMLInputElement>) {
    pushParam({ promociones: event.target.checked ? "true" : null });
  }

  return (
    <div className="grid gap-8">
      <div>
        <label
          htmlFor="catalog-search"
          className="text-sm font-bold uppercase tracking-[0.18em] text-ruby-petals"
        >
          Buscar
        </label>
        <div className="relative mt-3">
          <Search
            aria-hidden="true"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-ruby-petals/70"
            size={18}
          />
          <input
            id="catalog-search"
            type="search"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Maleta, botella..."
            className="h-12 w-full rounded-full border border-bubblegum bg-white pl-11 pr-4 text-sm text-ink outline-none transition focus:border-ruby-petals focus:ring-2 focus:ring-pink-mist"
          />
        </div>
      </div>

      <div>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-ruby-petals">
          Categorías
        </p>
        <div className="mt-3 grid gap-1">
          <button
            type="button"
            onClick={() => handleCategory(null)}
            className={`rounded-full px-4 py-2 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals ${
              !selectedCategory
                ? "bg-ruby-petals text-white"
                : "text-ink hover:bg-pink-mist"
            }`}
          >
            Todas
          </button>
          {categories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => handleCategory(category.slug)}
              className={`rounded-full px-4 py-2 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals ${
                selectedCategory === category.slug
                  ? "bg-ruby-petals text-white"
                  : "text-ink hover:bg-pink-mist"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <label className="flex items-center justify-between gap-4 rounded-lg border border-bubblegum/60 bg-white px-4 py-3 text-sm font-semibold text-ink">
        <span>Solo promociones</span>
        <input
          type="checkbox"
          checked={onlyPromos}
          onChange={handlePromotions}
          className="size-5 rounded border-bubblegum text-ruby-petals focus:ring-ruby-petals"
        />
      </label>

      <Link
        href="/catalogo"
        onClick={() => {
          setSearchValue("");
          onNavigate?.();
        }}
        className="inline-flex items-center justify-center rounded-full border border-ruby-petals px-5 py-3 text-sm font-bold text-ruby-petals transition hover:bg-ruby-petals hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
      >
        Limpiar filtros
      </Link>
    </div>
  );
}

export function CatalogFilters({ categories }: CatalogFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousActiveElement = document.activeElement as HTMLElement | null;
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusableElements = Array.from(
      drawerRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
    );

    focusableElements[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || focusableElements.length === 0) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <aside className="hidden rounded-lg border border-bubblegum/50 bg-white/65 p-5 shadow-sm lg:block">
        <FilterPanel categories={categories} />
      </aside>

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-full bg-ruby-petals px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals lg:hidden"
      >
        <Filter aria-hidden="true" size={17} />
        Filtrar
      </button>

      {isOpen ? (
        <div
          className="fixed inset-0 z-[80] bg-ink/45 backdrop-blur-sm lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filtros del catálogo"
        >
          <div
            ref={drawerRef}
            className="ml-auto flex h-full w-[88vw] max-w-sm flex-col overflow-y-auto bg-cream p-5 shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-2xl text-ruby-petals">
                Filtros
              </h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="grid size-10 place-items-center rounded-full bg-white text-ruby-petals shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
              >
                <span className="sr-only">Cerrar filtros</span>
                <X aria-hidden="true" size={19} />
              </button>
            </div>
            <FilterPanel
              categories={categories}
              onNavigate={() => setIsOpen(false)}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
