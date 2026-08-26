import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addToCart, fetchCart, removeCartItem, updateCartItemQuantity } from "@/services/cart";
import { useCartOwner } from "./useCartOwner";

export function useCart() {
  const { ownerId, isUser, loading } = useCartOwner();
  const queryClient = useQueryClient();
  const queryKey = ["cart", ownerId];

  const cartQuery = useQuery({
    queryKey,
    queryFn: () => fetchCart(ownerId, isUser),
    enabled: !loading
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey });

  const add = useMutation({
    mutationFn: (productVariantId: string) => addToCart({ ownerId, isUser, productVariantId }),
    onSuccess: invalidate
  });

  const updateQuantity = useMutation({
    mutationFn: ({ cartItemId, quantite }: { cartItemId: string; quantite: number }) =>
      updateCartItemQuantity(cartItemId, quantite),
    onSuccess: invalidate
  });

  const remove = useMutation({
    mutationFn: (cartItemId: string) => removeCartItem(cartItemId),
    onSuccess: invalidate
  });

  const lines = cartQuery.data ?? [];
  const subtotal = lines.reduce((sum, l) => sum + l.variant.product.prix * l.quantite, 0);

  return { lines, subtotal, isLoading: cartQuery.isLoading || loading, add, updateQuantity, remove };
}
