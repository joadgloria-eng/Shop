import type { Database } from "./database.types";

export type Product = Database["public"]["Tables"]["products"]["Row"];
export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type ProductVariant = Database["public"]["Tables"]["product_variants"]["Row"];
export type ProductImage = Database["public"]["Tables"]["product_images"]["Row"];
export type Order = Database["public"]["Tables"]["orders"]["Row"];
export type Address = Database["public"]["Tables"]["addresses"]["Row"];

export interface ProductWithDetails extends Product {
  category: Category | null;
  images: ProductImage[];
  variants: ProductVariant[];
}

export interface CartLine {
  id: string;
  quantite: number;
  variant: ProductVariant & {
    product: Product & { image: { url: string; ordre: number }[] };
  };
}

export interface FinderAnswers {
  style: "sport" | "streetwear" | "casual" | "elegant" | null;
  usage: "sport" | "sorties" | "quotidien" | "travail" | null;
  couleur: string | null;
  budget: "0-25000" | "25000-50000" | "50000-100000" | "100000+" | null;
  pointure: number | null;
}
