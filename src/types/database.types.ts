// Types générés à partir du schéma Supabase (supabase/migrations/0001_init.sql).
// En production : `supabase gen types typescript --local > src/types/database.types.ts`

export type Statut = "confirmee" | "paiement_recu" | "preparee" | "en_livraison" | "livree";
export type ModeLivraison = "standard" | "express" | "relay_point";
export type MethodePaiement = "carte_bancaire" | "mobile_money" | "autre";

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: { id: string; nom: string; slug: string; image_url: string | null; cree_le: string };
        Insert: Partial<Database["public"]["Tables"]["categories"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["categories"]["Row"]>;
      };
      products: {
        Row: {
          id: string;
          nom: string;
          slug: string;
          description: string | null;
          categorie_id: string | null;
          prix: number;
          ancien_prix: number | null;
          note_moyenne: number;
          nombre_avis: number;
          badge: "nouveau" | "best_seller" | null;
          actif: boolean;
          cree_le: string;
        };
        Insert: Partial<Database["public"]["Tables"]["products"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["products"]["Row"]>;
      };
      product_images: {
        Row: { id: string; product_id: string; url: string; ordre: number };
        Insert: Partial<Database["public"]["Tables"]["product_images"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["product_images"]["Row"]>;
      };
      product_variants: {
        Row: { id: string; product_id: string; couleur: string; pointure: number; stock: number; sku: string };
        Insert: Partial<Database["public"]["Tables"]["product_variants"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["product_variants"]["Row"]>;
      };
      profiles: {
        Row: { id: string; prenom: string | null; nom: string | null; telephone: string | null; cree_le: string };
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
      };
      addresses: {
        Row: {
          id: string;
          user_id: string;
          ville: string;
          adresse: string;
          informations_complementaires: string | null;
          est_par_defaut: boolean;
        };
        Insert: Partial<Database["public"]["Tables"]["addresses"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["addresses"]["Row"]>;
      };
      cart_items: {
        Row: {
          id: string;
          user_id: string | null;
          session_id: string | null;
          product_variant_id: string;
          quantite: number;
          cree_le: string;
        };
        Insert: Partial<Database["public"]["Tables"]["cart_items"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["cart_items"]["Row"]>;
      };
      wishlists: {
        Row: { id: string; user_id: string; product_id: string };
        Insert: Partial<Database["public"]["Tables"]["wishlists"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["wishlists"]["Row"]>;
      };
      orders: {
        Row: {
          id: string;
          user_id: string | null;
          statut: Statut;
          sous_total: number;
          livraison: number;
          reduction: number;
          total: number;
          adresse_id: string | null;
          mode_livraison: ModeLivraison;
          cree_le: string;
        };
        Insert: Partial<Database["public"]["Tables"]["orders"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["orders"]["Row"]>;
      };
      order_items: {
        Row: { id: string; order_id: string; product_variant_id: string; quantite: number; prix_unitaire: number };
        Insert: Partial<Database["public"]["Tables"]["order_items"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["order_items"]["Row"]>;
      };
      order_status_history: {
        Row: { id: string; order_id: string; statut: Statut; horodatage: string };
        Insert: Partial<Database["public"]["Tables"]["order_status_history"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["order_status_history"]["Row"]>;
      };
      payments: {
        Row: {
          id: string;
          order_id: string;
          methode: MethodePaiement;
          statut: "en_attente" | "reussi" | "echoue";
          reference_externe: string | null;
          cree_le: string;
        };
        Insert: Partial<Database["public"]["Tables"]["payments"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["payments"]["Row"]>;
      };
      reviews: {
        Row: { id: string; product_id: string; user_id: string; note: number; commentaire: string | null; cree_le: string };
        Insert: Partial<Database["public"]["Tables"]["reviews"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["reviews"]["Row"]>;
      };
    };
  };
}
