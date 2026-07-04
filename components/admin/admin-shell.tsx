"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useState } from "react";
import {
  BarChart3,
  Boxes,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShoppingBag,
  Tag,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { createClient } from "@/lib/supabase/client";

type AdminIdentity = {
  email: string;
  name: string;
  role: string;
} | null;

const navItems = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/admin/productos",
    label: "Productos",
    icon: Boxes,
  },
  {
    href: "/admin/categorias",
    label: "Categorías",
    icon: FolderTree,
  },
  {
    href: "/admin/pedidos",
    label: "Pedidos",
    icon: ShoppingBag,
  },
  {
    href: "/admin/clientes",
    label: "Clientes",
    icon: Users,
  },
  {
    href: "/admin/cupones",
    label: "Cupones",
    icon: Tag,
  },
  {
    href: "/admin/configuracion",
    label: "Configuración",
    icon: Settings,
  },
];

function getSectionTitle(pathname: string) {
  const match = navItems.find((item) =>
    item.href === "/admin"
      ? pathname === "/admin"
      : pathname.startsWith(item.href),
  );

  return match?.label ?? "Panel";
}

function AdminSidebar({
  admin,
  pathname,
  onNavigate,
}: {
  admin: AdminIdentity;
  pathname: string;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex h-full flex-col bg-ink text-cream">
      <div className="border-b border-white/10 px-5 py-5">
        <Link href="/admin" onClick={onNavigate} className="block">
          <p className="font-display text-2xl leading-none text-cream">
            Muy Viajeras
          </p>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-pink-mist/70">
            Panel Admin
          </p>
        </Link>
      </div>

      <nav aria-label="Navegación admin" className="flex-1 space-y-1 px-3 py-5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/admin" ? pathname === href : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-cream/72 transition hover:bg-white/8 hover:text-white",
                active && "bg-ruby-petals text-white shadow-sm",
              )}
            >
              <Icon aria-hidden="true" size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-lg bg-white/6 p-3">
          <p className="truncate text-sm font-bold text-white">
            {admin?.name ?? "Admin"}
          </p>
          <p className="mt-1 truncate text-xs text-cream/55">
            {admin?.email ?? "Sin sesión activa"}
          </p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={isSigningOut}
          className="mt-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-white/12 text-sm font-semibold text-cream/80 transition hover:bg-white/8 hover:text-white disabled:opacity-60"
        >
          <LogOut aria-hidden="true" size={16} />
          {isSigningOut ? "Cerrando..." : "Cerrar sesión"}
        </button>
      </div>
    </div>
  );
}

export function AdminShell({
  admin,
  children,
}: {
  admin: AdminIdentity;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const title = getSectionTitle(pathname);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#f5f2ee] text-ink">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 lg:block">
        <AdminSidebar admin={admin} pathname={pathname} />
      </aside>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-ink/45 lg:hidden"
          role="presentation"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="h-full w-80 max-w-[84vw]"
            role="dialog"
            aria-modal="true"
            aria-label="Menú admin"
            onClick={(event) => event.stopPropagation()}
          >
            <AdminSidebar
              admin={admin}
              pathname={pathname}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </div>
      ) : null}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-ink/10 bg-white/92 backdrop-blur">
          <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
                onClick={() => setMobileOpen((current) => !current)}
                className="grid size-10 place-items-center rounded-lg border border-ink/10 bg-white text-ink lg:hidden"
              >
                {mobileOpen ? (
                  <X aria-hidden="true" size={20} />
                ) : (
                  <Menu aria-hidden="true" size={20} />
                )}
              </button>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink/45">
                  Panel admin
                </p>
                <h1 className="font-display text-2xl leading-tight text-ink">
                  {title}
                </h1>
              </div>
            </div>

            <div className="hidden items-center gap-2 rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm font-semibold text-ink/65 sm:flex">
              <BarChart3 aria-hidden="true" size={16} />
              Acciones próximamente
            </div>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
