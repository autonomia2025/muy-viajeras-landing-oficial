import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

function buildHref(
  page: number,
  searchParams: Record<string, string | string[] | undefined>,
) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (!value || key === "pagina") {
      return;
    }

    params.set(key, Array.isArray(value) ? value[0] : value);
  });

  if (page > 1) {
    params.set("pagina", String(page));
  }

  const queryString = params.toString();
  return queryString ? `/catalogo?${queryString}` : "/catalogo";
}

export function CatalogPagination({
  currentPage,
  totalPages,
  searchParams,
}: {
  currentPage: number;
  totalPages: number;
  searchParams: Record<string, string | string[] | undefined>;
}) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      className="mt-10 flex items-center justify-center gap-2"
      aria-label="Paginación"
    >
      <Link
        href={buildHref(Math.max(1, currentPage - 1), searchParams)}
        aria-disabled={currentPage === 1}
        className={`grid size-10 place-items-center rounded-full border border-bubblegum bg-white text-ruby-petals transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals ${
          currentPage === 1 ? "pointer-events-none opacity-40" : "hover:bg-pink-mist"
        }`}
      >
        <span className="sr-only">Página anterior</span>
        <ChevronLeft aria-hidden="true" size={18} />
      </Link>

      {pages.map((page) => (
        <Link
          key={page}
          href={buildHref(page, searchParams)}
          aria-current={page === currentPage ? "page" : undefined}
          className={`grid size-10 place-items-center rounded-full text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals ${
            page === currentPage
              ? "bg-ruby-petals text-white"
              : "border border-bubblegum bg-white text-ruby-petals hover:bg-pink-mist"
          }`}
        >
          {page}
        </Link>
      ))}

      <Link
        href={buildHref(Math.min(totalPages, currentPage + 1), searchParams)}
        aria-disabled={currentPage === totalPages}
        className={`grid size-10 place-items-center rounded-full border border-bubblegum bg-white text-ruby-petals transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals ${
          currentPage === totalPages
            ? "pointer-events-none opacity-40"
            : "hover:bg-pink-mist"
        }`}
      >
        <span className="sr-only">Página siguiente</span>
        <ChevronRight aria-hidden="true" size={18} />
      </Link>
    </nav>
  );
}
