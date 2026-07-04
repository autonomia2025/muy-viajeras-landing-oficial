import Link from "next/link";
import { Camera, Music2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

type Category = {
  name: string;
  slug: string;
};

async function getFooterCategories() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("categories")
      .select("name, slug")
      .eq("is_active", true)
      .order("display_order", { ascending: true })
      .limit(5);

    if (error) {
      return [];
    }

    return (data ?? []) as Category[];
  } catch {
    return [];
  }
}

const fallbackCategories: Category[] = [
  { name: "Maletas", slug: "maletas" },
  { name: "Organizadores", slug: "organizadores" },
  { name: "Neceseres y Accesorios", slug: "neceseres-y-accesorios" },
  { name: "Botellas y Termos", slug: "botellas-y-termos" },
  { name: "Pasaportes y Documentos", slug: "pasaportes-y-documentos" },
];

const helpLinks = [
  { label: "Preguntas frecuentes", href: "/faq" },
  { label: "Envíos y devoluciones", href: "/envios" },
  { label: "Contacto", href: "/contacto" },
  { label: "Términos y condiciones", href: "/terminos" },
];

const brandLinks = [
  { label: "Sobre nosotros", href: "/sobre-nosotros" },
  { label: "Blog", href: "/blog" },
  { label: "Trabaja con nosotros", href: "/trabaja-con-nosotros" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; href: string }>;
}) {
  return (
    <div>
      <h3 className="font-display text-lg text-pink-mist">{title}</h3>
      <ul className="mt-4 grid gap-3 text-sm text-cream/70">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition hover:text-pink-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-mist"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function Footer() {
  const categories = await getFooterCategories();
  const categoryLinks = (categories.length > 0 ? categories : fallbackCategories).map(
    (category) => ({
      label: category.name,
      href: `/catalogo?categoria=${category.slug}`,
    }),
  );

  return (
    <footer className="bg-ink px-4 py-12 text-cream sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <Link
              href="/"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-mist"
            >
              <span className="block font-script text-4xl italic leading-none text-cherry-soda">
                Muy Viajeras
              </span>
              <span className="ml-1 block text-xs font-bold uppercase tracking-[0.34em] text-pink-mist">
                Chile
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-cream/70">
              Accesorios para moverte ligera, ordenada y con una chispa de
              aventura en cada destino.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                href="https://instagram.com"
                className="grid size-10 place-items-center rounded-full bg-pink-mist/10 text-pink-mist transition hover:bg-pink-mist hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-mist"
                aria-label="Instagram"
              >
                <Camera aria-hidden="true" size={19} />
              </Link>
              <Link
                href="https://www.tiktok.com"
                className="grid size-10 place-items-center rounded-full bg-pink-mist/10 text-pink-mist transition hover:bg-pink-mist hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-mist"
                aria-label="TikTok"
              >
                <Music2 aria-hidden="true" size={19} />
              </Link>
            </div>
          </div>

          <FooterColumn title="Comprar" links={categoryLinks} />
          <FooterColumn title="Ayuda" links={helpLinks} />
          <FooterColumn title="Muy Viajeras" links={brandLinks} />
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-pink-mist/15 pt-6 text-sm text-cream/60 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 Muy Viajeras. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-2">
            {["Visa", "Mastercard", "Amex"].map((method) => (
              <span
                key={method}
                className="rounded-md border border-pink-mist/20 px-3 py-1 text-xs font-bold text-pink-mist"
              >
                {method}
              </span>
            ))}
            <span className="rounded-md bg-pink-mist px-3 py-1 text-xs font-bold text-ink">
              MercadoPago
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
