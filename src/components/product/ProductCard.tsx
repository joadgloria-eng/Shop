import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { PriceTag } from "@/components/ui/PriceTag";
import { HeartIcon, CartIcon } from "@/components/ui/Icons";
import type { ProductWithDetails } from "@/types";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";

interface ProductCardProps {
  product: ProductWithDetails;
  isWishlisted?: boolean;
  onToggleWishlist?: (productId: string) => void;
}

export function ProductCard({ product, isWishlisted = false, onToggleWishlist }: ProductCardProps) {
  const cover = [...product.images].sort((a, b) => a.ordre - b.ordre)[0]?.url;
  const firstVariant = product.variants[0];
  const { isAuthenticated } = useAuth();
  const { add } = useCart();

  const discount =
    product.ancien_prix && product.ancien_prix > product.prix
      ? Math.round(((product.ancien_prix - product.prix) / product.ancien_prix) * 100)
      : null;

  return (
    <div className="group overflow-hidden rounded-xl2 border border-line bg-card transition-transform hover:-translate-y-1">
      <Link to={`/produit/${product.slug}`} className="relative block aspect-square overflow-hidden bg-charcoal">
        {product.badge && (
          <div className="absolute left-3 top-3 z-10">
            <Badge label={product.badge === "best_seller" ? "Best-seller" : "Nouveau"} tone={product.badge === "best_seller" ? "orange" : "dark"} />
          </div>
        )}
        {discount && (
          <div className="absolute left-3 top-11 z-10">
            <Badge label={`-${discount}%`} tone="dark" />
          </div>
        )}
        {onToggleWishlist && (
          <button
            aria-label="Ajouter aux favoris"
            onClick={(e) => {
              e.preventDefault();
              onToggleWishlist(product.id);
            }}
            className="absolute right-2.5 top-2.5 z-10 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-black/65 backdrop-blur transition-colors hover:bg-orange"
          >
            <HeartIcon filled={isWishlisted} />
          </button>
        )}
        {cover && <img src={cover} alt={product.nom} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
      </Link>

      <div className="p-[18px]">
        <div className="mb-1.5 text-[11px] uppercase tracking-wide text-muted">{product.category?.nom}</div>
        <div className="mb-2.5 text-[15px] font-bold">{product.nom}</div>
        <div className="flex items-center justify-between">
          <PriceTag price={product.prix} oldPrice={product.ancien_prix} />
          <button
            aria-label="Ajouter au panier"
            disabled={!firstVariant || !isAuthenticated && !firstVariant}
            onClick={() => firstVariant && add.mutate(firstVariant.id)}
            className="flex h-[38px] w-[38px] items-center justify-center rounded-[11px] border border-line bg-charcoal transition-colors hover:border-orange hover:bg-orange"
          >
            <CartIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
