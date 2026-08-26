import { useAuth } from "./useAuth";
import { useCartStore } from "@/store/cartStore";

/** Retourne l'identifiant à utiliser pour le panier : l'utilisateur connecté, sinon la session anonyme. */
export function useCartOwner() {
  const { user, loading } = useAuth();
  const sessionId = useCartStore((s) => s.sessionId);
  const isUser = !!user;
  return { ownerId: isUser ? user!.id : sessionId, isUser, loading };
}
