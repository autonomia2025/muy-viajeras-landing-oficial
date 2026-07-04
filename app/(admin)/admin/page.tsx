import { CircleDollarSign, Package, ShoppingBag, Timer } from "lucide-react";
import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";

type OrderRow = {
  order_number: string;
  contact_email: string;
  status: string;
  payment_status: string;
  total: number | string;
  created_at: string;
};

function formatCLP(value: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-CL", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

async function getDashboardData() {
  const supabase = await createClient();
  const [
    activeProducts,
    totalOrders,
    pendingOrders,
    approvedOrders,
    latestOrders,
  ] = await Promise.all([
    supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .eq("status", "active"),
    supabase.from("orders").select("id", { count: "exact", head: true }),
    supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("orders")
      .select("total")
      .eq("payment_status", "approved")
      .limit(1000),
    supabase
      .from("orders")
      .select("order_number, contact_email, status, payment_status, total, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const income = (approvedOrders.data ?? []).reduce(
    (total, order) => total + Number(order.total),
    0,
  );

  return {
    activeProducts: activeProducts.count ?? 0,
    totalOrders: totalOrders.count ?? 0,
    pendingOrders: pendingOrders.count ?? 0,
    income,
    latestOrders: (latestOrders.data ?? []) as OrderRow[],
  };
}

export default async function AdminHome() {
  const data = await getDashboardData();
  const metrics = [
    {
      label: "Productos activos",
      value: data.activeProducts.toString(),
      icon: Package,
    },
    {
      label: "Total pedidos",
      value: data.totalOrders.toString(),
      icon: ShoppingBag,
    },
    {
      label: "Pedidos pendientes",
      value: data.pendingOrders.toString(),
      icon: Timer,
    },
    {
      label: "Ingresos totales",
      value: formatCLP(data.income),
      icon: CircleDollarSign,
    },
  ];

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-ruby-petals">
          Resumen general
        </p>
        <h2 className="mt-2 font-display text-3xl text-ink">
          Operación Muy Viajeras
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/60">
          Métricas reales conectadas a Supabase. La gestión editable se suma en
          la próxima fase.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="border-ink/8 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-ink/55">{label}</p>
                <p className="mt-3 font-display text-3xl text-ink">{value}</p>
              </div>
              <span className="grid size-10 place-items-center rounded-lg bg-pink-mist text-ruby-petals">
                <Icon aria-hidden="true" size={19} />
              </span>
            </div>
          </Card>
        ))}
      </section>

      <section className="rounded-lg border border-ink/10 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <div>
            <h2 className="font-display text-2xl text-ink">Últimos pedidos</h2>
            <p className="mt-1 text-sm text-ink/55">
              Los 5 pedidos más recientes aparecerán aquí.
            </p>
          </div>
        </div>

        {data.latestOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-[#f5f2ee] text-xs uppercase tracking-[0.14em] text-ink/45">
                <tr>
                  <th className="px-5 py-3 font-bold">Pedido</th>
                  <th className="px-5 py-3 font-bold">Cliente</th>
                  <th className="px-5 py-3 font-bold">Estado</th>
                  <th className="px-5 py-3 font-bold">Pago</th>
                  <th className="px-5 py-3 font-bold">Total</th>
                  <th className="px-5 py-3 font-bold">Fecha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/8">
                {data.latestOrders.map((order) => (
                  <tr key={order.order_number}>
                    <td className="px-5 py-4 font-bold text-ink">
                      {order.order_number}
                    </td>
                    <td className="px-5 py-4 text-ink/65">
                      {order.contact_email}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-pink-mist px-3 py-1 text-xs font-bold text-ruby-petals">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-ink/65">
                      {order.payment_status}
                    </td>
                    <td className="px-5 py-4 font-bold text-ink">
                      {formatCLP(Number(order.total))}
                    </td>
                    <td className="px-5 py-4 text-ink/65">
                      {formatDate(order.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-12 text-center">
            <p className="font-display text-2xl text-ink">Aún no hay pedidos</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink/55">
              Cuando el checkout esté conectado, los pedidos recientes se
              mostrarán en esta tabla.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
