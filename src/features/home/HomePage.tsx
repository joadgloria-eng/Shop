import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ProductCard } from "@/components/product/ProductCard";
import { useCategories } from "@/hooks/useCategories";
import { useBestSellers } from "@/hooks/useProducts";

export function HomePage() {
  const { data: categories, isLoading: loadingCategories } = useCategories();
  const { data: bestSellers, isLoading: loadingBestSellers } = useBestSellers(4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-8 py-16 md:grid-cols-2 md:py-24">
          <div>
            <div className="eyebrow">Nouvelle collection</div>
            <h1 className="font-display text-[15vw] leading-[0.96] md:text-[64px] lg:text-[80px]">
              Trouve la paire
              <br />
              qui te <span className="text-orange">ressemble.</span>
            </h1>
            <p className="mb-9 mt-6 max-w-[420px] text-[17px] leading-relaxed text-muted">
              Des baskets sélectionnées pour ton style, ton confort et ton quotidien — livrées où que tu sois.
            </p>
            <div className="mb-11 flex flex-wrap gap-3.5">
              <Link to="/boutique" className="btn-primary">
                Découvrir la collection <ArrowRightIcon />
              </Link>
              <Link to="/trouve-ma-paire" className="btn-secondary">
                Trouve ma paire <ArrowRightIcon />
              </Link>
            </div>
            <div className="flex gap-9">
              <Stat value="1200+" label="Modèles en stock" />
              <Stat value="48h" label="Livraison express" />
              <Stat value="4.8/5" label="Note moyenne clients" />
            </div>
          </div>

          <div className="relative h-[420px] md:h-[560px]">
            <div className="absolute right-0 top-0 h-[82%] w-[78%] overflow-hidden rounded-3xl border border-line bg-charcoal">
              <img
                src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=900&auto=format&fit=crop"
                alt="Basket premium noire et orange en gros plan"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 flex w-[220px] items-center gap-3 rounded-3xl border border-line bg-charcoal p-4 shadow-2xl">
              <div className="h-[52px] w-[52px] flex-shrink-0 overflow-hidden rounded-xl">
                <img src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=200&auto=format&fit=crop" alt="" className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="text-xs font-bold">Runner Volt 03</p>
                <span className="font-mono text-[13px] font-extrabold text-orange">42 000 F</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catégories */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-8">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="eyebrow">Explorer</div>
              <h2 className="font-display text-3xl md:text-4xl">Catégories populaires</h2>
            </div>
            <Link to="/boutique" className="flex items-center gap-1.5 text-[13px] font-bold text-muted hover:text-ink">
              Voir tout le catalogue <ArrowRightIcon />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
            {loadingCategories && <p className="text-muted">Chargement des catégories…</p>}
            {categories?.map((cat) => (
              <Link
                key={cat.id}
                to={`/boutique?categorie=${cat.slug}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-charcoal transition-colors hover:border-orange"
              >
                {cat.image_url && (
                  <img src={cat.image_url} alt={cat.nom} className="h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <span className="absolute bottom-3.5 left-4 z-10 text-[15px] font-extrabold uppercase">{cat.nom}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Meilleures ventes */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-8">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="eyebrow">Sélection</div>
              <h2 className="font-display text-3xl md:text-4xl">Meilleures ventes</h2>
            </div>
            <Link to="/boutique?tri=meilleures_ventes" className="flex items-center gap-1.5 text-[13px] font-bold text-muted hover:text-ink">
              Toute la sélection <ArrowRightIcon />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {loadingBestSellers && <p className="text-muted">Chargement des produits…</p>}
            {bestSellers?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {!loadingBestSellers && bestSellers?.length === 0 && (
              <p className="col-span-full text-muted">Aucun best-seller pour le moment.</p>
            )}
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-8">
          <div className="relative grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[28px] bg-gradient-to-br from-orange to-[#e8460b] p-10 text-black md:grid-cols-2 md:p-16">
            <div className="relative z-10">
              <div className="mb-3.5 text-xs font-extrabold uppercase tracking-widest">Offre limitée</div>
              <h2 className="font-display text-4xl leading-none md:text-5xl">Jusqu'à −30% sur la sélection running.</h2>
              <p className="mb-7 mt-4 max-w-[380px] text-[15px] text-black/75">
                Profite de réductions sur une sélection de modèles running avant la fin du mois. Stocks limités par pointure.
              </p>
              <Link to="/boutique?promo=1" className="btn-dark">
                Voir les promotions <ArrowRightIcon />
              </Link>
            </div>
            <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=800&auto=format&fit=crop"
                alt="Paire de baskets running en promotion"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Finder teaser */}
      <section className="border-y border-line py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-8 md:grid-cols-2">
          <div>
            <div className="eyebrow">Trouve ma paire</div>
            <h2 className="mb-4 font-display text-3xl md:text-4xl">
              Cinq questions.
              <br />
              La bonne paire.
            </h2>
            <p className="mb-8 max-w-[420px] text-[17px] leading-relaxed text-muted">
              Style, usage, couleur, budget, pointure — réponds en une minute et découvre les modèles faits pour toi.
            </p>
            <Link to="/trouve-ma-paire" className="btn-primary">
              Commencer <ArrowRightIcon />
            </Link>
          </div>
          <div className="flex flex-col">
            {[
              ["01", "Ton style", "Sport, streetwear, casual ou élégant."],
              ["02", "Ton usage", "Sport, sorties, quotidien ou travail."],
              ["03", "Ta couleur", "Noir, blanc, rouge, bleu, violet ou multicolore."],
              ["04", "Ton budget", "De moins de 25 000 F à plus de 100 000 F."],
              ["05", "Ta pointure", "Pour un résultat parfaitement ajusté."]
            ].map(([num, title, desc]) => (
              <div key={num} className="flex gap-4.5 border-b border-line py-5 last:border-none">
                <span className="w-7 flex-shrink-0 font-mono text-[13px] font-bold text-orange">{num}</span>
                <div>
                  <p className="mb-1 text-[15px] font-bold">{title}</p>
                  <p className="text-[13px] text-muted">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <b className="block font-display text-2xl">{value}</b>
      <span className="text-xs text-muted">{label}</span>
    </div>
  );
}
