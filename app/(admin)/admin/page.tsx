import { Card } from "@/components/ui/card";

export default function AdminHome() {
  return (
    <div className="grid gap-6">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-cherry-soda">
          Panel administrativo
        </p>
        <h1 className="mt-2 font-display text-3xl text-ruby-petals">
          Operación Muy Viajeras
        </h1>
        <p className="mt-3 max-w-2xl text-ink/75">
          Este panel vivirá protegido por Supabase Auth con rol admin. En la
          siguiente fase se conectarán productos, variantes, categorías, pedidos
          y pagos MercadoPago.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {["Productos", "Pedidos", "Clientes"].map((label) => (
          <Card key={label} className="p-5">
            <p className="text-sm font-semibold text-ink/60">{label}</p>
            <p className="mt-3 font-display text-3xl text-ruby-petals">0</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
