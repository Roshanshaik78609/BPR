import React from "react";
import { dashboardKPIs } from "../data/bprData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";
import { Gauge, Clock, Coins, Users, ShieldAlert, CheckSquare, Sparkles } from "lucide-react";

export default function DashboardView() {
  
  // Data for Chart 1: Cost Comparison
  const costData = [
    { name: "As-Is Traditional", value: 45.00, color: "#ef4444" },
    { name: "To-Be Reengineered", value: 2.50, color: "#10b981" }
  ];

  // Data for Chart 2: Process Steps
  const stepsData = [
    { name: "As-Is Traditional", value: 10, color: "#f59e0b" },
    { name: "To-Be Reengineered", value: 3, color: "#10b981" }
  ];

  // Data for Chart 3: Cycle Time in Hours
  const timeData = [
    { name: "As-Is Traditional", value: 168, color: "#ef4444" }, // 7 days = 168 hours
    { name: "To-Be Reengineered", value: 0.06, color: "#10b981" } // 4 mins = 0.066 hours
  ];

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200">
          <Gauge className="h-3.5 w-3.5 text-indigo-600" />
          Quantified BPR Dashboard
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Improvement Metrics & KPIs
        </h1>
        <p className="text-sm text-slate-500 max-w-2xl">
          Empirical measurements highlighting the efficiency gains of the redesigned system. 
          BPR achieves breakthroughs across cycle time, cost overhead, and customer delight.
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardKPIs.map((kpi, idx) => {
          return (
            <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-3xs flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-semibold block">{kpi.title}</span>
                <p className="text-[11px] text-slate-500 leading-snug">{kpi.description}</p>
              </div>
              <div className="flex items-baseline justify-between border-t border-slate-100 pt-3.5">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-slate-400 line-through font-mono block">Before: {kpi.valueBefore}</span>
                  <span className="text-base font-extrabold text-slate-900 font-mono">After: {kpi.valueAfter}</span>
                </div>
                <span className="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-extrabold font-mono border border-emerald-200">
                  {kpi.percentageChange}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Cost Comparison */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Coins className="h-4 w-4 text-blue-600" />
              Onboarding Operational Cost ($)
            </h3>
            <p className="text-xs text-slate-400">Comparing average direct operational cost accrued per onboarding dossier.</p>
          </div>
          <div className="h-64 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costData} margin={{ top: 10, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} unit="$" />
                <Tooltip 
                  formatter={(value: any) => [`$${Number(value).toFixed(2)}`, "Direct Cost"]}
                  contentStyle={{ backgroundColor: "#0f172a", borderRadius: "8px", border: "none", color: "#fff", fontSize: "11px" }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={45}>
                  {costData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="border-t border-slate-100 pt-3.5 text-xs text-center font-mono text-emerald-600 font-bold">
            ✔ 94.4% Direct Cost Savings Achieved
          </div>
        </div>

        {/* Chart 2: Process Steps */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CheckSquare className="h-4 w-4 text-amber-500" />
              Organizational Process Steps (Total)
            </h3>
            <p className="text-xs text-slate-400">Total number of departmental touchpoints and sign-off desks.</p>
          </div>
          <div className="h-64 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stepsData} margin={{ top: 10, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip 
                  formatter={(value: any) => [value, "Total Steps"]}
                  contentStyle={{ backgroundColor: "#0f172a", borderRadius: "8px", border: "none", color: "#fff", fontSize: "11px" }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={45}>
                  {stepsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="border-t border-slate-100 pt-3.5 text-xs text-center font-mono text-amber-600 font-bold">
            ✔ 70% Elimination of Redundant Tasks
          </div>
        </div>

      </div>

      {/* Secondary Dashboard indicators: Satisfaction and Paperless Meter */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-100/60 p-6 rounded-xl border border-slate-200/55">
        
        {/* Customer Satisfaction Progress Cards */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-3xs space-y-5">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">Onboarding Satisfaction Gauge (CSAT)</h4>
            <p className="text-xs text-slate-400">CSAT indicators measured during physical vs. digital onboarding experiences.</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-red-600 font-bold">Traditional "As-Is" CSAT</span>
                <span>42%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-red-500 h-full rounded-full transition-all duration-500" style={{ width: "42%" }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-emerald-600 font-bold">Reengineered "To-Be" CSAT</span>
                <span>94%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: "94%" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Paperless Meter Card */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-3xs space-y-5 flex flex-col justify-between">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">Dossier Paperwork Footprint</h4>
            <p className="text-xs text-slate-400">Total paper usage, photocopying, scanning, and physical warehousing required.</p>
          </div>

          <div className="flex gap-4 items-center">
            <div className="relative shrink-0 flex items-center justify-center">
              {/* Simple CSS Circular indicator */}
              <svg className="w-16 h-16 transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="#f1f5f9" strokeWidth="6" fill="transparent" />
                <circle cx="32" cy="32" r="28" stroke="#10b981" strokeWidth="6" fill="transparent" strokeDasharray="175" strokeDashoffset="175" className="transition-all duration-1000" style={{ strokeDashoffset: 0 }} />
              </svg>
              <span className="absolute text-[10px] font-black text-emerald-600 font-mono">100%</span>
            </div>
            
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-900">Green Operational Status: Paperless</span>
              <p className="text-xs text-slate-500 leading-relaxed">
                By routing credentials directly through secure cloud databases and customer email, the reengineered banking process eliminates 100% of physical file waste.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
