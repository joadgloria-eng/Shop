import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn, signUp } from "@/services/auth";

export function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState({ email: "", password: "", prenom: "", nom: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (mode === "login") {
        await signIn(form.email, form.password);
      } else {
        await signUp(form.email, form.password, form.prenom, form.nom);
      }
      navigate("/compte");
    } catch {
      setError("Impossible de te connecter. Vérifie tes identifiants.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md px-8 py-20">
      <h1 className="mb-8 font-display text-4xl">{mode === "login" ? "Se connecter" : "Créer un compte"}</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {mode === "signup" && (
          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="Prénom"
              value={form.prenom}
              onChange={(e) => setForm({ ...form, prenom: e.target.value })}
              className="rounded-lg border border-line bg-card px-4 py-3 text-sm outline-none focus:border-orange"
            />
            <input
              placeholder="Nom"
              value={form.nom}
              onChange={(e) => setForm({ ...form, nom: e.target.value })}
              className="rounded-lg border border-line bg-card px-4 py-3 text-sm outline-none focus:border-orange"
            />
          </div>
        )}
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="rounded-lg border border-line bg-card px-4 py-3 text-sm outline-none focus:border-orange"
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="rounded-lg border border-line bg-card px-4 py-3 text-sm outline-none focus:border-orange"
        />

        {error && <p className="text-sm text-orange">{error}</p>}

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-50">
          {loading ? "Chargement…" : mode === "login" ? "Se connecter" : "Créer mon compte"}
        </button>
      </form>

      <button
        onClick={() => setMode(mode === "login" ? "signup" : "login")}
        className="mt-6 text-sm text-muted hover:text-ink"
      >
        {mode === "login" ? "Pas encore de compte ? Créer un compte" : "Déjà un compte ? Se connecter"}
      </button>
    </section>
  );
}
