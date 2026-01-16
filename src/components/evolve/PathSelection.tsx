"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Heart, ArrowLeft } from "lucide-react";

interface PathSelectionProps {
  onSelect: (path: "men" | "care") => void;
  onBack: () => void;
}

export default function PathSelection({ onSelect, onBack }: PathSelectionProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8">
        <Button
          onClick={onBack}
          variant="ghost"
          className="text-purple-200 hover:text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>

        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Como você quer evoluir sua aparência?
          </h2>
          <p className="text-xl text-purple-200">
            Escolha o caminho que melhor se adapta a você
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* EVOLVE Men */}
          <Card
            onClick={() => onSelect("men")}
            className="p-8 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border-blue-400/30 hover:border-blue-400/60 transition-all cursor-pointer group hover:scale-105"
          >
            <div className="space-y-6">
              <div className="flex justify-center">
                <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl group-hover:scale-110 transition-transform">
                  <User className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="text-center space-y-3">
                <h3 className="text-3xl font-bold text-white">EVOLVE Men</h3>
                <p className="text-blue-200">
                  Evolução estética masculina focada em presença, estilo e autocuidado prático
                </p>
              </div>
              <div className="space-y-2 text-sm text-blue-100">
                <p>✓ Corte e barba estratégicos</p>
                <p>✓ Estilo pessoal e presença</p>
                <p>✓ Skincare masculino simples</p>
                <p>✓ Postura e linguagem corporal</p>
              </div>
            </div>
          </Card>

          {/* EVOLVE Care */}
          <Card
            onClick={() => onSelect("care")}
            className="p-8 bg-gradient-to-br from-pink-500/20 to-purple-500/20 backdrop-blur-sm border-pink-400/30 hover:border-pink-400/60 transition-all cursor-pointer group hover:scale-105"
          >
            <div className="space-y-6">
              <div className="flex justify-center">
                <div className="p-4 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl group-hover:scale-110 transition-transform">
                  <Heart className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="text-center space-y-3">
                <h3 className="text-3xl font-bold text-white">EVOLVE Care</h3>
                <p className="text-pink-200">
                  Evolução estética feminina com foco em autocuidado, bem-estar e confiança
                </p>
              </div>
              <div className="space-y-2 text-sm text-pink-100">
                <p>✓ Rotina de skincare personalizada</p>
                <p>✓ Estilo e harmonia pessoal</p>
                <p>✓ Autocuidado sustentável</p>
                <p>✓ Confiança e presença</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
