"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const sortOptions = [
  { label: "Más recientes", value: "recientes" },
  { label: "Precio: menor a mayor", value: "precio-asc" },
  { label: "Precio: mayor a menor", value: "precio-desc" },
  { label: "Nombre", value: "nombre" },
];

export function CatalogSort({ currentSort }: { currentSort: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleSort(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("orden", value);
    params.delete("pagina");
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <label className="flex items-center gap-3 text-sm font-semibold text-ink">
      <span className="sr-only sm:not-sr-only">Ordenar por</span>
      <select
        value={currentSort}
        onChange={(event) => handleSort(event.target.value)}
        aria-label="Ordenar productos"
        className="h-11 rounded-full border border-bubblegum bg-white px-4 text-sm font-semibold text-ink outline-none transition focus:border-ruby-petals focus:ring-2 focus:ring-pink-mist"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
