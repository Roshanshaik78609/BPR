import React, { useState } from "react";
import { BookOpen, Award, Layers, Sparkles, Zap, ShieldCheck, Activity, Users, ArrowRight } from "lucide-react";

interface HomeViewProps {
  onNavigate: (tabId: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [activePillar, setActivePillar] = useState<number | null>(null);

  const bprPillars = [
    {
      id: 1,
      title: "Fundamental Rethinking",
      short: "Asking 'Why do we do what we do?'",
      description: "Disregard existing procedures and look at what the business *must* do, rather than what it is currently doing. BPR begins with no assumptions and no given conditions.",
      icon: BookOpen,
      color: "border-blue-500 text-blue-600 bg-blue-50/50"
    },
    {
      id: 2,
      title: "Radical Redesign",
      short: "Getting to the root of things",
      description: "Radical redesign means discarding all existing structures, procedures, and rules, and inventing completely new ways of accomplishing work. It is about reinvention, not modification.",
      icon: Zap,
      color: "border-cyan-500 text-cyan-600 bg-cyan-50/50"
    },
    {
      id: 3,
      title: "Dramatic Improvements",
      short: "Seeking quantum leaps, not marginal gains",
      description: "BPR is not about making 10% or 15% incremental improvements. It aims for order-of-magnitude, breakthrough leaps in performance—slashing cycle times by 95% or cutting costs by 90%.",
      icon: Activity,
      color: "border-indigo-500 text-indigo-600 bg-indigo-50/50"
    },
    {
      id: 4,
      title: "End-to-End Processes",
      short: "Focusing on workflows, not tasks",
      description: "Most business failures stem from fragmented tasks and departmental silos. BPR reorganizes work around end-to-end processes (like customer onboarding) that deliver direct value.",
      icon: Layers,
      color: "border-emerald-500 text-emerald-600 bg-emerald-50/50"
    }
  ];

  return (
    <div className="space-y-10" id="home-section">
      {/* Hero Banner Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-8 md:p-12 text-white shadow-xl">
        <div className="absolute right-0 top-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-1/3 -mb-20 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl"></div>

        <div className="relative max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-300">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            Academic BPR Case Study Model
          </div>
          <h1 id="app-hero-title" className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Business Process Reengineering Model
            <span className="block text-blue-400 mt-1">for Retail Banking Systems</span>
          </h1>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl">
            An analytical exploration demonstrating how fundamental, radical clean-sheet redesign of legacy banking customer onboarding collapses 7 days of paperwork into 4 minutes of automated digital delight.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate("analysis")}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/30 cursor-pointer"
            >
              Analyze Legacy Process
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate("documentation")}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/40 px-5 py-2.5 text-sm font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
            >
              Read Academic Dossier
            </button>
          </div>
        </div>
      </div>

      {/* Intro to BPR Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Understanding Business Process Reengineering (BPR)
            </h2>
            <div className="h-1 w-20 bg-blue-600 rounded"></div>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              Coined by management gurus Michael Hammer and James Champy, **BPR** represents the 
              fundamental rethinking and radical redesign of business processes to achieve dramatic 
              improvements in critical contemporary measures of performance, such as cost, quality, 
              service, and speed.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              In traditional commercial banking, procedures evolved iteratively around legacy, offline, 
              and highly regulated constraints. Over decades, organizations piled check upon check, leading 
              to administrative rot—characterized by heavy paperwork, redundant checks, manual double-entry, 
              and lengthy multi-level approval hierarchies. BPR challenges these baseline structures, asking 
              why we need these steps at all and leveraging modern technology to build simpler, vastly more efficient 
              workflows from scratch.
            </p>
          </div>
          
          <div className="mt-6 border-t border-slate-100 pt-6 grid grid-cols-3 gap-4 text-center">
            <div className="p-2">
              <span className="block text-2xl md:text-3xl font-extrabold text-blue-600">99%</span>
              <span className="text-xs text-slate-500 font-medium">Time Compressed</span>
            </div>
            <div className="p-2 border-x border-slate-100">
              <span className="block text-2xl md:text-3xl font-extrabold text-blue-600">94%</span>
              <span className="text-xs text-slate-500 font-medium">Cost Extinguished</span>
            </div>
            <div className="p-2">
              <span className="block text-2xl md:text-3xl font-extrabold text-blue-600">100%</span>
              <span className="text-xs text-slate-500 font-medium font-mono">Paperless</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Core Project Objectives
            </h2>
            <p className="text-xs text-slate-500">
              This interactive application operates as a strategic educational model built around five distinct developmental objectives:
            </p>
            <div className="space-y-3.5">
              {[
                { label: "Process Deconstruction", desc: "Deconstruct the manual, 10-step 'As-Is' banking account opening workflow to audit queues, delays, and friction." },
                { label: "Bottleneck Diagnostics", desc: "Identify key systemic friction nodes—specifically manual KYC, paperwork courier delays, and wet-ink approvals." },
                { label: "Radical Process Synthesis", desc: "Demonstrate a simplified 3-step 'To-Be' mobile digital onboarding flow fueled by API automation." },
                { label: "Empirical Improvement Modeling", desc: "Model cost, speed, error reduction, and customer satisfaction metrics through side-by-side comparison tables." },
                { label: "Financial ROI Forecasting", desc: "Provide an interactive ROI calculator to estimate annualized bank savings based on customizable workload parameters." }
              ].map((obj, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold text-xs">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-900">{obj.label}</h3>
                    <p className="text-xs text-slate-500 leading-snug">{obj.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* The 4 pillars of BPR (Interactive) */}
      <div className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">The 4 Key Pillars of BPR Theory</h2>
          <p className="text-xs text-slate-500">
            Hammer & Champy's four fundamental keywords defined in process reengineering. Click a pillar to inspect its tactical implications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bprPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isActive = activePillar === pillar.id;
            return (
              <div
                key={pillar.id}
                onClick={() => setActivePillar(isActive ? null : pillar.id)}
                className={`group cursor-pointer rounded-xl border p-5 transition-all duration-300 relative overflow-hidden ${
                  isActive 
                    ? "bg-white shadow-md border-blue-600 scale-102 ring-1 ring-blue-100" 
                    : "bg-white border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-sm"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-2 rounded-lg border ${pillar.color} transition-colors group-hover:scale-110 duration-200`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">0{pillar.id}</span>
                </div>
                <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{pillar.title}</h3>
                <p className="text-xs font-semibold text-blue-600 mt-1 mb-2.5">{pillar.short}</p>
                
                <div className={`transition-all duration-300 overflow-hidden ${isActive ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                  <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-2.5">
                    {pillar.description}
                  </p>
                </div>
                
                <div className="mt-4 flex items-center justify-between text-xs font-medium text-slate-400 group-hover:text-blue-600">
                  <span>{isActive ? "Tap to close" : "Tap to inspect details"}</span>
                  <ArrowRight className={`h-3 w-3 transition-transform duration-200 ${isActive ? "rotate-90 text-blue-600" : ""}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Importance of BPR in Banking Section */}
      <div className="bg-slate-100/60 rounded-xl border border-slate-200/50 p-6 md:p-8 space-y-6">
        <h3 className="text-lg font-bold text-slate-900 text-center">Why BPR is Non-Negotiable in Modern Retail Banking</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-lg border border-slate-200/40 shadow-xs flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <Users className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-sm font-bold text-slate-900">Customer Flight Minimization</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Modern consumers will not tolerate waiting days, uploading multiple signatures, or visiting physical branch offices. BPR eliminates drop-off rates at registration.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-lg border border-slate-200/40 shadow-xs flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-sm font-bold text-slate-900">Perfect Regulatory Safeguards</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Automated checking rules remove human fatigue and corruption possibilities. Automated watchlists screen candidates perfectly every single time.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-lg border border-slate-200/40 shadow-xs flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <Zap className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-sm font-bold text-slate-900">Capital-Efficient Scale</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                BPR disconnects client growth from staff expenditure. The bank can open 100,000 accounts per month with the same headcount as opening 1,000.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
