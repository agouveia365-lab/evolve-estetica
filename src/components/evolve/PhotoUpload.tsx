"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Upload, X, ArrowRight, AlertCircle, Shield } from "lucide-react";
import Image from "next/image";

interface PhotoUploadProps {
  onContinue: (photoUrl: string | null) => void;
  onBack: () => void;
}

export default function PhotoUpload({ onContinue, onBack }: PhotoUploadProps) {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhotoUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const removePhoto = () => {
    setPhotoUrl(null);
  };

  const handleContinue = () => {
    onContinue(photoUrl);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 py-12">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl">
              <Camera className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Adicionar Foto (Opcional)
          </h2>
          <p className="text-xl text-purple-200">
            A foto ajuda a tornar sua análise mais personalizada
          </p>
        </div>

        <Card className="p-8 bg-white/10 backdrop-blur-sm border-white/20">
          <div className="space-y-6">
            {/* Upload Area */}
            {!photoUrl ? (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                  isDragging
                    ? "border-purple-400 bg-purple-500/20"
                    : "border-white/30 hover:border-white/50"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <Upload className="w-16 h-16 text-purple-300" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-white text-lg font-semibold">
                      Arraste sua foto aqui
                    </p>
                    <p className="text-purple-200">ou</p>
                  </div>
                  <label htmlFor="photo-input">
                    <Button
                      type="button"
                      onClick={() => document.getElementById("photo-input")?.click()}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                    >
                      Selecionar arquivo
                    </Button>
                  </label>
                  <input
                    id="photo-input"
                    type="file"
                    accept="image/*"
                    onChange={handleInputChange}
                    className="hidden"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-xl overflow-hidden">
                  <Image
                    src={photoUrl}
                    alt="Foto enviada"
                    width={600}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                  <button
                    onClick={removePhoto}
                    className="absolute top-4 right-4 p-2 bg-red-500 hover:bg-red-600 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
                <p className="text-center text-green-400 font-semibold">
                  ✓ Foto adicionada com sucesso
                </p>
              </div>
            )}

            {/* Instructions */}
            <div className="space-y-4 pt-4 border-t border-white/20">
              <h3 className="text-white font-semibold text-lg">
                Instruções para melhor resultado:
              </h3>
              <div className="grid gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-purple-100">Iluminação natural</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-purple-100">Sem filtros</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-purple-100">Expressão neutra</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-purple-100">Rosto visível</p>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <Card className="p-4 bg-amber-500/20 border-amber-400/30">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-300 mt-0.5 flex-shrink-0" />
                <p className="text-amber-100 text-sm">
                  A foto ajuda a tornar sua análise mais personalizada.
                  A avaliação é orientativa e não médica.
                </p>
              </div>
            </Card>

            {/* AVISO DE PRIVACIDADE (OBRIGATÓRIO) */}
            <Card className="p-4 bg-blue-500/20 border-blue-400/30">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-blue-300 mt-0.5 flex-shrink-0" />
                <div className="space-y-2">
                  <p className="text-blue-100 text-sm font-semibold">
                    Privacidade e Segurança
                  </p>
                  <p className="text-blue-100 text-sm">
                    A imagem enviada é utilizada exclusivamente para gerar uma análise estética orientativa, 
                    com finalidade educativa. A foto não é pública, não é compartilhada e pode ser removida 
                    a qualquer momento.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={onBack}
            variant="outline"
            size="lg"
            className="flex-1 border-white/20 text-white hover:bg-white/10"
          >
            Voltar
          </Button>
          <Button
            onClick={handleContinue}
            size="lg"
            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
          >
            {photoUrl ? "Continuar com foto" : "Pular esta etapa"}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        <p className="text-center text-sm text-purple-300">
          Você pode pular esta etapa. A análise funcionará perfeitamente apenas com suas respostas.
        </p>
      </div>
    </div>
  );
}
