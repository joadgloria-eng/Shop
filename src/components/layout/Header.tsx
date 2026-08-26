import { NavLink, Link } from "react-router-dom";
import { IconButton } from "@/components/ui/IconButton";
import { SearchIcon, CartIcon } from "@/components/ui/Icons";
import { useCart } from "@/hooks/useCart";
import { useCartStore } from "@/store/cartStore";
import { useAuth } from "@/hooks/useAuth";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/boutique", label: "Boutique" },
  { to: "/boutique?tri=nouveautes", label: "Nouveautés" },
  { to: "/boutique?promo=1", label: "Promotions" },
  { to: "/a-propos", label: "À propos" }
];

export function Header() {
  const { lines } = useCart();
  const openDrawer = useCartStore((s) => s.openDrawer);
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-black/85 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-orange">
            <svg viewBox="0 0 24 24" fill="none" stroke="#0a0a0b" strokeWidth="2.5" strokeLinecap="round" className="h-4 w-4">
              <path d="M3 16l4-6 4 3 4-8 6 11" />
            </svg>
          </span>
          <span className="font-display text-xl tracking-wide">VOLT</span>
        </Link>

        <nav className="hidden gap-9 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${isActive ? "text-ink" : "text-muted hover:text-ink"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <IconButton aria-label="Rechercher">
            <SearchIcon />
          </IconButton>
          <IconButton aria-label="Panier" className="relative" onClick={openDrawer}>
            <CartIcon />
            {lines.length > 0 && <span className="absolute right-1.5 top-1.5 h-[7px] w-[7px] rounded-full bg-orange" />}
          </IconButton>
          <Link
            to={isAuthenticated ? "/compte" : "/connexion"}
            className="rounded-full bg-ink px-5 py-2.5 text-[13px] font-bold text-black transition-colors hover:bg-orange hover:text-ink"
          >
            {isAuthenticated ? "Mon compte" : "Se connecter"}
          </Link>
        </div>
      </div>
    </header>
  );
}
