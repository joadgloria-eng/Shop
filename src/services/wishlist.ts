import { supabase } from "@/lib/supabaseClient";

export async function fetchWishlist(userId: string) {
  const { data, error } = await supabase
    .from("wishlists")
    .select("id, product:products(*, images:product_images(*))")
    .eq("user_id", userId);
  if (error) throw error;
  return data ?? [];
}

export async function toggleWishlist(userId: string, productId: string, isSaved: boolean) {
  if (isSaved) {
    const { error } = await supabase
      .from("wishlists")
      .delete()
      .eq("user_id", userId)
      .eq("product_id", productId);
    if (error) throw error;
  } else {
    const { error } = await supabase.from("wishlists").insert({ user_id: userId, product_id: productId });
    if (error) throw error;
  }
}
