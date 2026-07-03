import { LinkButton } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const categories = [
  "Maletas",
  "Organizadores",
  "Neceseres",
  "Botellas",
  "Portapasaportes",
];

export default function StorefrontHome() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-cherry-soda">
            Accesorios de viaje en Chile
          </p>
          <h1 className="font-script text-6xl italic leading-tight text-ruby-petals sm:text-7xl">
            Muy Viajeras
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-ink/75">
            Setup inicial del e-commerce: storefront público, panel
            administrativo autogestionable, Supabase preparado y futura
            integración con MercadoPago.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/catalogo">Explorar catálogo</LinkButton>
            <LinkButton href="/admin" variant="secondary">
              Ir al admin
            </LinkButton>
          </div>
        </div>

        <Card className="p-6">
          <h2 className="font-display text-2xl text-ruby-petals">
            Categorías iniciales
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {categories.map((category) => (
              <div
                key={category}
                className="rounded-lg bg-pink-mist px-4 py-3 text-sm font-semibold text-ink"
              >
                {category}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
