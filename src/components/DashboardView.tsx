"use client";

import { AnalysisResult } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, TrendingUp, IndianRupee, Target, Clock } from "lucide-react";
import { DocumentAudit } from "@/components/DocumentAudit";
import { SmartTimeline } from "@/components/SmartTimeline";

interface DashboardViewProps {
  data: AnalysisResult;
}

export function DashboardView({ data }: DashboardViewProps) {
  const isMsRecommended = data.verdict.recommendedPath === "MS_DIRECT";
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Verdict Section */}
      <motion.div variants={itemVariants}>
        <Card className="bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden relative">
          <div className={`absolute top-0 left-0 w-1 h-full ${isMsRecommended ? 'bg-[#10B981]' : 'bg-[#6366F1]'}`} />
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              {isMsRecommended ? (
                <div className="p-2 bg-[#10B981]/20 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-[#10B981]" />
                </div>
              ) : (
                <div className="p-2 bg-[#6366F1]/20 rounded-lg">
                  <Briefcase className="w-6 h-6 text-[#6366F1]" />
                </div>
              )}
              <div>
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Recommended Path
                </CardTitle>
                <div className="text-3xl font-bold mt-1 text-white">
                  {isMsRecommended ? "Pursue MS Degree" : "Enter Workforce"}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-foreground/80 leading-relaxed border-l-2 border-white/10 pl-4 italic">
              &quot;{data.verdict.rationaleBrief}&quot;
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Financials Section */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-white/5 backdrop-blur-md border border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#6366F1]">
              <Briefcase className="w-5 h-5" />
              Workforce Trajectory
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Year 1 Base Salary</div>
              <div className="text-2xl font-bold flex items-center">
                <IndianRupee className="w-5 h-5 text-[#10B981]" />
                {data.financials.workforce.year1Salary.toLocaleString('en-IN')}
              </div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Year 3 Cumulative Earnings</div>
              <div className="text-2xl font-bold flex items-center">
                <TrendingUp className="w-5 h-5 text-[#10B981] mr-1" />
                ₹{data.financials.workforce.year3CumulativeEarnings.toLocaleString('en-IN')}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 backdrop-blur-md border border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#10B981]">
              <GraduationCap className="w-5 h-5" />
              MS Degree Investment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Estimated Tuition Total</div>
              <div className="text-2xl font-bold text-white flex items-center">
                <IndianRupee className="w-5 h-5 text-destructive" />
                {data.financials.msPath.estimatedTuitionTotal.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Scholarship Odds</div>
                <div className="text-lg font-semibold text-white">
                  {data.financials.msPath.potentialScholarshipOdds}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground mb-1">Break-Even Point</div>
                <div className="text-lg font-bold text-[#10B981]">
                  {data.financials.msPath.breakEvenMonths} Months
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs Section for Audit and Timeline */}
      <motion.div variants={itemVariants}>
        <Tabs defaultValue="audit" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white/5 border border-white/10 rounded-lg p-1">
            <TabsTrigger value="audit" className="data-[state=active]:bg-[#6366F1] data-[state=active]:text-white transition-all rounded-md">
              <Target className="w-4 h-4 mr-2" />
              Profile Audit
            </TabsTrigger>
            <TabsTrigger value="timeline" className="data-[state=active]:bg-[#6366F1] data-[state=active]:text-white transition-all rounded-md">
              <Clock className="w-4 h-4 mr-2" />
              Action Timeline
            </TabsTrigger>
          </TabsList>
          
          <div className="mt-6">
            <TabsContent value="audit" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <DocumentAudit audit={data.profileAudit} />
            </TabsContent>
            <TabsContent value="timeline" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <SmartTimeline timeline={data.timeline} />
            </TabsContent>
          </div>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}
