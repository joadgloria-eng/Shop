import { useState } from "react";
import { useParams } from "react-router-dom";
import { useProduct, useRelatedProducts } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { PriceTag } from "@/components/ui/PriceTag";
import { Badge } from "@/components/ui/Badge";
import { SizePicker } from "@/components/product/SizePicker";
import { ColorPicker } from "@/components/product/ColorPicker";
import { ProductCard } from "@/components/product/ProductCard";

export function ProductPage() {
  const { slug } = useParams();
  const { data: product, isLoading } = useProduct(slug);
  const { data: related } = useRelatedProducts(product?.categorie_id, product?.id);
  const { add } = useCart();

  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState<string | null>(null);
  const [size, setSize] = useState<number | null>(null);

  if (isLoading) return <p className="px-8 py-20 text-center text-muted">Chargement du produit…</p>;
  if (!product) return <p className="px-8 py-20 text-center text-muted">Ce produit est introuvable.</p>;

  const images = [...product.images].sort((a, b) => a.ordre - b.ordre);
  const colors = [...new Set(product.variants.map((v) => v.couleur))];
  const sizes = [...new Set(product.variants.map((v) => v.pointure))].sort((a, b) => a - b);
  const matchingVariant = product.variants.find((v) => v.couleur === color && v.pointure === size);
  const stockForVariant = matchingVariant?.stock ?? null;

  return (
    <section className="mx-auto max-w-7xl px-8 py-16">
      <div className="grid grid-cols-1 gap-14 md:grid-cols-2">
        <div>
          <div className="mb-4 aspect-square overflow-hidden rounded-xl2 border border-line bg-charcoal">
            {images[activeImage] && (
              <img src={images[activeImage].url} alt={product.nom} className="h-full w-full object-cover" />
            )}
          </div>
          <div className="flex gap-3">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setActiveImage(i)}
                className={`h-20 w-20 overflow-hidden rounded-lg border-2 ${i === activeImage ? "border-orange" : "border-line"}`}
              >
                <img src={img.url} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          {product.badge && (
            <div className="mb-3">
              <Badge label={product.badge === "best_seller" ? "Best-seller" : "Nouveau"} />
            </div>
          )}
          <h1 className="mb-2 font-display text-3xl md:text-4xl">{product.nom}</h1>
          <div className="mb-4 flex items-center gap-2 text-sm text-muted">
            <span>{product.note_moyenne.toFixed(1)} / 5</span>
            <span>·</span>
            <span>{product.nombre_avis} avis</span>
          </div>
          <div className="mb-6">
            <PriceTag price={product.prix} oldPrice={product.ancien_prix} size="lg" />
          </div>
          {product.description && <p className="mb-8 leading-relaxed text-muted">{product.description}</p>}

          {colors.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-muted">Couleur</h3>
              <ColorPicker colors={colors} selected={color} onSelect={setColor} />
            </div>
          )}

          {sizes.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-muted">Pointure</h3>
              <SizePicker sizes={sizes} selected={size} onSelect={setSize} />
            </div>
          )}

          {matchingVariant && stockForVariant !== null && stockForVariant <= 5 && (
            <p className="mb-6 text-sm font-semibold text-orange">
              Plus que {stockForVariant} paire{stockForVariant > 1 ? "s" : ""} disponible{stockForVariant > 1 ? "s" : ""}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              disabled={!matchingVariant}
              onClick={() => matchingVariant && add.mutate(matchingVariant.id)}
              className="btn-secondary flex-1 justify-center disabled:opacity-40"
            >
              Ajouter au panier
            </button>
            <button
              disabled={!matchingVariant}
              onClick={() => matchingVariant && add.mutate(matchingVariant.id)}
              className="btn-primary flex-1 justify-center disabled:opacity-40"
            >
              Acheter maintenant
            </button>
          </div>
        </div>
      </div>

      {related && related.length > 0 && (
        <div className="mt-24">
          <h2 className="mb-8 font-display text-3xl">Tu pourrais aussi aimer</h2>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
