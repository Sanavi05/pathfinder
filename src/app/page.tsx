"use client";

import { useState } from "react";
import { InputForm } from "@/components/InputForm";
import { DashboardView } from "@/components/DashboardView";
import { AnalysisResult } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "lucide-react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (formData: { gpa: string; budget: string; targetField: string; sop: string }) => {
    setIsLoading(true);
    setAnalysisData(null);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to analyze profile");
      }

      const data = await response.json();
      setAnalysisData(data);
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        setErrorMsg(error.message);
      } else {
        setErrorMsg(String(error));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0B0F19] text-white p-6 md:p-12 font-sans selection:bg-[#6366F1]/30">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <header className="flex flex-col items-center justify-center text-center space-y-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center p-4 bg-[#6366F1]/10 rounded-2xl mb-4"
          >
            <Navigation className="w-10 h-10 text-[#6366F1]" />
          </motion.div>
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
          >
            Pathfinder <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#10B981]">AI</span>
          </motion.h1>
          <motion.p
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl"
          >
            The premium AI career strategist for engineering students. Make data-driven decisions on whether to enter the workforce or pursue a Master&apos;s degree.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form */}
          <div className="xl:col-span-4 sticky top-12">
            <InputForm onSubmit={handleSubmit} isLoading={isLoading} />
            {errorMsg && (
              <div className="mt-4 p-4 rounded-lg bg-destructive/20 border border-destructive/50 text-destructive-foreground">
                <p className="text-sm font-semibold text-destructive">{errorMsg}</p>
              </div>
            )}
          </div>

          {/* Right Column: Results & Loading State */}
          <div className="xl:col-span-8 min-h-[500px]">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full min-h-[400px] flex flex-col items-center justify-center space-y-8"
                >
                  {/* Glowing Orb Animation */}
                  <div className="relative w-32 h-32">
                    <div className="absolute inset-0 rounded-full bg-[#6366F1]/20 blur-xl animate-pulse"></div>
                    <div className="absolute inset-2 rounded-full bg-[#10B981]/30 blur-lg animate-pulse delay-75"></div>
                    <div className="absolute inset-4 rounded-full border border-white/20 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                      <Navigation className="w-8 h-8 text-white animate-spin" style={{ animationDuration: "3s" }} />
                    </div>
                  </div>
                  <h3 className="text-xl font-medium text-foreground animate-pulse">
                    Synthesizing Career Trajectories...
                  </h3>
                </motion.div>
              ) : analysisData ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <DashboardView data={analysisData} />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-2xl bg-white/5"
                >
                  <Navigation className="w-12 h-12 text-muted-foreground/30 mb-4" />
                  <p className="text-muted-foreground">
                    Awaiting profile submission...
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
