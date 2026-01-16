"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface QuizProps {
  path: "men" | "care";
  onComplete: (answers: Record<string, string>) => void;
  onBack: () => void;
}

const quizQuestions = {
  men: [
    {
      id: "goal",
      question: "Qual é seu principal objetivo estético?",
      options: [
        "Melhorar presença e confiança visual",
        "Definir um estilo pessoal claro",
        "Organizar rotina de autocuidado",
        "Refinar aparência geral"
      ]
    },
    {
      id: "routine",
      question: "Como é sua rotina atual de cuidados?",
      options: [
        "Não tenho rotina definida",
        "Básica (banho e higiene)",
        "Intermediária (skincare básico)",
        "Avançada (rotina completa)"
      ]
    },
    {
      id: "style",
      question: "Como você descreveria seu estilo atual?",
      options: [
        "Não tenho estilo definido",
        "Casual e confortável",
        "Clássico e atemporal",
        "Moderno e ousado"
      ]
    },
    {
      id: "hair",
      question: "Qual sua situação com cabelo e barba?",
      options: [
        "Não tenho rotina de corte/barba",
        "Corto quando lembro",
        "Tenho rotina mas sem estratégia",
        "Tenho estilo definido"
      ]
    },
    {
      id: "commitment",
      question: "Quanto tempo pode dedicar diariamente?",
      options: [
        "5-10 minutos",
        "10-20 minutos",
        "20-30 minutos",
        "Mais de 30 minutos"
      ]
    }
  ],
  care: [
    {
      id: "goal",
      question: "Qual é seu principal objetivo estético?",
      options: [
        "Criar rotina de autocuidado sustentável",
        "Melhorar confiança e bem-estar",
        "Definir estilo pessoal",
        "Organizar cuidados com a pele"
      ]
    },
    {
      id: "skincare",
      question: "Como é sua rotina de skincare atual?",
      options: [
        "Não tenho rotina",
        "Básica (limpeza)",
        "Intermediária (limpeza + hidratação)",
        "Completa (múltiplos passos)"
      ]
    },
    {
      id: "style",
      question: "Como você se sente com seu estilo pessoal?",
      options: [
        "Não tenho estilo definido",
        "Confortável mas sem identidade",
        "Tenho preferências mas insegura",
        "Confiante com meu estilo"
      ]
    },
    {
      id: "selfcare",
      question: "Com que frequência pratica autocuidado?",
      options: [
        "Raramente ou nunca",
        "Quando lembro",
        "Algumas vezes por semana",
        "Rotina estabelecida"
      ]
    },
    {
      id: "commitment",
      question: "Quanto tempo pode dedicar diariamente?",
      options: [
        "5-10 minutos",
        "10-20 minutos",
        "20-30 minutos",
        "Mais de 30 minutos"
      ]
    }
  ]
};

export default function Quiz({ path, onComplete, onBack }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedOption, setSelectedOption] = useState<string>("");

  const questions = quizQuestions[path];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleNext = () => {
    if (!selectedOption) return;

    const newAnswers = {
      ...answers,
      [questions[currentQuestion].id]: selectedOption
    };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption("");
    } else {
      onComplete(newAnswers);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[questions[currentQuestion - 1].id] || "");
    } else {
      onBack();
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8">
        <div className="space-y-4">
          <Button
            onClick={handleBack}
            variant="ghost"
            className="text-purple-200 hover:text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-purple-200">
              <span>Pergunta {currentQuestion + 1} de {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        <Card className="p-8 bg-white/10 backdrop-blur-sm border-white/20">
          <div className="space-y-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {questions[currentQuestion].question}
            </h2>

            <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      selectedOption === option
                        ? "border-purple-400 bg-purple-500/20"
                        : "border-white/20 hover:border-white/40 bg-white/5"
                    }`}
                    onClick={() => setSelectedOption(option)}
                  >
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label
                      htmlFor={`option-${index}`}
                      className="text-white cursor-pointer flex-1"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>
        </Card>

        <Button
          onClick={handleNext}
          disabled={!selectedOption}
          size="lg"
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white disabled:opacity-50"
        >
          {currentQuestion < questions.length - 1 ? "Próxima" : "Ver resultado"}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}
