import { supabase } from "@/lib/supabaseClient";
import type { CartLine } from "@/types";

const SELECT = `
  id,
  quantite,
  variant:product_variants (
    id, couleur, pointure, stock, sku,
    product:products ( id, nom, prix, ancien_prix, slug,
      image:product_images ( url, ordre )
    )
  )
`;

export async function fetchCart(ownerId: string, isUser: boolean): Promise<CartLine[]> {
  const column = isUser ? "user_id" : "session_id";
  const { data, error } = await supabase.from("cart_items").select(SELECT).eq(column, ownerId);
  if (error) throw error;
  return (data as unknown as CartLine[]) ?? [];
}

export async function addToCart(params: {
  ownerId: string;
  isUser: boolean;
  productVariantId: string;
  quantite?: number;
}) {
  const column = params.isUser ? "user_id" : "session_id";
  const { error } = await supabase.from("cart_items").upsert(
    {
      [column]: params.ownerId,
      product_variant_id: params.productVariantId,
      quantite: params.quantite ?? 1
    },
    { onConflict: "product_variant_id," + column }
  );
  if (error) throw error;
}

export async function updateCartItemQuantity(cartItemId: string, quantite: number) {
  const { error } = await supabase.from("cart_items").update({ quantite }).eq("id", cartItemId);
  if (error) throw error;
}

export async function removeCartItem(cartItemId: string) {
  const { error } = await supabase.from("cart_items").delete().eq("id", cartItemId);
  if (error) throw error;
}
