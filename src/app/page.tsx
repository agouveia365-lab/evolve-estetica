"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, User, Heart, ArrowRight, Lock, Check } from "lucide-react";
import PathSelection from "@/components/evolve/PathSelection";
import Quiz from "@/components/evolve/Quiz";
import PhotoUpload from "@/components/evolve/PhotoUpload";
import Analysis from "@/components/evolve/Analysis";
import PremiumPreview from "@/components/evolve/PremiumPreview";

type Step = "welcome" | "path" | "quiz" | "photo" | "analysis" | "premium";
type Path = "men" | "care" | null;

export default function Home() {
  const [step, setStep] = useState<Step>("welcome");
  const [selectedPath, setSelectedPath] = useState<Path>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const handlePathSelect = (path: "men" | "care") => {
    setSelectedPath(path);
    setStep("quiz");
  };

  const handleQuizComplete = (answers: Record<string, string>) => {
    setQuizAnswers(answers);
    setStep("photo");
  };

  const handlePhotoComplete = (photo: string | null) => {
    setPhotoUrl(photo);
    setStep("analysis");
  };

  const handleViewPremium = () => {
    setStep("premium");
  };

  const handleRestart = () => {
    setStep("welcome");
    setSelectedPath(null);
    setQuizAnswers({});
    setPhotoUrl(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Welcome Screen */}
      {step === "welcome" && (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="max-w-2xl w-full text-center space-y-8">
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white">
                EVOLVE
              </h1>
              <p className="text-xl md:text-2xl text-purple-200">
                Evolução estética personalizada por IA
              </p>
            </div>

            <Card className="p-8 bg-white/10 backdrop-blur-sm border-white/20">
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-white">
                  O que é o EVOLVE?
                </h2>
                <div className="grid gap-4 text-left">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <p className="text-purple-100">
                      Plataforma de evolução estética consciente e realista
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <p className="text-purple-100">
                      Sem julgamentos, sem comparações, sem promessas irreais
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <p className="text-purple-100">
                      Foco em hábitos sustentáveis e progresso real
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Button
              onClick={() => setStep("path")}
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg px-8 py-6 rounded-xl"
            >
              Começar minha evolução
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            <p className="text-sm text-purple-300">
              Não medimos beleza. Entregamos clareza, direção e evolução.
            </p>
          </div>
        </div>
      )}

      {/* Path Selection */}
      {step === "path" && (
        <PathSelection onSelect={handlePathSelect} onBack={handleRestart} />
      )}

      {/* Quiz */}
      {step === "quiz" && selectedPath && (
        <Quiz
          path={selectedPath}
          onComplete={handleQuizComplete}
          onBack={() => setStep("path")}
        />
      )}

      {/* Photo Upload */}
      {step === "photo" && (
        <PhotoUpload
          onContinue={handlePhotoComplete}
          onBack={() => setStep("quiz")}
        />
      )}

      {/* Analysis */}
      {step === "analysis" && selectedPath && (
        <Analysis
          path={selectedPath}
          answers={quizAnswers}
          photoUrl={photoUrl}
          onViewPremium={handleViewPremium}
          onRestart={handleRestart}
        />
      )}

      {/* Premium Preview */}
      {step === "premium" && selectedPath && (
        <PremiumPreview
          path={selectedPath}
          onBack={() => setStep("analysis")}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
