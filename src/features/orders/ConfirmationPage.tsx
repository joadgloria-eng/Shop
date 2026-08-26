import { Link, useParams } from "react-router-dom";
import { useOrder } from "@/hooks/useOrderTracking";
import { CheckIcon, ArrowRightIcon } from "@/components/ui/Icons";

function formatFcfa(v: number) {
  return `${v.toLocaleString("fr-FR")} F`;
}

export function ConfirmationPage() {
  const { orderId } = useParams();
  const { data: order, isLoading } = useOrder(orderId);

  if (isLoading) return <p className="px-8 py-20 text-center text-muted">Chargement de la commande…</p>;
  if (!order) return <p className="px-8 py-20 text-center text-muted">Commande introuvable.</p>;

  return (
    <section className="mx-auto max-w-xl px-8 py-20 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-orange text-black">
        <CheckIcon />
      </div>
      <h1 className="mb-2 font-display text-4xl">Commande confirmée !</h1>
      <p className="mb-10 text-muted">Merci pour votre achat.</p>

      <div className="mb-10 rounded-xl2 border border-line bg-card p-6 text-left">
        <Row label="Numéro de commande" value={order.id.slice(0, 8).toUpperCase()} />
        <Row label="Articles" value={`${order.items?.length ?? 0} produit(s)`} />
        <Row label="Montant payé" value={formatFcfa(order.total)} />
        <Row label="Adresse de livraison" value={`${order.address?.adresse}, ${order.address?.ville}`} />
        <Row label="Date estimée de livraison" value={estimateDelivery(order.mode_livraison)} last />
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <Link to={`/suivi-commande/${order.id}`} className="btn-primary">
          Suivre ma commande <ArrowRightIcon />
        </Link>
        <Link to="/boutique" className="btn-secondary">
          Continuer mes achats
        </Link>
      </div>
    </section>
  );
}

function estimateDelivery(mode: string) {
  const days = mode === "express" ? 2 : mode === "relay_point" ? 4 : 5;
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
}

function Row({ label, value, last = false }: { label: string; value: string; last?: boolean }) {
  return (
    <div className={`flex justify-between py-3 text-sm ${last ? "" : "border-b border-line"}`}>
      <span className="text-muted">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
