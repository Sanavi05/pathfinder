"use client";

import { AnalysisResult } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, FileText, Search } from "lucide-react";

interface DocumentAuditProps {
  audit: AnalysisResult["profileAudit"];
}

export function DocumentAudit({ audit }: DocumentAuditProps) {
  // Determine color based on score
  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-[#10B981]"; // Emerald
    if (score >= 60) return "bg-yellow-500";
    return "bg-destructive";
  };

  const scoreColor = getScoreColor(audit.overallScore);

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card className="bg-white/5 border-white/10">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Search className="w-5 h-5 text-muted-foreground" />
              Overall Profile Competitiveness
            </h3>
            <span className="text-2xl font-bold">{audit.overallScore}/100</span>
          </div>
          <div className="relative w-full h-4 bg-white/10 rounded-full overflow-hidden">
            <div 
              className={`absolute top-0 left-0 h-full transition-all duration-1000 ease-out ${scoreColor}`}
              style={{ width: `${audit.overallScore}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Blindspots */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
          Critical Blindspots
        </h4>
        {audit.blindspots.map((spot, idx) => (
          <Card key={idx} className="bg-destructive/10 border-destructive/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-destructive" />
            <CardContent className="p-4 sm:p-6">
              <div className="flex gap-4">
                <AlertCircle className="w-6 h-6 text-destructive shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-lg text-white mb-1">
                    {spot.category}: {spot.finding}
                  </h5>
                  <div className="flex items-start gap-2 mt-3 text-sm text-muted-foreground bg-black/20 p-3 rounded-md">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <p><strong className="text-foreground">Tactical Fix:</strong> {spot.fix}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* SOP Feedback */}
      <Card className="bg-white/5 border-white/10">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2 text-white">
            <FileText className="w-5 h-5 text-[#6366F1]" />
            SOP Narrative Feedback
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/80 leading-relaxed">
            {audit.sopFeedback}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
