import React from "react";
import { Award, Lightbulb, Bookmark, ArrowRight, ShieldCheck, Zap, Users, ShieldAlert } from "lucide-react";

export default function ConclusionsView() {
  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
          <Award className="h-3.5 w-3.5 text-emerald-600" />
          Project Conclusions
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Strategic Findings & Conclusion
        </h1>
        <p className="text-sm text-slate-500 max-w-2xl">
          Summarizing the BPR case study findings and detailing long-term strategic enhancements for retail commercial banking environments.
        </p>
      </div>

      {/* Synthesis grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Core Findings */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            Empirical Case Study Findings
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Rigorous analysis of the reengineered account onboarding process proves the following foundational process reengineering hypotheses:
          </p>

          <div className="space-y-3 pt-2">
            {[
              { title: "Functional Silos generate waste", desc: "Traditional banking processes spend **98% of their elapsed lead times in queues, awaiting hand-off** between branches and departments, rather than in active work." },
              { title: "Automation of legwork is insufficient", desc: "Iteratively speeding up manual ledger inputs or courier shipping produces minor incremental improvements. **Only radical clean-sheet restructuring** eliminates the step entirely." },
              { title: "Compliance can coexist with speed", desc: "Substituting manual dossier reading with synchronous governmental databases API queries guarantees **100% compliance coverage in under 2 minutes**, eliminating manual verification oversights." }
            ].map((f, idx) => (
              <div key={idx} className="flex gap-3 items-start border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                <span className="mt-1 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded bg-amber-50 text-amber-700 font-bold text-[10px]">
                  ★
                </span>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{f.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits breakdown */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-blue-600" />
              Strategic Beneficiaries
            </h2>
            
            <div className="space-y-4 pt-1">
              {/* Beneficiary 1: Bank */}
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                  <Zap className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">For the Bank: Exponential Capacity Scale</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Transaction costs fall from $45 to $2.50. Staff are extracted from clerical data transcription, reclaiming **95% of administrative labor hours** for wealth management and consultative advisory roles.
                  </p>
                </div>
              </div>

              {/* Beneficiary 2: Customer */}
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                  <Users className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">For the Customer: Friction-free Delight</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Eliminates commutes and handwriting forms. Customers transition from interested prospects into transacting account holders inside **4 minutes from their mobile device.**
                  </p>
                </div>
              </div>

              {/* Beneficiary 3: Compliance */}
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">For Regulators: Perfect Immutable Audit Logs</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Eradicates transcription typos and file misplacement risks. Every AML check, government API query, and decision matrix routing logs instantly to immutable digital audit files.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Future Scope Section */}
      <div className="bg-slate-900 text-white rounded-xl p-8 relative overflow-hidden shadow-lg border border-slate-800">
        <div className="absolute right-0 top-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"></div>
        
        <div className="relative space-y-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-blue-400 font-mono tracking-wider uppercase">Strategic Technology Roadmap</h3>
            <h2 className="text-2xl font-bold tracking-tight">The Next Frontiers of Banking Process Optimization</h2>
            <p className="text-xs text-slate-400">Future scopes of study designed to further compress processing overhead and safeguard ledger systems.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="space-y-2 p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <h4 className="text-sm font-bold text-slate-200">Self-Sovereign Identity</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Utilizing decentralized blockchain ledgers. Clients verify credentials once and share cryptographically with any partner institution instantly in milliseconds, bypassing OCR completely.
              </p>
            </div>

            <div className="space-y-2 p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <h4 className="text-sm font-bold text-slate-200">Generative AI Underwriting</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Applying secure, containerized AI scoring models to analyze custom transactional flows in real-time, predicting default risks and micro-targeting custom yield-bearing savings portfolios instantly.
              </p>
            </div>

            <div className="space-y-2 p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <h4 className="text-sm font-bold text-slate-200">Graph Network AML Checks</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Running advanced graph databases to map applicant transaction clusters instantly, detecting nested sanction violations or shell-entity connections before account activation.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
