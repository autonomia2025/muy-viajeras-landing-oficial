import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";

const signposts = [
  { label: "Aventuras", href: "/catalogo?tag=aventuras", className: "bg-bubblegum text-ink rotate-[-7deg]" },
  { label: "Recuerdos", href: "/catalogo?tag=recuerdos", className: "bg-cherry-soda text-white rotate-[5deg]" },
  { label: "Destino", href: "/catalogo?tag=destino", className: "bg-lavanda text-ink rotate-[-4deg]" },
  { label: "Libertad", href: "/catalogo?tag=libertad", className: "bg-ruby-petals text-white rotate-[7deg]" },
];

function PostalStamp() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      className="absolute left-5 top-8 z-10 hidden size-32 rotate-[-12deg] text-ruby-petals opacity-80 sm:block lg:left-10 lg:top-12 lg:size-36"
      fill="none"
    >
      <circle cx="90" cy="90" r="70" fill="#FAF6F2" fillOpacity="0.65" />
      <circle
        cx="90"
        cy="90"
        r="66"
        stroke="currentColor"
        strokeWidth="5"
        strokeDasharray="8 9"
      />
      <circle
        cx="90"
        cy="90"
        r="47"
        stroke="#D38C9D"
        strokeWidth="2"
        strokeDasharray="4 7"
      />
      <path
        d="M45 77h65l24-17-15 29 15 29-24-17H45l19-24-19-24Z"
        fill="#F7DAE7"
        stroke="#A55166"
        strokeWidth="3"
      />
      <path
        d="M65 93c19-5 35-12 55-27 3-2 6 1 3 4-13 17-28 29-47 40l-8 16-5-3 3-15-16-7 3-5 14 1 11-8-13 4Z"
        fill="#D38C9D"
      />
      <text
        x="90"
        y="42"
        textAnchor="middle"
        className="fill-ruby-petals text-[16px] font-bold tracking-[0.18em]"
      >
        VIAJAR
      </text>
      <text
        x="90"
        y="151"
        textAnchor="middle"
        className="fill-ruby-petals text-[16px] font-bold tracking-[0.18em]"
      >
        ES VIVIR
      </text>
    </svg>
  );
}

function ChileMap() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 520"
      className="absolute left-[8%] top-[18%] z-0 hidden h-[54vh] w-24 rotate-[10deg] text-cherry-soda opacity-[0.18] md:block lg:left-[28%]"
      fill="currentColor"
    >
      <path d="M68 7c16 22 10 49 2 72-6 17-4 31 4 48 8 19 7 39-2 59-7 17-7 29 2 46 9 16 7 37-5 58-10 18-12 38-7 60 5 26 0 47-16 67-12 16-14 36-5 59 6 17-3 34-20 38 5-25 0-45-9-63-9-19-8-39 6-58 15-20 18-41 10-64-8-22-6-42 7-59 11-15 12-34 2-55-9-19-7-39 5-58 12-18 13-37 4-57-8-19-7-39 6-61C63 57 65 31 58 0l10 7Z" />
    </svg>
  );
}

function FlightRoutes() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 360"
      className="absolute inset-x-0 top-12 z-10 hidden h-[42vh] w-full text-ruby-petals opacity-65 md:block"
      fill="none"
    >
      <path
        d="M88 250C226 80 420 314 576 145c72-77 151-95 242-72"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="10 12"
      />
      <path
        d="M235 85c125-56 255-31 389 75"
        stroke="#B8A9E8"
        strokeWidth="3"
        strokeDasharray="8 12"
      />
      <g fill="#A55166">
        <path d="M211 137l34-16-10 21 18 17-38-6-18 20 2-25-22-15 27-2 7-24Z" />
        <path d="M548 163l28-18-6 20 18 13-34-1-13 19-1-22-19-11 22-4 4-21Z" />
        <path d="M739 64l31-12-10 18 15 17-32-6-17 16 3-22-18-14 23-1 8-20Z" />
      </g>
    </svg>
  );
}

function PalmTree() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 430"
      className="absolute bottom-12 right-0 z-10 hidden h-[62vh] text-ink opacity-35 lg:block"
      fill="none"
    >
      <path
        d="M128 142c-15 84-20 171-7 268"
        stroke="currentColor"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path d="M134 152c-54-62-95-79-123-52 49 6 85 25 123 52Z" fill="currentColor" />
      <path d="M135 150c-24-82-7-126 51-132-30 35-39 78-51 132Z" fill="currentColor" />
      <path d="M138 151c30-74 70-103 120-87-50 22-83 47-120 87Z" fill="currentColor" />
      <path d="M135 152c-70-23-113-10-130 40 44-22 86-32 130-40Z" fill="currentColor" />
      <path d="M138 153c72-28 120-15 144 39-53-25-98-37-144-39Z" fill="currentColor" />
    </svg>
  );
}

function Signposts() {
  return (
    <div className="z-20 mt-8 flex w-full snap-x gap-3 overflow-x-auto pb-3 lg:absolute lg:right-8 lg:top-[32%] lg:mt-0 lg:w-[310px] lg:flex-col lg:overflow-visible lg:pb-0">
      {signposts.map((sign) => (
        <Link
          key={sign.href}
          href={sign.href}
          className={`group relative flex min-w-[170px] snap-start items-center justify-between px-6 py-3 text-sm font-bold shadow-[0_14px_24px_rgba(46,37,48,0.18)] transition hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals lg:min-w-0 ${sign.className}`}
          style={{
            clipPath:
              "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 12px 50%)",
          }}
        >
          <span>{sign.label}</span>
          <Heart
            aria-hidden="true"
            size={16}
            className="ml-4 fill-current transition-transform group-hover:scale-110"
          />
        </Link>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate min-h-[calc(100svh-6rem)] overflow-hidden bg-cream lg:min-h-[calc(100svh-7rem)]">
      {/* TODO: reemplazar con fotografía final de marca */}
      <Image
        src="/images/home-hero-placeholder.png"
        alt="Pueblo costero chileno al atardecer con casas coloridas, mar, montañas nevadas y cielo rosa lila"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(250,246,242,0.92)_0%,rgba(247,218,231,0.78)_34%,rgba(250,246,242,0.30)_64%,rgba(184,169,232,0.22)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 z-0 h-44 bg-gradient-to-t from-cream via-cream/65 to-transparent" />

      <PostalStamp />
      <ChileMap />
      <FlightRoutes />
      <PalmTree />

      <div className="relative z-20 mx-auto flex min-h-[calc(100svh-6rem)] max-w-7xl flex-col justify-center px-4 pb-16 pt-12 sm:px-6 lg:min-h-[calc(100svh-7rem)] lg:px-8">
        <div className="max-w-[680px] text-center lg:text-left">
          <div className="relative inline-block">
            <h1 className="font-script text-6xl italic leading-[0.95] text-cherry-soda drop-shadow-[0_2px_0_rgba(250,246,242,0.85)] sm:text-7xl lg:text-8xl">
              Muy Viajeras?
            </h1>
            <p className="font-display text-7xl font-black leading-[0.85] text-lavanda drop-shadow-[0_3px_0_rgba(250,246,242,0.85)] sm:text-8xl lg:text-9xl">
              Chile
            </p>
          </div>

          <p className="mx-auto mt-6 max-w-xl text-balance text-lg font-medium leading-8 text-ink sm:text-xl lg:mx-0">
            Accesorios de viaje que te acompañan a cualquier aventura ♥
          </p>

          <div className="mt-8 flex justify-center lg:justify-start">
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-3 rounded-full bg-cherry-soda px-7 py-4 text-sm font-bold text-white shadow-[0_16px_30px_rgba(165,81,102,0.28)] transition hover:-translate-y-0.5 hover:bg-ruby-petals focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              Browse all latest products
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>

        <Signposts />

        {/* TODO: agregar franja inferior con fotografía real de productos de marca cuando esté disponible en Supabase Storage. */}
      </div>
    </section>
  );
}
