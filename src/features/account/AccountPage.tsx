import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { fetchUserOrders } from "@/services/orders";
import { fetchWishlist } from "@/services/wishlist";
import { signOut } from "@/services/auth";
import { useNavigate } from "react-router-dom";
import { ArrowRightIcon } from "@/components/ui/Icons";

function formatFcfa(v: number) {
  return `${v.toLocaleString("fr-FR")} F`;
}

export function AccountPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data: orders } = useQuery({
    queryKey: ["user-orders", user?.id],
    queryFn: () => fetchUserOrders(user!.id),
    enabled: !!user
  });

  const { data: wishlist } = useQuery({
    queryKey: ["wishlist", user?.id],
    queryFn: () => fetchWishlist(user!.id),
    enabled: !!user
  });

  if (!user) return <p className="px-8 py-20 text-center text-muted">Connecte-toi pour accéder à ton compte.</p>;

  return (
    <section className="mx-auto max-w-4xl px-8 py-16">
      <h1 className="mb-10 font-display text-4xl">Mon compte</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AccountCard title="Mes commandes" description={`${orders?.length ?? 0} commande(s)`}>
          <div className="flex flex-col gap-2">
            {orders?.slice(0, 3).map((o) => (
              <Link
                key={o.id}
                to={`/suivi-commande/${o.id}`}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-charcoal"
              >
                <span>#{o.id.slice(0, 8).toUpperCase()}</span>
                <span className="font-mono">{formatFcfa(o.total)}</span>
              </Link>
            ))}
          </div>
        </AccountCard>

        <AccountCard title="Suivi de commande" description="Suis l'état de tes livraisons en cours" />

        <AccountCard title="Mes favoris" description={`${wishlist?.length ?? 0} produit(s) enregistré(s)`} />

        <AccountCard title="Mes informations" description={user.email ?? ""} />

        <AccountCard title="Mes adresses" description="Gère tes adresses de livraison" />

        <AccountCard title="Moyens de paiement" description="Gère tes moyens de paiement enregistrés" />
      </div>

      <button
        onClick={async () => {
          await signOut();
          navigate("/");
        }}
        className="btn-secondary mt-10"
      >
        Se déconnecter <ArrowRightIcon />
      </button>
    </section>
  );
}

function AccountCard({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl2 border border-line bg-card p-6">
      <h2 className="mb-1 font-bold">{title}</h2>
      <p className="mb-3 text-sm text-muted">{description}</p>
      {children}
    </div>
  );
}
