import { supabase } from "@/lib/supabaseClient";
import type { ProductWithDetails } from "@/types";

export interface ProductFilters {
  search?: string;
  categorySlug?: string;
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  sort?: "nouveautes" | "prix_asc" | "prix_desc" | "meilleures_ventes";
  limit?: number;
}

const PRODUCT_SELECT = `
  *,
  category:categories(*),
  images:product_images(*),
  variants:product_variants(*)
`;

export async function fetchProducts(filters: ProductFilters = {}): Promise<ProductWithDetails[]> {
  let query = supabase.from("products").select(PRODUCT_SELECT).eq("actif", true);

  if (filters.search) query = query.ilike("nom", `%${filters.search}%`);
  if (filters.categorySlug) query = query.eq("category.slug", filters.categorySlug);
  if (filters.minPrice != null) query = query.gte("prix", filters.minPrice);
  if (filters.maxPrice != null) query = query.lte("prix", filters.maxPrice);

  switch (filters.sort) {
    case "prix_asc":
      query = query.order("prix", { ascending: true });
      break;
    case "prix_desc":
      query = query.order("prix", { ascending: false });
      break;
    case "meilleures_ventes":
      query = query.order("nombre_avis", { ascending: false });
      break;
    default:
      query = query.order("cree_le", { ascending: false });
  }

  if (filters.limit) query = query.limit(filters.limit);

  const { data, error } = await query;
  if (error) throw error;
  return (data as unknown as ProductWithDetails[]) ?? [];
}

export async function fetchProductBySlug(slug: string): Promise<ProductWithDetails | null> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .single();
  if (error) {
    if (error.code === "PGRST116") return null; // aucune ligne trouvée
    throw error;
  }
  return data as unknown as ProductWithDetails;
}

export async function fetchRelatedProducts(
  categoryId: string | null,
  excludeProductId: string,
  limit = 4
): Promise<ProductWithDetails[]> {
  if (!categoryId) return [];
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("categorie_id", categoryId)
    .neq("id", excludeProductId)
    .eq("actif", true)
    .limit(limit);
  if (error) throw error;
  return (data as unknown as ProductWithDetails[]) ?? [];
}

export async function fetchBestSellers(limit = 4): Promise<ProductWithDetails[]> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("badge", "best_seller")
    .eq("actif", true)
    .limit(limit);
  if (error) throw error;
  return (data as unknown as ProductWithDetails[]) ?? [];
}
