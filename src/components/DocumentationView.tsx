import React, { useState } from "react";
import { academicDocumentation } from "../data/bprData";
import { BookOpen, FileText, Compass, Server, CheckSquare, ShieldAlert, Sparkles, HelpCircle } from "lucide-react";

export default function DocumentationView() {
  const [selectedSectionId, setSelectedSectionId] = useState<string>("doc1");

  const getIconForSection = (id: string) => {
    switch (id) {
      case "doc1": return FileText;
      case "doc2": return Compass;
      case "doc3": return ShieldAlert;
      case "doc4": return Server;
      case "doc5": return CheckSquare;
      case "doc6": return Server;
      case "doc7": return Sparkles;
      case "doc8": return ShieldAlert;
      case "doc9": return Compass;
      default: return BookOpen;
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 border border-blue-200">
          <BookOpen className="h-3.5 w-3.5 text-blue-600" />
          Scholarly Research Dossier
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          BPR Academic & System Documentation
        </h1>
        <p className="text-sm text-slate-500 max-w-2xl">
          A comprehensive scholarly walkthrough detailing the methodology, proposed microservice system architecture, strategic limitations, and future research vectors.
        </p>
      </div>

      {/* Two column document browser layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Chapters Index */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden sticky top-6">
          <div className="bg-slate-900 text-slate-200 p-4 font-mono text-xs font-bold tracking-wider">
            DOSSIER INDEX
          </div>
          <div className="p-3 divide-y divide-slate-100 flex flex-col gap-1">
            {academicDocumentation.map((doc) => {
              const Icon = getIconForSection(doc.id);
              const isSelected = doc.id === selectedSectionId;
              return (
                <button
                  key={doc.id}
                  onClick={() => setSelectedSectionId(doc.id)}
                  className={`w-full text-left p-3 rounded-lg text-xs font-semibold flex items-center gap-3 transition-all cursor-pointer ${
                    isSelected 
                      ? "bg-blue-600 text-white shadow-xs" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${isSelected ? "text-white" : "text-slate-400"}`} />
                  <span className="truncate">{doc.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Reading pane */}
        <div className="lg:col-span-8 bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-xs space-y-6">
          {(() => {
            const section = academicDocumentation.find((s) => s.id === selectedSectionId);
            if (!section) return null;
            return (
              <div className="space-y-6">
                <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-100 pb-4">
                  {section.title}
                </h2>
                
                <div className="space-y-4 leading-relaxed text-sm md:text-base text-slate-600">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} className="indent-4 md:indent-6">
                      {p}
                    </p>
                  ))}
                </div>

                {/* Conceptual Schematic box if Section is System Architecture */}
                {section.id === "doc6" && (
                  <div className="mt-8 border border-dashed border-slate-200 bg-slate-50 p-4 rounded-lg space-y-3">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase block text-center">
                      REENGINEERED LOGICAL INFRASTRUCTURE SCHEMATIC
                    </span>
                    
                    <div className="flex flex-col gap-2.5 max-w-md mx-auto text-center font-mono text-[10px] font-bold">
                      <div className="bg-blue-600 text-white p-2.5 rounded-lg border border-blue-700">
                        CLIENT LAYER (Mobile App / Web Onboarding)
                        <span className="block font-normal text-[8px] text-blue-200 mt-0.5">React UI, Biometric Streams, Document OCR captures</span>
                      </div>
                      
                      <div className="text-slate-400 flex justify-center py-0.5">▼ JSON Payload HTTPS / Secure API Gateways</div>

                      <div className="bg-slate-800 text-slate-100 p-2.5 rounded-lg border border-slate-950">
                        API ORCHESTRATION & RULES ENGINE (Middleware)
                        <div className="grid grid-cols-3 gap-1 mt-1.5 font-mono text-[8px] text-slate-400 font-normal">
                          <span className="bg-slate-900/60 p-1 rounded">OCR Extractor</span>
                          <span className="bg-slate-900/60 p-1 rounded">Biometric Matcher</span>
                          <span className="bg-slate-900/60 p-1 rounded">Watchlist API</span>
                        </div>
                      </div>

                      <div className="text-slate-400 flex justify-center py-0.5">▼ Asynchronous ledger setup payload</div>

                      <div className="bg-emerald-600 text-white p-2.5 rounded-lg border border-emerald-700">
                        CORE BANKING LEDGER DATABASE
                        <span className="block font-normal text-[8px] text-emerald-100 mt-0.5">Automated account creation, ledger entries, wallet tokens provision</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Methodology visual bullet block */}
                {section.id === "doc5" && (
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-5 gap-3 text-center">
                    {[
                      { num: "01", t: "Prepare", d: "Secure mandate & align strategic goals" },
                      { num: "02", t: "Analyze", d: "Map legacy queues & bottlenecks" },
                      { num: "03", t: "Redesign", d: "Develop digital-first workflow" },
                      { num: "04", t: "Validate", d: "Prototype & calibrate rules" },
                      { num: "05", t: "Deploy", d: "Continuous monitor & optimize" }
                    ].map((step, idx) => (
                      <div key={idx} className="bg-slate-50 p-2.5 rounded border border-slate-200/50 flex flex-col justify-between">
                        <div>
                          <span className="block text-xs font-mono font-bold text-slate-400">{step.num}</span>
                          <span className="block text-xs font-bold text-slate-800 mt-0.5">{step.t}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-tight mt-1">{step.d}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
        </div>

      </div>

    </div>
  );
}
