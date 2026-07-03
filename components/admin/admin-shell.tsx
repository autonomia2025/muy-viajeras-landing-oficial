import type { ReactNode } from "react";

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <aside className="border-b border-bubblegum bg-pink-mist/55 px-6 py-4">
        <p className="font-display text-xl text-ruby-petals">
          Muy Viajeras Admin
        </p>
      </aside>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
