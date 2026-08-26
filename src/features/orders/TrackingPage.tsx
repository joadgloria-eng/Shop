import { useParams } from "react-router-dom";
import { useOrder, useOrderStatusHistory } from "@/hooks/useOrderTracking";
import { CheckIcon } from "@/components/ui/Icons";
import type { Statut } from "@/types/database.types";

const STEPS: { key: Statut; label: string }[] = [
  { key: "confirmee", label: "Commande confirmée" },
  { key: "paiement_recu", label: "Paiement reçu" },
  { key: "preparee", label: "Commande préparée" },
  { key: "en_livraison", label: "En cours de livraison" },
  { key: "livree", label: "Livrée" }
];

export function TrackingPage() {
  const { orderId } = useParams();
  const { data: order, isLoading } = useOrder(orderId);
  const { data: history } = useOrderStatusHistory(orderId);

  if (isLoading) return <p className="px-8 py-20 text-center text-muted">Chargement du suivi…</p>;
  if (!order) return <p className="px-8 py-20 text-center text-muted">Commande introuvable.</p>;

  const reachedStatuses = new Set(history?.map((h) => h.statut) ?? [order.statut]);
  const currentIndex = STEPS.findIndex((s) => s.key === order.statut);

  return (
    <section className="mx-auto max-w-2xl px-8 py-16">
      <h1 className="mb-10 font-display text-4xl">Suivi de commande</h1>

      <div className="mb-12 flex flex-col">
        {STEPS.map((step, i) => {
          const done = reachedStatuses.has(step.key) || i < currentIndex;
          const current = i === currentIndex;
          return (
            <div key={step.key} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                    done || current ? "border-orange bg-orange text-black" : "border-line text-muted"
                  }`}
                >
                  {done ? <CheckIcon /> : <span className="h-2 w-2 rounded-full bg-current" />}
                </div>
                {i < STEPS.length - 1 && <div className={`h-10 w-0.5 ${done ? "bg-orange" : "bg-line"}`} />}
              </div>
              <div className="pb-8">
                <p className={`font-bold ${current ? "text-orange" : ""}`}>{step.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl2 border border-line bg-card p-6">
        <Row label="Numéro de commande" value={order.id.slice(0, 8).toUpperCase()} />
        <Row label="Date de commande" value={new Date(order.cree_le).toLocaleDateString("fr-FR")} />
        <Row label="Adresse de livraison" value={`${order.address?.adresse}, ${order.address?.ville}`} />
        <Row label="Mode de livraison" value={order.mode_livraison} last />
      </div>
    </section>
  );
}

function Row({ label, value, last = false }: { label: string; value: string; last?: boolean }) {
  return (
    <div className={`flex justify-between py-3 text-sm ${last ? "" : "border-b border-line"}`}>
      <span className="text-muted">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
