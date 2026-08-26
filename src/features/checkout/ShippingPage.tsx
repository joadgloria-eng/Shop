import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { shippingInfoSchema, type ShippingInfoInput } from "@/lib/validators/checkout";
import { useCheckoutStore } from "@/store/checkoutStore";

const DELIVERY_OPTIONS: { value: ShippingInfoInput["deliveryMethod"]; label: string; price: string; delai: string }[] = [
  { value: "standard", label: "Livraison standard", price: "1 500 F", delai: "3 à 5 jours" },
  { value: "express", label: "Livraison express", price: "3 500 F", delai: "24 à 48h" },
  { value: "relay_point", label: "Point relais", price: "1 000 F", delai: "2 à 4 jours" }
];

export function ShippingPage() {
  const navigate = useNavigate();
  const setShipping = useCheckoutStore((s) => s.setShipping);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<ShippingInfoInput>({
    resolver: zodResolver(shippingInfoSchema),
    defaultValues: { deliveryMethod: "standard" }
  });

  const deliveryMethod = watch("deliveryMethod");

  function onSubmit(values: ShippingInfoInput) {
    setShipping(values);
    navigate("/paiement");
  }

  return (
    <section className="mx-auto max-w-2xl px-8 py-16">
      <h1 className="mb-10 font-display text-4xl">Informations de livraison</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4">
          <Field label="Prénom" error={errors.firstName?.message} {...register("firstName")} />
          <Field label="Nom" error={errors.lastName?.message} {...register("lastName")} />
        </div>
        <Field label="Email" type="email" error={errors.email?.message} {...register("email")} />
        <Field label="Téléphone" error={errors.phone?.message} {...register("phone")} />
        <Field label="Ville" error={errors.city?.message} {...register("city")} />
        <Field label="Adresse" error={errors.address?.message} {...register("address")} />
        <Field label="Informations complémentaires (optionnel)" error={errors.notes?.message} {...register("notes")} />

        <div className="mt-4">
          <h3 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-muted">Mode de livraison</h3>
          <div className="flex flex-col gap-3">
            {DELIVERY_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className={`flex cursor-pointer items-center justify-between rounded-xl2 border p-4 ${
                  deliveryMethod === opt.value ? "border-orange bg-charcoal" : "border-line"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    value={opt.value}
                    checked={deliveryMethod === opt.value}
                    onChange={() => setValue("deliveryMethod", opt.value)}
                    className="accent-orange"
                  />
                  <span className="font-semibold">{opt.label}</span>
                </div>
                <div className="text-right text-sm text-muted">
                  <div className="font-mono font-bold text-ink">{opt.price}</div>
                  <div>{opt.delai}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <button type="submit" className="btn-primary mt-6 w-full justify-center">
          Continuer vers le paiement
        </button>
      </form>
    </section>
  );
}

function Field({
  label,
  error,
  ...rest
}: { label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold text-muted">{label}</span>
      <input
        {...rest}
        className="rounded-lg border border-line bg-card px-4 py-3 text-sm outline-none focus:border-orange"
      />
      {error && <span className="text-xs text-orange">{error}</span>}
    </label>
  );
}
