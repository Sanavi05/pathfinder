export interface ProfileAuditBlindspot {
  category: string;
  finding: string;
  fix: string;
}

export interface TimelinePhase {
  phase: string;
  deadline: string;
  action: string;
}

export interface AnalysisResult {
  verdict: {
    recommendedPath: "WORKFORCE" | "MS_DIRECT";
    rationaleBrief: string;
  };
  financials: {
    workforce: {
      year1Salary: number;
      year3CumulativeEarnings: number;
    };
    msPath: {
      estimatedTuitionTotal: number;
      potentialScholarshipOdds: "HIGH" | "MEDIUM" | "LOW";
      breakEvenMonths: number;
    };
  };
  profileAudit: {
    overallScore: number;
    blindspots: ProfileAuditBlindspot[];
    sopFeedback: string;
  };
  timeline: TimelinePhase[];
  universityMatches: {
    name: string;
    link: string;
    matchReason: string;
  }[];
  scholarships: {
    name: string;
    amount: string;
    link: string;
  }[];
}
