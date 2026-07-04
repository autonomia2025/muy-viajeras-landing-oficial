import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { createClient } from "@/lib/supabase/server";

async function getAdminIdentity() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  return {
    email: user.email ?? "admin@muyviajeras.cl",
    name: profile?.full_name ?? "Admin Muy Viajeras",
    role: profile?.role ?? "customer",
  };
}

export default async function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const admin = await getAdminIdentity();

  return <AdminShell admin={admin}>{children}</AdminShell>;
}
