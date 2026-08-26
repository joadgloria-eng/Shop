import { useQuery } from "@tanstack/react-query";
import { fetchBestSellers, fetchProductBySlug, fetchProducts, fetchRelatedProducts, type ProductFilters } from "@/services/products";

export function useProducts(filters: ProductFilters) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: () => fetchProducts(filters)
  });
}

export function useProduct(slug: string | undefined) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: () => fetchProductBySlug(slug as string),
    enabled: !!slug
  });
}

export function useRelatedProducts(categoryId: string | null | undefined, excludeId: string | undefined) {
  return useQuery({
    queryKey: ["related-products", categoryId, excludeId],
    queryFn: () => fetchRelatedProducts(categoryId ?? null, excludeId as string),
    enabled: !!excludeId
  });
}

export function useBestSellers(limit = 4) {
  return useQuery({ queryKey: ["best-sellers", limit], queryFn: () => fetchBestSellers(limit) });
}
