"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";

interface InputFormProps {
  onSubmit: (data: { gpa: string; budget: string; targetField: string; sop: string }) => void;
  isLoading: boolean;
}

export function InputForm({ onSubmit, isLoading }: InputFormProps) {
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
              <label className="text-sm font-medium text-foreground/80">SOP / Resume Dump</label>
              <Textarea
                name="sop"
                placeholder="Paste your Statement of Purpose or resume contents here..."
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
