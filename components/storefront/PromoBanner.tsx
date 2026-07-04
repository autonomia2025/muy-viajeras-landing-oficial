import Link from "next/link";
import { ArrowRight, Heart, Luggage, Sparkles } from "lucide-react";

type PromoBannerProps = {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  imageUrl?: string | null;
};

export function PromoBanner({
  title = "Viaja liviana, viaja con estilo",
  subtitle = "Organiza tu maleta con accesorios bonitos, prácticos y listos para escapadas de último minuto.",
  ctaText = "Ver promociones",
  ctaLink = "/catalogo?promociones=true",
  imageUrl = null,
}: PromoBannerProps) {
  return (
    <section className="bg-cream px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-lg bg-gradient-to-br from-pink-mist via-bubblegum to-lavanda shadow-[0_24px_70px_rgba(165,81,102,0.20)]">
        <div className="grid min-h-[360px] gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:px-14 lg:py-14">
          <div className="flex max-w-xl flex-col justify-center">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-ruby-petals">
              Promoción destacada
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl">
              {title}
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink/75">{subtitle}</p>
            <div className="mt-8">
              <Link
                href={ctaLink}
                className="inline-flex items-center gap-3 rounded-full bg-ruby-petals px-6 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals focus-visible:ring-offset-2 focus-visible:ring-offset-pink-mist"
              >
                {ctaText}
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[260px]">
            {imageUrl ? (
              <div
                className="absolute inset-0 rounded-lg bg-cover bg-center shadow-xl"
                style={{ backgroundImage: `url(${imageUrl})` }}
              />
            ) : (
              // TODO: reemplazar con composición/foto real de producto cuando esté disponible desde admin.
              <div className="absolute inset-0 rounded-lg border border-white/45 bg-white/35 backdrop-blur-[2px]">
                <div className="absolute left-[16%] top-[18%] grid size-32 rotate-[-8deg] place-items-center rounded-[1.6rem] bg-cherry-soda/80 text-white shadow-xl">
                  <Luggage aria-hidden="true" size={64} strokeWidth={1.5} />
                </div>
                <div className="absolute right-[14%] top-[12%] grid size-28 rotate-[9deg] place-items-center rounded-full bg-cream/90 text-ruby-petals shadow-lg">
                  <Heart aria-hidden="true" size={48} fill="currentColor" />
                </div>
                <div className="absolute bottom-[14%] left-[34%] grid size-36 rotate-[5deg] place-items-center rounded-[2rem] bg-lavanda/85 text-ink shadow-2xl">
                  <Sparkles aria-hidden="true" size={62} strokeWidth={1.5} />
                </div>
                <div className="absolute bottom-[18%] right-[10%] h-16 w-36 rotate-[-7deg] rounded-full bg-pink-mist/90 shadow-lg" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
