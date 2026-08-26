import { Link } from "react-router-dom";
import { useCartStore } from "@/store/cartStore";
import { useCart } from "@/hooks/useCart";

function formatFcfa(v: number) {
  return `${v.toLocaleString("fr-FR")} F`;
}

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isDrawerOpen);
  const close = useCartStore((s) => s.closeDrawer);
  const { lines, subtotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end bg-black/60" onClick={close}>
      <div className="flex h-full w-full max-w-sm flex-col bg-charcoal p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl">Panier</h2>
          <button onClick={close} className="text-muted hover:text-ink">Fermer</button>
        </div>

        {lines.length === 0 ? (
          <p className="text-muted">Ton panier est vide.</p>
        ) : (
          <div className="flex-1 space-y-4 overflow-y-auto">
            {lines.map((line) => (
              <div key={line.id} className="flex justify-between text-sm">
                <span>{line.variant.product.nom} × {line.quantite}</span>
                <span className="font-mono">{formatFcfa(line.variant.product.prix * line.quantite)}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 border-t border-line pt-4">
          <div className="mb-4 flex justify-between font-mono font-bold">
            <span>Sous-total</span>
            <span>{formatFcfa(subtotal)}</span>
          </div>
          <Link to="/panier" onClick={close} className="btn-primary w-full justify-center">
            Voir le panier
          </Link>
        </div>
      </div>
    </div>
  );
}
