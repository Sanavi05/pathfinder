"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Loader2, Sparkles, FileUp } from "lucide-react";

interface InputFormProps {
  onSubmit: (data: { gpa: string; budget: string; targetField: string; sop: string }) => void;
  isLoading: boolean;
}

export function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const [isParsing, setIsParsing] = useState(false);
  const [formData, setFormData] = useState({
    gpa: "",
    budget: "",
    targetField: "",
    sop: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a valid PDF file.");
      return;
    }

    setIsParsing(true);
    try {
      const data = new FormData();
      data.append("file", file);

      const response = await fetch("/api/parse-pdf", {
        method: "POST",
        body: data,
      });

      if (!response.ok) {
        throw new Error("Failed to parse PDF");
      }

      const result = await response.json();
      if (result.text) {
        setFormData((prev) => ({
          ...prev,
          sop: prev.sop ? prev.sop + "\n\n--- Extracted from PDF ---\n\n" + result.text : result.text,
        }));
      }
    } catch (error) {
      console.error(error);
      alert("Failed to parse PDF. Please copy and paste the text manually.");
    } finally {
      setIsParsing(false);
      // Reset input so the same file can be uploaded again if needed
      e.target.value = '';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            Profile Analyzer
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter your academic and professional details for a data-driven career trajectory analysis.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Current CGPA</label>
                <Input
                  name="gpa"
                  placeholder="e.g. 8.5/10.0"
                  value={formData.gpa}
                  onChange={handleChange}
                  required
                  className="bg-white/5 border-white/10 focus:border-primary/50 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80">Available Budget (₹)</label>
                <Input
                  name="budget"
                  type="number"
                  placeholder="e.g. 1500000"
                  value={formData.budget}
                  onChange={handleChange}
                  required
                  className="bg-white/5 border-white/10 focus:border-primary/50 transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/80">Target Field</label>
              <Input
                name="targetField"
                placeholder="e.g. Artificial Intelligence, Robotics, Data Science"
                value={formData.targetField}
                onChange={handleChange}
                required
                className="bg-white/5 border-white/10 focus:border-primary/50 transition-colors"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground/80">SOP / Resume Dump</label>
                <div>
                  <input
                    type="file"
                    accept="application/pdf"
                    id="pdf-upload"
                    className="hidden"
                    onChange={handleFileUpload}
                    disabled={isParsing}
                  />
                  <label
                    htmlFor="pdf-upload"
                    className={`cursor-pointer flex items-center gap-1 text-xs font-medium bg-[#6366F1]/20 text-[#6366F1] px-3 py-1.5 rounded-md hover:bg-[#6366F1]/30 transition-colors ${isParsing ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {isParsing ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileUp className="w-4 h-4" />}
                    {isParsing ? 'Extracting...' : 'Upload PDF'}
                  </label>
                </div>
              </div>
              <Textarea
                name="sop"
                placeholder="Paste your Statement of Purpose or resume contents here, or upload a PDF above..."
                value={formData.sop}
                onChange={handleChange}
                required
                className="min-h-[150px] bg-white/5 border-white/10 focus:border-primary/50 transition-colors resize-none"
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-white font-semibold h-12 text-lg shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing Trajectory...
                </>
              ) : (
                "Generate Trajectory Report"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
