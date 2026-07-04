import { CreditCard, RefreshCw, Truck } from "lucide-react";

const badges = [
  {
    icon: Truck,
    label: "Envío a todo Chile",
  },
  {
    icon: CreditCard,
    label: "Compra segura",
  },
  {
    icon: RefreshCw,
    label: "Cambios y devoluciones",
  },
];

export function TrustBadges() {
  return (
    <div className="mt-7 grid gap-3 border-t border-pink-mist pt-5 sm:grid-cols-3">
      {badges.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-3 text-sm text-ink/70">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-pink-mist text-ruby-petals">
            <Icon aria-hidden="true" size={17} />
          </span>
          <span className="font-semibold leading-tight">{label}</span>
        </div>
      ))}
    </div>
  );
}
