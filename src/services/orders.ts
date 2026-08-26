import { supabase } from "@/lib/supabaseClient";
import type { CartLine } from "@/types";
import type { ShippingInfoInput } from "@/lib/validators/checkout";

export interface CreateOrderParams {
  userId: string;
  lines: CartLine[];
  shipping: ShippingInfoInput;
  livraisonPrix: number;
  reduction: number;
}

const DELIVERY_PRICE: Record<ShippingInfoInput["deliveryMethod"], number> = {
  standard: 1500,
  express: 3500,
  relay_point: 1000
};

export function computeDeliveryPrice(method: ShippingInfoInput["deliveryMethod"]) {
  return DELIVERY_PRICE[method];
}

export async function createOrder({ userId, lines, shipping, livraisonPrix, reduction }: CreateOrderParams) {
  const sousTotal = lines.reduce((sum, l) => sum + l.variant.product.prix * l.quantite, 0);
  const total = sousTotal + livraisonPrix - reduction;

  const { data: address, error: addressError } = await supabase
    .from("addresses")
    .insert({
      user_id: userId,
      ville: shipping.city,
      adresse: shipping.address,
      informations_complementaires: shipping.notes ?? null
    })
    .select()
    .single();
  if (addressError) throw addressError;

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: userId,
      sous_total: sousTotal,
      livraison: livraisonPrix,
      reduction,
      total,
      adresse_id: address.id,
      mode_livraison: shipping.deliveryMethod,
      statut: "confirmee"
    })
    .select()
    .single();
  if (orderError) throw orderError;

  const orderItems = lines.map((l) => ({
    order_id: order.id,
    product_variant_id: l.variant.id,
    quantite: l.quantite,
    prix_unitaire: l.variant.product.prix
  }));
  const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
  if (itemsError) throw itemsError;

  const { error: historyError } = await supabase
    .from("order_status_history")
    .insert({ order_id: order.id, statut: "confirmee" });
  if (historyError) throw historyError;

  return order;
}

export async function fetchOrderById(orderId: string) {
  const { data, error } = await supabase
    .from("orders")
    .select("*, address:addresses(*), items:order_items(*, variant:product_variants(*, product:products(*)))")
    .eq("id", orderId)
    .single();
  if (error) throw error;
  return data;
}

export async function fetchOrderStatusHistory(orderId: string) {
  const { data, error } = await supabase
    .from("order_status_history")
    .select("*")
    .eq("order_id", orderId)
    .order("horodatage", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function fetchUserOrders(userId: string) {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("cree_le", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
