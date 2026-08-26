import { Link } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import { TrashIcon, ArrowRightIcon } from "@/components/ui/Icons";

function formatFcfa(v: number) {
  return `${v.toLocaleString("fr-FR")} F`;
}

export function CartPage() {
  const { lines, subtotal, isLoading, updateQuantity, remove } = useCart();
  const livraison = lines.length > 0 ? 1500 : 0;
  const reduction = 0;
  const total = subtotal + livraison - reduction;

  if (isLoading) return <p className="px-8 py-20 text-center text-muted">Chargement du panier…</p>;

  return (
    <section className="mx-auto max-w-5xl px-8 py-16">
      <h1 className="mb-10 font-display text-4xl">Mon panier</h1>

      {lines.length === 0 ? (
        <div className="rounded-xl2 border border-line bg-card p-14 text-center">
          <p className="mb-6 text-muted">Ton panier est vide pour le moment.</p>
          <Link to="/boutique" className="btn-primary inline-flex">
            Découvrir la collection <ArrowRightIcon />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
          <div className="flex flex-col gap-4">
            {lines.map((line) => {
              const cover = [...line.variant.product.image].sort((a, b) => a.ordre - b.ordre)[0]?.url;
              return (
                <div key={line.id} className="flex gap-4 rounded-xl2 border border-line bg-card p-4">
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-charcoal">
                    {cover && <img src={cover} alt={line.variant.product.nom} className="h-full w-full object-cover" />}
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold">{line.variant.product.nom}</p>
                        <p className="text-xs text-muted">
                          Taille {line.variant.pointure} · {line.variant.couleur}
                        </p>
                      </div>
                      <button
                        aria-label="Supprimer"
                        onClick={() => remove.mutate(line.id)}
                        className="text-muted transition-colors hover:text-orange"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity.mutate({ cartItemId: line.id, quantite: Math.max(1, line.quantite - 1) })}
                          className="h-8 w-8 rounded-lg border border-line text-sm font-bold"
                        >
                          −
                        </button>
                        <span className="w-6 text-center font-mono text-sm">{line.quantite}</span>
                        <button
                          onClick={() => updateQuantity.mutate({ cartItemId: line.id, quantite: line.quantite + 1 })}
                          className="h-8 w-8 rounded-lg border border-line text-sm font-bold"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-mono font-bold">{formatFcfa(line.variant.product.prix * line.quantite)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="h-fit rounded-xl2 border border-line bg-card p-6">
            <h2 className="mb-5 text-lg font-bold">Résumé de la commande</h2>
            <div className="flex flex-col gap-3 text-sm">
              <Row label="Sous-total" value={formatFcfa(subtotal)} />
              <Row label="Livraison" value={formatFcfa(livraison)} />
              <Row label="Réduction" value={reduction ? `-${formatFcfa(reduction)}` : formatFcfa(0)} />
            </div>
            <div className="my-5 h-px bg-line" />
            <div className="mb-6 flex justify-between font-mono text-lg font-extrabold">
              <span>Total</span>
              <span>{formatFcfa(total)}</span>
            </div>
            <Link to="/livraison" className="btn-primary w-full justify-center">
              Passer la commande <ArrowRightIcon />
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-muted">
      <span>{label}</span>
      <span className="font-mono text-ink">{value}</span>
    </div>
  );
}
