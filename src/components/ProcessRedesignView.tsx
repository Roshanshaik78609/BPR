import React, { useState, useEffect, useRef } from "react";
import { redesignedSteps } from "../data/bprData";
import { Play, RotateCcw, Zap, Cpu, Smartphone, CheckCircle2, ShieldCheck, Heart, Sparkles, Clock, Coins, ArrowRight } from "lucide-react";

export default function ProcessRedesignView() {
  const [activeStepId, setActiveStepId] = useState<number | null>(null);
  
  // To-Be Simulator state
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStepIdx, setSimStepIdx] = useState(-1);
  const [accMinutes, setAccMinutes] = useState(0);
  const [accCost, setAccCost] = useState(0);
  const [simLog, setSimLog] = useState<string[]>([]);
  const simTimeout = useRef<NodeJS.Timeout | null>(null);

  const logs = [
    [
      "Initiated secure onboarding session...",
      "Activated mobile camera viewport for ID capture...",
      "Captured driver's license (Front & Back)...",
      "Acquired live biometric 3D facial depth scan...",
      "Encrypted packet and transmitted to ingestion endpoint."
    ],
    [
      "Ingesting document payload...",
      "OCR extracting name, birthdate, and document number...",
      "Matching face selfie biometric coordinates (99.8% match confidence)...",
      "Querying Government Passport Registry database (Active / Verified)...",
      "Querying TransUnion/Equifax Credit Bureaus (Automated risk score: 742)...",
      "Running compliance matching against AML/OFAC/PEP list databases (0 Matches/Clear)..."
    ],
    [
      "Evaluating business rule matrix: risk rating low, score clean...",
      "Instigating core ledger API endpoint...",
      "Created Account ID: ACT-90812739, Routing ID: RTN-021000021...",
      "Generating cryptographic online banking credentials...",
      "Provisioning debit card token payload to mobile digital wallet...",
      "Sent confirmation SMS. Onboarding sequence complete!"
    ]
  ];

  const runDigitalSimulation = () => {
    if (isSimulating) return;

    const firstStep = redesignedSteps && redesignedSteps[0];
    if (!firstStep) return;

    setIsSimulating(true);
    setSimStepIdx(0);
    setAccMinutes(0.5);
    setAccCost(0.10);
    setActiveStepId(firstStep.id);
    setSimLog([logs[0][0]]);

    let logCounter = 1;
    let stepCounter = 0;

    // Simulate logs in step 1
    const runLogSimulation = () => {
      if (stepCounter === 0 && logCounter < logs[0].length) {
        setSimLog((prev) => [...prev, logs[0][logCounter]]);
        setAccMinutes((prev) => prev + 0.3);
        logCounter++;
        simTimeout.current = setTimeout(runLogSimulation, 400);
      } else if (stepCounter === 0) {
        // Transition to step 2
        stepCounter = 1;
        logCounter = 0;
        setSimStepIdx(1);
        const secondStep = redesignedSteps && redesignedSteps[1];
        if (secondStep) {
          setActiveStepId(secondStep.id);
          setAccMinutes((prev) => prev + (secondStep.timeInMinutes || 0));
          setAccCost((prev) => prev + (secondStep.costEstimate || 0));
        }
        setSimLog((prev) => [...prev, "--- Step 02: Verification Hub ---", logs[1][0]]);
        simTimeout.current = setTimeout(runLogSimulation, 400);
      } else if (stepCounter === 1 && logCounter < logs[1].length) {
        setSimLog((prev) => [...prev, logs[1][logCounter]]);
        setAccMinutes((prev) => prev + 0.2);
        logCounter++;
        simTimeout.current = setTimeout(runLogSimulation, 400);
      } else if (stepCounter === 1) {
        // Transition to step 3
        stepCounter = 2;
        logCounter = 0;
        setSimStepIdx(2);
        const thirdStep = redesignedSteps && redesignedSteps[2];
        if (thirdStep) {
          setActiveStepId(thirdStep.id);
          setAccMinutes((prev) => prev + (thirdStep.timeInMinutes || 0));
          setAccCost((prev) => prev + (thirdStep.costEstimate || 0));
        }
        setSimLog((prev) => [...prev, "--- Step 03: Core Provisioning ---", logs[2][0]]);
        simTimeout.current = setTimeout(runLogSimulation, 400);
      } else if (stepCounter === 2 && logCounter < logs[2].length) {
        setSimLog((prev) => [...prev, logs[2][logCounter]]);
        setAccMinutes((prev) => prev + 0.1);
        logCounter++;
        simTimeout.current = setTimeout(runLogSimulation, 400);
      } else {
        setIsSimulating(false);
        setSimLog((prev) => [...prev, "✔ SUCCESS: Account active in 4.0 minutes!"]);
      }
    };

    simTimeout.current = setTimeout(runLogSimulation, 400);
  };

  const resetDigitalSimulation = () => {
    setIsSimulating(false);
    if (simTimeout.current) clearTimeout(simTimeout.current);
    setSimStepIdx(-1);
    setAccMinutes(0);
    setAccCost(0);
    setSimLog([]);
    setActiveStepId(null);
  };

  useEffect(() => {
    return () => {
      if (simTimeout.current) clearTimeout(simTimeout.current);
    };
  }, []);

  return (
    <div className="space-y-10">
      
      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
          <Zap className="h-3.5 w-3.5 text-emerald-600" />
          BPR Clean-Sheet Process Redesign
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          The Automated "To-Be" Digital Onboarding
        </h1>
        <p className="text-sm text-slate-500 max-w-2xl">
          Rather than automating legacy queues, the redesigned process deletes them completely. By moving data intake directly to the client's mobile screen and verification to high-speed APIs, the process is streamlined down to 3 instant steps.
        </p>
      </div>

      {/* Simulator Panel */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Cpu className="h-4 w-4 text-emerald-600" />
              Automated API Flow Simulator
            </h2>
            <p className="text-xs text-slate-400">
              Trigger the automated reengineered flow. Observe how asynchronous API services process inputs and configure ledger databases in near real-time.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={runDigitalSimulation}
              disabled={isSimulating || simStepIdx === redesignedSteps.length - 1}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer ${
                isSimulating 
                  ? "bg-slate-300 cursor-not-allowed" 
                  : "bg-emerald-600 hover:bg-emerald-500"
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              {simStepIdx === redesignedSteps.length - 1 ? "Sim Completed" : "Start Digital Onboarding"}
            </button>
            <button
              onClick={resetDigitalSimulation}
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
            <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-700">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider font-mono">Simulated Cycle Time</span>
              <span className="text-base font-extrabold text-slate-900 font-mono">
                {simStepIdx >= 0 ? `${accMinutes.toFixed(1)} mins` : "0 mins"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-700">
              <Coins className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider font-mono">Simulated Processing Cost</span>
              <span className="text-base font-extrabold text-slate-900 font-mono">
                ${accCost.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider font-mono">Service Status</span>
              <span className="text-sm font-bold text-slate-900 font-mono flex items-center gap-1">
                {isSimulating ? (
                  <>
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                    PROCESSING
                  </>
                ) : simStepIdx === redesignedSteps.length - 1 ? (
                  "✔ SECURE / ACTIVE"
                ) : (
                  "IDLE / READY"
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Steps Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {redesignedSteps.map((step, idx) => {
            const isActive = idx === simStepIdx;
            const isCompleted = idx < simStepIdx;
            return (
              <div
                key={step.id}
                onClick={() => !isSimulating && setActiveStepId(step.id)}
                className={`p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer relative ${
                  isActive
                    ? "bg-emerald-50/60 border-emerald-500 shadow-md ring-2 ring-emerald-100"
                    : isCompleted
                    ? "bg-slate-50 border-slate-200 opacity-80"
                    : activeStepId === step.id
                    ? "bg-white border-blue-600 ring-2 ring-blue-50"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase">Phase 0{step.id}</span>
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  ) : isActive ? (
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  ) : null}
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">{step.title}</h3>
                <p className="text-xs text-slate-500 mb-4">{step.department}</p>
                <div className="flex justify-between items-center text-xs font-mono border-t border-slate-100 pt-3">
                  <span className="text-emerald-700 font-bold">~ {step.timeSpent}</span>
                  <span className="text-slate-500 font-semibold">${step.costEstimate.toFixed(2)}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Console / Log view terminal */}
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-4 font-mono text-xs text-emerald-400 space-y-1 max-h-56 overflow-y-auto shadow-inner">
          <div className="flex items-center justify-between text-slate-500 border-b border-slate-800 pb-2 mb-2 font-sans font-semibold">
            <span>AUTOMATED SYSTEM CONSOLE LOGS</span>
            <span className="text-[10px]">REENGINEERED-CORE-V3.4</span>
          </div>
          {simLog.length === 0 ? (
            <p className="text-slate-500 italic">Waiting for onboarding to start... Console idle.</p>
          ) : (
            simLog.map((line, idx) => {
              if (!line || typeof line !== "string") return null;
              return (
                <p
                  key={idx}
                  className={
                    line.startsWith("---") 
                      ? "text-blue-400 font-bold mt-2" 
                      : line.startsWith("✔") 
                      ? "text-emerald-300 font-bold" 
                      : "text-emerald-400/90"
                  }
                >
                  {line.startsWith("---") || line.startsWith("✔") ? line : `[${new Date().toLocaleTimeString()}] ${line}`}
                </p>
              );
            })
          )}
        </div>

        {/* Selected Step Inspector */}
        {activeStepId !== null && (
          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row gap-5 items-start justify-between">
            {(() => {
              const step = redesignedSteps.find((s) => s.id === activeStepId);
              if (!step) return null;
              return (
                <>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 uppercase">
                        Phase 0{step.id} Detail
                      </span>
                      <span className="text-xs font-semibold text-slate-300">|</span>
                      <span className="text-xs font-bold text-blue-600">{step.department}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">{step.description}</p>
                  </div>

                  <div className="grid grid-cols-2 md:flex md:flex-col gap-3 shrink-0 w-full md:w-auto p-4 bg-white rounded-lg border border-slate-200/40">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">Target Execution</span>
                      <span className="text-sm font-bold text-emerald-700 font-mono">&lt; {step.timeSpent}</span>
                    </div>
                    <div className="border-l md:border-l-0 md:border-t border-slate-100 pl-3 md:pl-0 md:pt-2">
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">Transactional Cost</span>
                      <span className="text-sm font-bold text-slate-900 font-mono">${step.costEstimate.toFixed(2)}</span>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </div>

      {/* Detailed Analysis of the changes */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-6">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-900">Why the Reengineered Workflow Succeeds</h2>
          <p className="text-xs text-slate-400">
            A step-by-step breakdown of how the replacement of human reviews with automated logic maintains security while elevating speed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex gap-4 p-4 rounded-lg border border-slate-100 bg-slate-50/50">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-emerald-100 text-emerald-700">
                <Smartphone className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900">e-KYC & Mobile Self-Service</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Moving data intake onto the client's screen removes branch queue overhead, commutes, and physical document storage. It converts the data entry labor directly to customer-verified input.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-lg border border-slate-100 bg-slate-50/50">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-emerald-100 text-emerald-700">
                <Cpu className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900">Instant OCR & Biometric Crosscheck</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Advanced OCR reads government cards in under a second with absolute precision. Face-matching APIs evaluate the live selfie against the official identity photograph, eradicating human review errors.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4 p-4 rounded-lg border border-slate-100 bg-slate-50/50">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-emerald-100 text-emerald-700">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900">Synchronous API Watchlist Sweeps</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Government registries and anti-money laundering watchlists are queried concurrently via microservice API queries, eliminating the multi-day HQ queue entirely.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-lg border border-slate-100 bg-slate-50/50">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-emerald-100 text-emerald-700">
                <Zap className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900">Automated Rules & Direct Core Setup</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Low-risk profiles are processed by automated logic matrices, allowing immediate ledger creation. No wet-signature delays, courier routing, or manual double entries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
