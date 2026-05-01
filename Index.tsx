import { useState } from "react";
import { Cover } from "@/components/quiz/Cover";
import { Quiz } from "@/components/quiz/Quiz";
import { Result } from "@/components/quiz/Result";
import { calculatePersona, Dimension, Persona } from "@/data/quiz";

type Stage = "cover" | "quiz" | "result";

const Index = () => {
  const [stage, setStage] = useState<Stage>("cover");
  const [result, setResult] = useState<{ persona: Omit<Persona, "score">; score: number } | null>(null);

  const handleComplete = (answers: Partial<Record<Dimension, number>>[]) => {
    const r = calculatePersona(answers);
    setResult({ persona: r.persona, score: r.score });
    setStage("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen">
      {stage === "cover" && <Cover onStart={() => setStage("quiz")} />}
      {stage === "quiz" && (
        <Quiz onComplete={handleComplete} onBack={() => setStage("cover")} />
      )}
      {stage === "result" && result && (
        <Result
          persona={result.persona}
          score={result.score}
          onRestart={() => {
            setResult(null);
            setStage("cover");
          }}
        />
      )}
    </main>
  );
};

export default Index;
