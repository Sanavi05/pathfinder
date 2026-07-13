"use client";

import { AnalysisResult } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ChevronRight } from "lucide-react";

interface SmartTimelineProps {
  timeline: AnalysisResult["timeline"];
}

export function SmartTimeline({ timeline }: SmartTimelineProps) {
  return (
    <div className="space-y-6 pt-4">
      <div className="relative border-l border-white/20 ml-4 md:ml-6 space-y-8 pb-4">
        {timeline.map((step, index) => (
          <div key={index} className="relative pl-8 md:pl-10">
            {/* Timeline Node Icon */}
            <div className="absolute -left-[18px] bg-[#0B0F19] p-1 rounded-full border-2 border-[#6366F1]">
              <Calendar className="w-5 h-5 text-[#6366F1]" />
            </div>
            
            <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
              <CardContent className="p-4 sm:p-5 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#10B981]">
                    {step.deadline}
                  </div>
                  <h4 className="text-lg font-bold text-white">
                    {step.phase}
                  </h4>
                  <p className="text-foreground/80 text-sm mt-2 leading-relaxed">
                    {step.action}
                  </p>
                </div>
                <div className="hidden md:flex shrink-0">
                  <ChevronRight className="w-6 h-6 text-muted-foreground opacity-50" />
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
