import React, { useState, useEffect, useRef } from "react";
import { traditionalSteps, bottlenecks } from "../data/bprData";
import { Play, RotateCcw, AlertTriangle, HelpCircle, ShieldAlert, Clock, Coins, CheckCircle, FileText, Activity } from "lucide-react";

export default function ProcessAnalysisView() {
  const [activeStepId, setActiveStepId] = useState<number | null>(null);
  
  // Simulator State
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStepIndex, setSimStepIndex] = useState(-1);
  const [accMinutes, setAccMinutes] = useState(0);
  const [accCost, setAccCost] = useState(0);
  const simInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (simInterval.current) clearInterval(simInterval.current);
    };
  }, []);

  const startSimulation = () => {
    if (isSimulating) return;
    
    const firstStep = traditionalSteps && traditionalSteps[0];
    if (!firstStep) return;

    setIsSimulating(true);
    setSimStepIndex(0);
    setAccMinutes(firstStep.timeInMinutes || 0);
    setAccCost(firstStep.costEstimate || 0);
    setActiveStepId(firstStep.id);

    let nextIndex = 1;
    simInterval.current = setInterval(() => {
      if (traditionalSteps && nextIndex < traditionalSteps.length) {
        const nextStep = traditionalSteps[nextIndex];
        if (nextStep) {
          setSimStepIndex(nextIndex);
          setAccMinutes((prev) => prev + (nextStep.timeInMinutes || 0));
          setAccCost((prev) => prev + (nextStep.costEstimate || 0));
          setActiveStepId(nextStep.id);
        }
        nextIndex++;
      } else {
        setIsSimulating(false);
        if (simInterval.current) clearInterval(simInterval.current);
      }
    }, 1200);
  };

  const resetSimulation = () => {
    setIsSimulating(false);
    if (simInterval.current) clearInterval(simInterval.current);
    setSimStepIndex(-1);
    setAccMinutes(0);
    setAccCost(0);
    setActiveStepId(null);
  };

  const formatMinutesToWords = (totalMins: number) => {
    if (totalMins === 0) return "0 mins";
    const days = Math.floor(totalMins / 1440);
    const hours = Math.floor((totalMins % 1440) / 60);
    const mins = totalMins % 60;

    const parts = [];
    if (days > 0) parts.push(`${days} day${days > 1 ? "s" : ""}`);
    if (hours > 0) parts.push(`${hours} hr${hours > 1 ? "s" : ""}`);
    if (mins > 0 || parts.length === 0) parts.push(`${mins} min${mins > 1 ? "s" : ""}`);
    return parts.join(" ");
  };

  return (
    <div className="space-y-10">
      
      {/* Intro section */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 border border-amber-200">
          <AlertTriangle className="h-3.5 w-3.5" />
          Analyzing Legacy "As-Is" Workflow
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          The Traditional Banking Onboarding Audit
        </h1>
        <p className="text-sm text-slate-500 max-w-2xl">
          To reengineer a process, we must first document and critique its current baseline. 
          The legacy model is highly fragmented, requiring multiple hand-offs, heavy physical paperwork, and extensive waiting queues.
        </p>
      </div>

      {/* Simulator Panel */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Activity className="h-4 w-4 text-blue-600" />
              As-Is Process Flow Simulator
            </h2>
            <p className="text-xs text-slate-400">
              Run the simulator to follow an applicant file through sequential departmental desks. Observe how waiting queues dwarf active work time.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={startSimulation}
              disabled={isSimulating || simStepIndex >= traditionalSteps.length - 1}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer ${
                isSimulating 
                  ? "bg-slate-300 cursor-not-allowed" 
                  : "bg-blue-600 hover:bg-blue-500"
              }`}
            >
              <Play className="h-3.5 w-3.5" />
              {simStepIndex === traditionalSteps.length - 1 ? "Sim Completed" : "Run Flow Simulator"}
            </button>
            <button
              onClick={resetSimulation}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Live Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-slate-50 p-4 rounded-lg border border-slate-200/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-amber-100 text-amber-700">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider font-mono">Accumulated Cycle Time</span>
              <span className="text-base font-extrabold text-slate-900 font-mono">
                {formatMinutesToWords(accMinutes)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-amber-100 text-amber-700">
              <Coins className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider font-mono">Accumulated Labor Cost</span>
              <span className="text-base font-extrabold text-slate-900 font-mono">
                ${accCost.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-amber-100 text-amber-700">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider font-mono">Active Department</span>
              <span className="text-sm font-bold text-slate-900 truncate block max-w-56">
                {simStepIndex >= 0 && traditionalSteps[simStepIndex] ? traditionalSteps[simStepIndex].department : "Inactive / Idle"}
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Pipeline Steps */}
        <div className="overflow-x-auto pb-4 -mx-6 px-6 scrollbar-thin scrollbar-thumb-slate-200">
          <div className="flex gap-4 min-w-[1100px]">
            {traditionalSteps.map((step, idx) => {
              const isActive = idx === simStepIndex;
              const isCompleted = idx < simStepIndex;
              return (
                <div
                  key={step.id}
                  onClick={() => !isSimulating && setActiveStepId(step.id)}
                  className={`flex-1 p-3.5 rounded-lg border text-left transition-all duration-300 relative cursor-pointer ${
                    isActive 
                      ? "bg-amber-50/75 border-amber-500 shadow-md ring-2 ring-amber-100 scale-102" 
                      : isCompleted
                      ? "bg-slate-100/50 border-slate-200 opacity-60"
                      : activeStepId === step.id
                      ? "bg-white border-blue-600 ring-2 ring-blue-50"
                      : "bg-white border-slate-100 hover:border-slate-200"
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-mono text-slate-400 font-semibold uppercase">Step 0{step.id}</span>
                    {isCompleted ? (
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    ) : isActive ? (
                      <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
                    ) : null}
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 truncate block mb-1">{step.title}</h4>
                  <p className="text-[10px] text-slate-400 truncate">{step.department}</p>
                  
                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-between items-center text-[10px] font-mono">
                    <span className="text-amber-700 font-semibold">{step.timeSpent}</span>
                    <span className="text-slate-500">${step.costEstimate.toFixed(2)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Step Inspector Card */}
        {activeStepId !== null && (
          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row gap-5 items-start justify-between">
            {(() => {
              const step = traditionalSteps.find((s) => s.id === activeStepId);
              if (!step) return null;
              return (
                <>
                  <div className="space-y-2.5 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="rounded-md bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                        Step 0{step.id} Detail
                      </span>
                      <span className="text-xs font-semibold text-slate-400">|</span>
                      <span className="text-xs font-bold text-blue-600">{step.department}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">{step.description}</p>
                  </div>

                  <div className="grid grid-cols-2 md:flex md:flex-col gap-3 shrink-0 w-full md:w-auto p-4 bg-white rounded-lg border border-slate-200/40">
                    <div className="text-center md:text-left">
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">Department Lag</span>
                      <span className="text-sm font-bold text-amber-700 font-mono">{step.timeSpent}</span>
                    </div>
                    <div className="text-center md:text-left border-l md:border-l-0 md:border-t border-slate-100 pl-3 md:pl-0 md:pt-2">
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">Operational Cost</span>
                      <span className="text-sm font-bold text-slate-900 font-mono">${step.costEstimate.toFixed(2)}</span>
                    </div>
                    <div className="text-center md:text-left border-t border-slate-100 pt-2 col-span-2 md:col-span-1">
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">Characteristics</span>
                      <div className="flex flex-wrap gap-1.5 mt-1 justify-center md:justify-start">
                        {step.paperworkRequired && (
                          <span className="bg-red-50 text-red-600 border border-red-100 text-[9px] font-semibold px-1.5 py-0.5 rounded">
                            Paper Heavy
                          </span>
                        )}
                        {step.duplicateDataEntry && (
                          <span className="bg-amber-50 text-amber-600 border border-amber-100 text-[9px] font-semibold px-1.5 py-0.5 rounded">
                            Duplicate Data Entry
                          </span>
                        )}
                        {step.isManual && (
                          <span className="bg-slate-100 text-slate-600 border border-slate-200 text-[9px] font-semibold px-1.5 py-0.5 rounded">
                            Manual Task
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </div>

      {/* Process Flow Diagram (Conceptual SVG representation) */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-900">Legacy Flow & Waste Anatomy</h2>
          <p className="text-xs text-slate-500">
            A visual flow audit of sequential operations. Notice how each hand-off creates an artificial buffer storage and queue queue delay, where files sit waiting.
          </p>
        </div>

        {/* Visual Flow diagram container */}
        <div className="p-4 border border-slate-100 bg-slate-50/50 rounded-lg overflow-x-auto">
          <div className="min-w-[850px] py-4 flex flex-col items-center justify-center relative">
            
            {/* The flow items */}
            <div className="flex items-center justify-between w-full px-4">
              {[
                { label: "Branch", items: ["Commute", "Form Filling", "Teller Entry"], queue: "Batch scans at day-end" },
                { label: "Transit Queue", items: ["HQ Queueing"], queue: "Courier/Transit (24h)" },
                { label: "HQ Verification", items: ["Identity Check", "Credit Check", "AML Watchlists"], queue: "Investigator queue (72h)" },
                { label: "Decision Room", items: ["Manager Sign-off"], queue: "Pending signature (24h)" },
                { label: "Fulfillment", items: ["Ledger Entry", "Kit Assembly", "Courier Dispatch"], queue: "Post-onboarding delivery (72h)" }
              ].map((group, gIdx) => (
                <React.Fragment key={gIdx}>
                  {/* Group box */}
                  <div className="bg-white border border-slate-200 rounded-lg p-3 w-40 text-center shadow-xs flex flex-col justify-between h-44 relative">
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white font-mono font-bold text-[9px] px-2 py-0.5 rounded">
                      {group.label}
                    </div>
                    <div className="pt-2 space-y-1.5">
                      {group.items.map((it, idx) => (
                        <div key={idx} className="bg-slate-50 text-[10px] font-semibold text-slate-700 py-1 px-1.5 rounded border border-slate-200/60 truncate">
                          {it}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 pt-1.5 border-t border-slate-100 text-[9px] font-mono text-red-600 font-semibold">
                      ⚠ {group.queue}
                    </div>
                  </div>

                  {/* Connective arrows */}
                  {gIdx < 4 && (
                    <div className="flex flex-col items-center justify-center shrink-0 mx-2">
                      <div className="text-[9px] font-mono text-slate-400 font-bold mb-1 uppercase">hand-off</div>
                      <svg className="w-8 h-4 text-slate-300" fill="none" viewBox="0 0 32 16">
                        <path d="M0 8h28M20 1l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-[8px] font-mono text-red-500 font-bold mt-1">Silo Buffer</span>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Critical path marker legend */}
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-mono border-t border-slate-200/55 pt-4 w-full justify-center">
              <span className="flex items-center gap-1.5 text-slate-500">
                <span className="h-2.5 w-2.5 bg-slate-100 border border-slate-300 rounded" /> Step Activity
              </span>
              <span className="flex items-center gap-1.5 text-red-600 font-semibold">
                ⚠ Silo Buffer / Queues (Accounts for 98.2% of Elapsed Time)
              </span>
              <span className="flex items-center gap-1.5 text-amber-600 font-semibold">
                ★ Total Lead Time: 5-7 Days
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottleneck analysis & Root Causes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Core Bottlenecks List */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-red-500" />
            Audit Bottlenecks
          </h3>
          <div className="space-y-4">
            {bottlenecks.map((bn) => (
              <div key={bn.id} className="p-4 rounded-lg border border-slate-100 hover:border-slate-200 bg-white shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900">{bn.stepName}</h4>
                  <span className={`text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded ${
                    bn.severity === "High" ? "bg-red-50 text-red-600 border border-red-100" : "bg-amber-50 text-amber-600 border border-amber-100"
                  }`}>
                    {bn.severity} Severity
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                  <div>
                    <span className="block font-mono text-[9px] text-slate-400 uppercase font-semibold">Symptom</span>
                    <p className="text-slate-600">{bn.symptom}</p>
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] text-slate-400 uppercase font-semibold">Root Cause</span>
                    <p className="text-slate-600">{bn.rootCause}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summation of Inefficiencies list */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Legacy Pathology Inventory</h3>
            <p className="text-xs text-slate-500">
              The core failures of the manual, non-reengineered process stem from systemic organizational decay rather than employee diligence:
            </p>
            <div className="space-y-3">
              {[
                { title: "Excessive Paperwork Multiplier", desc: "Forcing manual entry on customer sheets generates massive waste in printing, archiving, and retrieval, along with compliance data breach vulnerabilities." },
                { title: "Functional Desk Hand-offs", desc: "Every time an application transitions between branches, centralized KYC, underwriters, and the ledger office, it triggers a queue wait that balloons lead times." },
                { title: "Repetitive Legacy Double-Entry", desc: "Tellers, KYC checkers, credit agents, and system coders manually re-type the exact same customer information across separate disconnected platforms." },
                { title: "Wet-ink approval hierarchy", desc: "Low-risk, standard accounts face long delays sitting on managers' physical desks waiting for wet signatures, acting as an arbitrary bureaucratic blockade." }
              ].map((p, pIdx) => (
                <div key={pIdx} className="flex gap-3 items-start">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 font-bold text-[10px]">
                    !
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{p.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5 bg-blue-50/50 p-4 rounded-lg border border-blue-100 text-center space-y-3">
            <h4 className="text-xs font-bold text-blue-900">BPR Core Diagnosis:</h4>
            <p className="text-xs text-blue-700 italic max-w-sm mx-auto">
              "We don't need to make tellers type faster, or buy speedier document scanners. We need to completely eliminate the need for tellers to type and documents to be scanned."
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
