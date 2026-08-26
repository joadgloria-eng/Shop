import { z } from "zod";

export const shippingInfoSchema = z.object({
  firstName: z.string().min(2, "Prénom trop court"),
  lastName: z.string().min(2, "Nom trop court"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(8, "Numéro de téléphone invalide"),
  city: z.string().min(2, "Ville requise"),
  address: z.string().min(5, "Adresse requise"),
  notes: z.string().optional(),
  deliveryMethod: z.enum(["standard", "express", "relay_point"])
});

export type ShippingInfoInput = z.infer<typeof shippingInfoSchema>;
