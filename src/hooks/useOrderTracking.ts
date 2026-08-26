import { useQuery } from "@tanstack/react-query";
import { fetchOrderById, fetchOrderStatusHistory } from "@/services/orders";

export function useOrder(orderId: string | undefined) {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: () => fetchOrderById(orderId as string),
    enabled: !!orderId
  });
}

export function useOrderStatusHistory(orderId: string | undefined) {
  return useQuery({
    queryKey: ["order-status-history", orderId],
    queryFn: () => fetchOrderStatusHistory(orderId as string),
    enabled: !!orderId
  });
}
