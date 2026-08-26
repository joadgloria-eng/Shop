import { supabase } from "@/lib/supabaseClient";

export async function fetchProductReviews(productId: string) {
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("product_id", productId)
    .order("cree_le", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
