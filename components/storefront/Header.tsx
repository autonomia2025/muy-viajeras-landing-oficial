import Link from "next/link";
import {
  ChevronDown,
  Heart,
  Luggage,
  Plane,
  Search,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { MobileMenu, type StorefrontNavItem } from "./MobileMenu";

type Category = {
  name: string;
  slug: string;
};

async function getActiveCategories(): Promise<Category[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("categories")
      .select("name, slug")
      .eq("is_active", true)
      .order("display_order", { ascending: true })
      .order("name", { ascending: true });

    if (error) {
      return [];
    }

    return data ?? [];
  } catch {
    return [];
  }
}

async function getAccountHref() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return "/cuenta";
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    return profile?.role === "admin" ? "/admin" : "/cuenta";
  } catch {
    return "/cuenta";
  }
}

function buildNavigation(categories: Category[]) {
  const fallbackCategories: Category[] = [
    { name: "Organizadores", slug: "organizadores" },
    { name: "Neceseres y Accesorios", slug: "neceseres-y-accesorios" },
  ];
  const sourceCategories = categories.length > 0 ? categories : fallbackCategories;
  const organizers = sourceCategories.find((category) =>
    category.slug.includes("organizadores"),
  );
  const accessories = sourceCategories.find((category) =>
    category.slug.includes("accesorios"),
  );

  const featuredCategoryItems = [
    organizers
      ? {
          label: "Organizadores",
          href: `/catalogo?categoria=${organizers.slug}`,
        }
      : null,
    accessories
      ? {
          label: "Accesorios",
          href: `/catalogo?categoria=${accessories.slug}`,
        }
      : null,
  ].filter(Boolean) as StorefrontNavItem[];

  const usedSlugs = new Set(
    [organizers?.slug, accessories?.slug].filter(Boolean) as string[],
  );
  const moreItems = sourceCategories
    .filter((category) => !usedSlugs.has(category.slug))
    .map((category) => ({
      label: category.name,
      href: `/catalogo?categoria=${category.slug}`,
    }));

  const navItems: StorefrontNavItem[] = [
    { label: "Inicio", href: "/", active: true },
    { label: "Catálogo", href: "/catalogo" },
    { label: "Promociones", href: "/promociones" },
    ...featuredCategoryItems,
  ];

  return { navItems, moreItems };
}

function LogoMark() {
  return (
    <div className="grid place-items-center">
      <div className="grid size-12 place-items-center rounded-full bg-white shadow-[0_10px_25px_rgba(165,81,102,0.18)] ring-1 ring-bubblegum/45 sm:size-[70px]">
        {/* TODO: reemplazar con ilustración final del logo */}
        <svg
          aria-hidden="true"
          viewBox="0 0 80 80"
          className="size-10 sm:size-14"
          fill="none"
        >
          <circle cx="40" cy="40" r="31" fill="#F7DAE7" />
          <path
            d="M18 35c14-4 27-8 44-18 2-1 4 1 2 3-9 12-20 22-34 31l-6 12-4-2 2-12-11-6 2-4 11 1 8-6-14 1Z"
            fill="#D38C9D"
          />
          <path
            d="M48 40c0-5 7-6 9-2 2-4 9-3 9 2 0 7-9 12-9 12s-9-5-9-12Z"
            fill="#A55166"
          />
          <rect
            x="22"
            y="51"
            width="19"
            height="15"
            rx="4"
            fill="#B8A9E8"
            stroke="#A55166"
            strokeWidth="2"
          />
          <path
            d="M28 51v-4c0-3 7-3 7 0v4"
            stroke="#A55166"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span className="mt-1 block font-script text-xl italic leading-none text-cherry-soda sm:text-[1.7rem]">
        Muy Viajeras
      </span>
      <span className="block text-[0.5rem] font-bold uppercase tracking-[0.35em] text-ruby-petals sm:text-[0.62rem]">
        Chile
      </span>
    </div>
  );
}

export async function Header() {
  const [categories, accountHref] = await Promise.all([
    getActiveCategories(),
    getAccountHref(),
  ]);
  const { navItems, moreItems } = buildNavigation(categories);

  return (
    <header className="sticky top-0 z-50 border-b border-white/55 bg-pink-mist/80 shadow-[0_8px_24px_rgba(46,37,48,0.08)] backdrop-blur-xl">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:h-24 sm:px-6 lg:h-28 lg:px-8">
        <Link
          href="/"
          className="shrink-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
          aria-label="Muy Viajeras Chile"
        >
          <LogoMark />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center justify-center gap-7 text-[0.93rem] font-semibold text-ink/80 lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative py-2 transition-colors hover:text-ruby-petals focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
            >
              {item.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 rounded-full bg-cherry-soda transition-all ${
                  item.active ? "w-7" : "w-0 group-hover:w-7"
                }`}
              />
            </Link>
          ))}

          <div className="group relative py-2">
            <button
              type="button"
              className="inline-flex items-center gap-1 font-semibold transition-colors hover:text-ruby-petals focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
            >
              Más <ChevronDown aria-hidden="true" size={16} />
            </button>
            <div className="invisible absolute left-1/2 top-full min-w-56 -translate-x-1/2 rounded-2xl border border-bubblegum/50 bg-white/95 p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
              {moreItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl px-4 py-3 text-sm text-ink transition hover:bg-pink-mist hover:text-ruby-petals focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="hidden items-center gap-3 text-ruby-petals lg:flex">
          <Link
            href="/buscar"
            aria-label="Buscar productos"
            className="grid size-11 place-items-center rounded-full bg-white/70 shadow-sm ring-1 ring-bubblegum/40 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
          >
            <Search aria-hidden="true" size={20} />
          </Link>
          <Link
            href={accountHref}
            aria-label="Cuenta"
            className="grid size-11 place-items-center rounded-full bg-white/70 shadow-sm ring-1 ring-bubblegum/40 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
          >
            <UserRound aria-hidden="true" size={20} />
          </Link>
          <Link
            href="/carrito"
            aria-label="Carrito"
            className="relative grid size-11 place-items-center rounded-full bg-white/70 shadow-sm ring-1 ring-bubblegum/40 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
          >
            <ShoppingBag aria-hidden="true" size={20} />
            <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-cherry-soda text-[10px] font-bold text-white">
              0
            </span>
          </Link>
        </div>

        <MobileMenu
          navItems={navItems}
          moreItems={moreItems}
          accountHref={accountHref}
        />
      </div>

      <div className="pointer-events-none absolute left-4 top-4 hidden text-bubblegum/60 xl:block">
        <Plane aria-hidden="true" size={18} />
      </div>
      <div className="pointer-events-none absolute right-4 top-4 hidden gap-1 text-bubblegum/70 xl:flex">
        <Heart aria-hidden="true" size={15} />
        <Luggage aria-hidden="true" size={16} />
      </div>
    </header>
  );
}
