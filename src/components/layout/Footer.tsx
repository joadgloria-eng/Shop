import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-line py-16">
      <div className="mx-auto max-w-7xl px-8">
        <div className="mb-14 grid grid-cols-1 gap-10 md:grid-cols-5">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-orange">
                <svg viewBox="0 0 24 24" fill="none" stroke="#0a0a0b" strokeWidth="2.5" strokeLinecap="round" className="h-4 w-4">
                  <path d="M3 16l4-6 4 3 4-8 6 11" />
                </svg>
              </span>
              <span className="font-display text-xl tracking-wide">VOLT</span>
            </Link>
            <p className="mt-4 max-w-[260px] text-sm leading-relaxed text-muted">
              Une sélection de baskets pensée pour ton style, ton confort et ton quotidien.
            </p>
          </div>

          <FooterColumn title="Boutique" links={[
            { label: "Nouveautés", to: "/boutique?tri=nouveautes" },
            { label: "Meilleures ventes", to: "/boutique?tri=meilleures_ventes" },
            { label: "Promotions", to: "/boutique?promo=1" },
            { label: "Trouve ma paire", to: "/trouve-ma-paire" }
          ]} />
          <FooterColumn title="Aide" links={[
            { label: "Contact", to: "/contact" },
            { label: "Livraison", to: "/livraison" },
            { label: "Retours", to: "/retours" },
            { label: "FAQ", to: "/faq" }
          ]} />
          <FooterColumn title="Marque" links={[
            { label: "À propos", to: "/a-propos" },
            { label: "Nos engagements", to: "/engagements" },
            { label: "Points de vente", to: "/points-de-vente" }
          ]} />
          <FooterColumn title="Légal" links={[
            { label: "Conditions générales", to: "/cgv" },
            { label: "Confidentialité", to: "/confidentialite" }
          ]} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-7 text-xs text-muted">
          <span>© {new Date().getFullYear()} VOLT. Tous droits réservés.</span>
          <span>Conçu pour ceux qui marchent différemment.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div>
      <h4 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-muted">{title}</h4>
      <div className="flex flex-col gap-3">
        {links.map((l) => (
          <Link key={l.label} to={l.to} className="text-sm text-ink/85 transition-colors hover:text-orange">
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
