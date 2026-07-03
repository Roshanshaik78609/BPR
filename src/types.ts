/**
 * Type declarations for the BPR Banking System applet.
 */

export interface ProcessStep {
  id: number;
  title: string;
  department: string;
  timeSpent: string; // text representation (e.g., "45 mins", "24 hours")
  timeInMinutes: number; // numerical representation for calculations
  costEstimate: number; // in USD
  isManual: boolean;
  description: string;
  paperworkRequired: boolean;
  duplicateDataEntry: boolean;
  iconName: string;
}

export interface Bottleneck {
  id: string;
  stepName: string;
  symptom: string;
  rootCause: string;
  bprImpact: string;
  severity: "High" | "Medium";
}

export interface ComparisonRow {
  parameter: string;
  beforeState: string;
  afterState: string;
  improvement: string;
  isPositive: boolean;
  metricType: "time" | "cost" | "quality" | "customer";
}

export interface KPI {
  title: string;
  valueBefore: string;
  valueAfter: string;
  percentageChange: string;
  isPositive: boolean;
  description: string;
}

export interface DocSection {
  id: string;
  title: string;
  paragraphs: string[];
  subsections?: { subtitle: string; points: string[] }[];
}
