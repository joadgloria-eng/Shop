import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCheckoutStore } from "@/store/checkoutStore";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { computeDeliveryPrice, createOrder } from "@/services/orders";

function formatFcfa(v: number) {
  return `${v.toLocaleString("fr-FR")} F`;
}

const METHODS = [
  { value: "carte_bancaire", label: "Carte bancaire" },
  { value: "mobile_money", label: "Mobile Money" },
  { value: "autre", label: "Autres moyens de paiement" }
] as const;

export function PaymentPage() {
  const navigate = useNavigate();
  const { shipping } = useCheckoutStore();
  const { lines, subtotal } = useCart();
  const { user } = useAuth();
  const [method, setMethod] = useState<(typeof METHODS)[number]["value"]>("carte_bancaire");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const livraisonPrix = shipping ? computeDeliveryPrice(shipping.deliveryMethod) : 0;
  const total = subtotal + livraisonPrix;

  async function handlePay() {
    if (!shipping || !user) {
      setError("Merci de renseigner tes informations de livraison et de te connecter avant de payer.");
      return;
    }
    setIsSubmitting(true);
    setError(null);
    try {
      const order = await createOrder({
        userId: user.id,
        lines,
        shipping,
        livraisonPrix,
        reduction: 0
      });
      navigate(`/commande-confirmee/${order.id}`);
    } catch (e) {
      setError("Le paiement n'a pas pu être confirmé. Merci de réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mx-auto max-w-2xl px-8 py-16">
      <h1 className="mb-10 font-display text-4xl">Paiement</h1>

      <div className="mb-8 rounded-xl2 border border-line bg-card p-6">
        <h2 className="mb-4 text-sm font-extrabold uppercase tracking-widest text-muted">Résumé de la commande</h2>
        <div className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between text-muted">
            <span>Sous-total</span>
            <span className="font-mono text-ink">{formatFcfa(subtotal)}</span>
          </div>
          <div className="flex justify-between text-muted">
            <span>Livraison</span>
            <span className="font-mono text-ink">{formatFcfa(livraisonPrix)}</span>
          </div>
        </div>
        <div className="my-4 h-px bg-line" />
        <div className="flex justify-between font-mono text-lg font-extrabold">
          <span>Montant total à payer</span>
          <span>{formatFcfa(total)}</span>
        </div>
      </div>

      <h2 className="mb-4 text-sm font-extrabold uppercase tracking-widest text-muted">Méthode de paiement</h2>
      <div className="mb-8 flex flex-col gap-3">
        {METHODS.map((m) => (
          <label
            key={m.value}
            className={`flex cursor-pointer items-center gap-3 rounded-xl2 border p-4 ${
              method === m.value ? "border-orange bg-charcoal" : "border-line"
            }`}
          >
            <input
              type="radio"
              checked={method === m.value}
              onChange={() => setMethod(m.value)}
              className="accent-orange"
            />
            <span className="font-semibold">{m.label}</span>
          </label>
        ))}
      </div>

      {error && <p className="mb-4 text-sm text-orange">{error}</p>}

      <button onClick={handlePay} disabled={isSubmitting} className="btn-primary w-full justify-center disabled:opacity-50">
        {isSubmitting ? "Traitement…" : "Confirmer et payer"}
      </button>
      <p className="mt-4 text-center text-xs text-muted">Paiement sécurisé</p>
    </section>
  );
}
