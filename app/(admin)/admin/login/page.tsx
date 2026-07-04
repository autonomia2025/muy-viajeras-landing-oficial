import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const metadata: Metadata = {
  title: "Login admin | Muy Viajeras",
  description: "Acceso privado al panel administrativo de Muy Viajeras.",
};

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-ink px-4 py-12 text-ink">
      <section className="w-full max-w-md rounded-lg bg-cream p-7 shadow-2xl sm:p-8">
        <div className="text-center">
          <div className="mx-auto grid size-16 place-items-center rounded-full border border-ruby-petals/25 bg-white">
            <span className="font-script text-3xl text-ruby-petals">MV</span>
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-ruby-petals">
            Muy Viajeras
          </p>
          <h1 className="mt-2 font-display text-3xl text-ink">
            Panel administrativo
          </h1>
          <p className="mt-3 text-sm leading-6 text-ink/60">
            Ingresa con una cuenta autorizada para gestionar la operación.
          </p>
        </div>

        <Suspense fallback={<div className="mt-8 h-48 animate-pulse rounded-lg bg-pink-mist" />}>
          <AdminLoginForm />
        </Suspense>
      </section>
    </main>
  );
}
