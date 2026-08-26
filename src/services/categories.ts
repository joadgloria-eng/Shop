import { supabase } from "@/lib/supabaseClient";
import type { Category } from "@/types";

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase.from("categories").select("*").order("nom");
  if (error) throw error;
  return data ?? [];
}
