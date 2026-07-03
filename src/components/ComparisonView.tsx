import React, { useState } from "react";
import { comparisonMatrix } from "../data/bprData";
import { Scale, Calculator, ArrowRight, Check, CheckSquare, Sparkles, Shield, Users, DollarSign, Clock } from "lucide-react";

export default function ComparisonView() {
  // Calculator state
  const [monthlyVolume, setMonthlyVolume] = useState<number>(5000);
  const [hourlyWage, setHourlyWage] = useState<number>(30);

  // Constants based on our BPR baseline metrics
  const beforeCost = 45.00;
  const afterCost = 2.50;
  const costSavingsPerAccount = beforeCost - afterCost;

  // Traditional manual labor minutes per account (Sum of active times + wait times in steps 1 to 9 is heavy, but let's count active touch minutes: ~3.5 hours = 210 mins of touch labor)
  const beforeTouchMinutes = 210; 
  const afterTouchMinutes = 4; // Digital flow runs completely automatically, with ~4 minutes client screen time
  const laborMinutesSavedPerAccount = beforeTouchMinutes - afterTouchMinutes;

  // Calculations
  const monthlyCostSavings = monthlyVolume * costSavingsPerAccount;
  const annualCostSavings = monthlyCostSavings * 12;

  const monthlyMinutesSaved = monthlyVolume * laborMinutesSavedPerAccount;
  const monthlyHoursSaved = monthlyMinutesSaved / 60;
  
  // FTE saved (assuming 160 working hours per month per employee)
  const fteSaved = monthlyHoursSaved / 160;

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(num);
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(num);
  };

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 border border-blue-200">
          <Scale className="h-3.5 w-3.5 text-blue-600" />
          Quantifying the Transformation
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Side-by-Side BPR Comparison
        </h1>
        <p className="text-sm text-slate-500 max-w-2xl">
          BPR is validated by empirical results. Observe how rebuilding the workflow from a "clean slate" replaces manual administrative layers with encrypted microservice APIs.
        </p>
      </div>

      {/* Comparison Grid Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-sm font-bold tracking-wider uppercase font-mono">Process Transition Matrix</h2>
            <p className="text-xs text-slate-400">Comparing manual baseline metrics against reengineered digital endpoints</p>
          </div>
          <span className="bg-blue-600/20 text-blue-300 rounded-full px-3 py-1 text-[10px] font-mono border border-blue-500/20 font-semibold">
            TRANSITION AUDIT
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/70 border-b border-slate-200 text-xs font-bold text-slate-600 font-mono">
                <th className="p-4 pl-6">Core Parameter</th>
                <th className="p-4">As-Is Traditional State</th>
                <th className="p-4">To-Be Reengineered State</th>
                <th className="p-4 pr-6 text-right text-blue-600">Performance Leap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs md:text-sm">
              {comparisonMatrix.map((row, idx) => {
                let badgeColor = "bg-slate-50 text-slate-600";
                if (row.metricType === "time") badgeColor = "bg-amber-50 text-amber-700 border border-amber-100";
                if (row.metricType === "cost") badgeColor = "bg-blue-50 text-blue-700 border border-blue-100";
                if (row.metricType === "quality") badgeColor = "bg-emerald-50 text-emerald-700 border border-emerald-100";
                if (row.metricType === "customer") badgeColor = "bg-purple-50 text-purple-700 border border-purple-100";

                return (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 pl-6 font-bold text-slate-900">{row.parameter}</td>
                    <td className="p-4 text-slate-600 font-mono text-xs">{row.beforeState}</td>
                    <td className="p-4 text-emerald-700 font-semibold font-mono text-xs flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 stroke-[3] text-emerald-600" />
                      {row.afterState}
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${badgeColor}`}>
                        {row.improvement}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ROI Calculator Section */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="p-2.5 rounded-lg bg-blue-100 text-blue-600">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Reengineering ROI Projections</h2>
            <p className="text-xs text-slate-500">Calculate simulated annual cost savings and efficiency recovery for your commercial bank.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4 p-4 rounded-lg border border-slate-100 bg-slate-50/50">
              <h3 className="text-xs font-bold font-mono uppercase text-slate-500">Calculator Parameters</h3>
              
              {/* Parameter 1: Monthly Account Volume */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-semibold text-slate-700">Monthly Account Volume</label>
                  <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                    {formatNumber(monthlyVolume)} Accounts
                  </span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="25000"
                  step="100"
                  value={monthlyVolume}
                  onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>100</span>
                  <span>12,500</span>
                  <span>25,000</span>
                </div>
              </div>

              {/* Parameter 2: Hourly Labor Wage */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-semibold text-slate-700">FTE Hourly Labor Rate (USD)</label>
                  <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                    ${hourlyWage}/hour
                  </span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="80"
                  step="1"
                  value={hourlyWage}
                  onChange={(e) => setHourlyWage(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>$15</span>
                  <span>$47</span>
                  <span>$80</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-amber-50/60 rounded-lg border border-amber-100 text-xs text-amber-800 space-y-1.5 leading-relaxed">
              <div className="flex gap-1.5 items-center font-bold">
                <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />
                <span>BPR Scaling Model Assumption</span>
              </div>
              <p>
                Savings are modeled on active touch-labor reduction (slashing manual processing steps from **{beforeTouchMinutes} touch minutes** of dual-custody clerk reviews down to **{afterTouchMinutes} minutes** of mobile digital capture).
              </p>
            </div>
          </div>

          {/* Results dashboard display */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* KPI Card 1: Monthly Cost Savings */}
            <div className="bg-slate-900 text-white p-5 rounded-lg border border-slate-800 flex flex-col justify-between h-36">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-blue-400 uppercase font-semibold">Monthly Expense Saved</span>
                <DollarSign className="h-4 w-4 text-blue-400" />
              </div>
              <div>
                <span className="block text-2xl font-extrabold font-mono text-emerald-400">{formatCurrency(monthlyCostSavings)}</span>
                <span className="text-[10px] text-slate-400 font-medium block mt-0.5">at {formatNumber(monthlyVolume)} accounts/month</span>
              </div>
            </div>

            {/* KPI Card 2: Annual Cost Savings */}
            <div className="bg-slate-950 text-white p-5 rounded-lg border border-slate-900 flex flex-col justify-between h-36 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 -mr-6 -mb-6 h-20 w-20 rounded-full bg-blue-600/10 blur-xl"></div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-blue-400 uppercase font-semibold">Annual Projected ROI</span>
                <Sparkles className="h-4 w-4 text-amber-400" />
              </div>
              <div>
                <span className="block text-3xl font-black font-mono text-amber-400">{formatCurrency(annualCostSavings)}</span>
                <span className="text-[10px] text-slate-400 font-medium block mt-0.5">Annualized operating savings</span>
              </div>
            </div>

            {/* KPI Card 3: Hours Saved */}
            <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 flex flex-col justify-between h-36">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-semibold">Monthly Core Hours Recovered</span>
                <Clock className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <span className="block text-2xl font-extrabold font-mono text-slate-900">{formatNumber(monthlyHoursSaved)} Hours</span>
                <span className="text-[10px] text-slate-500 font-medium block mt-0.5">Equivalent to {formatNumber(monthlyHoursSaved / 8)} standard working days</span>
              </div>
            </div>

            {/* KPI Card 4: FTE Staff Capacity */}
            <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 flex flex-col justify-between h-36">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-semibold">FTE Capacity Recovered</span>
                <Users className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <span className="block text-2xl font-extrabold font-mono text-slate-900">{fteSaved.toFixed(1)} FTEs</span>
                <span className="text-[10px] text-slate-500 font-medium block mt-0.5">Staff hours freed for wealth advisory roles</span>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
