import { useNavigate } from "react-router-dom";
import { useFinderStore } from "@/store/finderStore";
import { ArrowRightIcon } from "@/components/ui/Icons";

const STEPS = [
  { key: "style", title: "Quel est ton style ?", options: [
    { value: "sport", label: "Sport" },
    { value: "streetwear", label: "Streetwear" },
    { value: "casual", label: "Casual" },
    { value: "elegant", label: "Élégant" }
  ]},
  { key: "usage", title: "Pour quelle utilisation ?", options: [
    { value: "sport", label: "Sport" },
    { value: "sorties", label: "Sorties" },
    { value: "quotidien", label: "Tous les jours" },
    { value: "travail", label: "Travail" }
  ]},
  { key: "couleur", title: "Quelle couleur préfères-tu ?", options: [
    { value: "noir", label: "Noir" },
    { value: "blanc", label: "Blanc" },
    { value: "rouge", label: "Rouge" },
    { value: "bleu", label: "Bleu" },
    { value: "violet", label: "Violet" },
    { value: "multicolore", label: "Multicolore" }
  ]},
  { key: "budget", title: "Quel est ton budget ?", options: [
    { value: "0-25000", label: "Moins de 25 000 FCFA" },
    { value: "25000-50000", label: "25 000 – 50 000 FCFA" },
    { value: "50000-100000", label: "50 000 – 100 000 FCFA" },
    { value: "100000+", label: "Plus de 100 000 FCFA" }
  ]}
] as const;

export function FinderPage() {
  const { step, answers, setAnswer, next, back } = useFinderStore();
  const navigate = useNavigate();
  const isLastStep = step === STEPS.length; // étape pointure
  const progress = ((step + 1) / (STEPS.length + 1)) * 100;

  function goToResults() {
    const params = new URLSearchParams();
    if (answers.couleur) params.set("couleur", answers.couleur);
    if (answers.budget) {
      const [min, max] = answers.budget.split("-");
      if (min) params.set("prixMin", min);
      if (max && max !== "+") params.set("prixMax", max);
    }
    navigate(`/boutique?${params.toString()}`);
  }

  return (
    <section className="mx-auto max-w-2xl px-8 py-20">
      <h1 className="mb-2 font-display text-3xl md:text-4xl">Trouvons la paire parfaite pour toi</h1>
      <p className="mb-8 text-muted">Cinq questions rapides pour cibler la bonne sélection.</p>

      <div className="mb-10 h-1.5 w-full overflow-hidden rounded-full bg-charcoal">
        <div className="h-full rounded-full bg-orange transition-all" style={{ width: `${progress}%` }} />
      </div>

      {!isLastStep ? (
        <div>
          <h2 className="mb-6 text-xl font-bold">{STEPS[step].title}</h2>
          <div className="grid grid-cols-2 gap-3">
            {STEPS[step].options.map((opt) => {
              const selected = (answers as Record<string, string | null>)[STEPS[step].key] === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => setAnswer(STEPS[step].key as never, opt.value as never)}
                  className={`rounded-xl2 border px-5 py-4 text-left text-sm font-bold transition-colors ${
                    selected ? "border-orange bg-orange text-black" : "border-line bg-card hover:border-ink"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div>
          <h2 className="mb-6 text-xl font-bold">Quelle est ta pointure ?</h2>
          <div className="grid grid-cols-5 gap-3">
            {[38, 39, 40, 41, 42, 43, 44, 45, 46].map((size) => (
              <button
                key={size}
                onClick={() => setAnswer("pointure", size)}
                className={`rounded-xl2 border py-4 text-center font-mono text-sm font-bold transition-colors ${
                  answers.pointure === size ? "border-orange bg-orange text-black" : "border-line bg-card hover:border-ink"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 flex justify-between">
        <button
          onClick={back}
          disabled={step === 0}
          className="rounded-full border border-line px-6 py-3 text-sm font-bold text-ink disabled:opacity-30"
        >
          Retour
        </button>
        {!isLastStep ? (
          <button onClick={next} className="btn-primary" disabled={!(answers as Record<string, unknown>)[STEPS[step].key]}>
            Continuer <ArrowRightIcon />
          </button>
        ) : (
          <button onClick={goToResults} className="btn-primary" disabled={!answers.pointure}>
            Voir les paires trouvées <ArrowRightIcon />
          </button>
        )}
      </div>
    </section>
  );
}
