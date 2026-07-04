"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? "/admin";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    const supabase = createClient();
    const { data, error: signInError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (signInError || !data.user) {
      setError("Correo o contraseña incorrectos");
      setIsLoading(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .maybeSingle();

    if (profileError || profile?.role !== "admin") {
      await supabase.auth.signOut();
      setError("No tienes permisos para entrar al panel administrativo.");
      setIsLoading(false);
      return;
    }

    router.replace(redirectTo.startsWith("/admin") ? redirectTo : "/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label
          htmlFor="admin-email"
          className="text-sm font-semibold text-ink/75"
        >
          Correo
        </label>
        <Input
          id="admin-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
          className="mt-2 rounded-lg border-ink/15"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="text-sm font-semibold text-ink/75"
        >
          Contraseña
        </label>
        <Input
          id="admin-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
          className="mt-2 rounded-lg border-ink/15"
        />
      </div>

      {error ? (
        <p
          role="alert"
          className="rounded-lg bg-pink-mist px-4 py-3 text-sm font-semibold text-ruby-petals"
        >
          {error}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={isLoading}
        className="min-h-12 w-full rounded-lg bg-ruby-petals"
      >
        {isLoading ? "Entrando..." : "Entrar al panel"}
      </Button>
    </form>
  );
}
