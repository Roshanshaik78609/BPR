import React, { useState } from "react";
import HomeView from "./components/HomeView";
import ProcessAnalysisView from "./components/ProcessAnalysisView";
import ProcessRedesignView from "./components/ProcessRedesignView";
import ComparisonView from "./components/ComparisonView";
import DashboardView from "./components/DashboardView";
import DocumentationView from "./components/DocumentationView";
import ConclusionsView from "./components/ConclusionsView";
import { 
  Home, 
  Activity, 
  Zap, 
  Scale, 
  Gauge, 
  BookOpen, 
  Award, 
  Menu, 
  X, 
  Building2,
  RefreshCw
} from "lucide-react";

type TabId = "home" | "analysis" | "redesign" | "comparison" | "dashboard" | "documentation" | "conclusions";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: "home" as TabId, label: "Home Portal", icon: Home },
    { id: "analysis" as TabId, label: "Process Analysis", icon: Activity },
    { id: "redesign" as TabId, label: "Process Redesign", icon: Zap },
    { id: "comparison" as TabId, label: "Before vs After", icon: Scale },
    { id: "dashboard" as TabId, label: "Metrics Dashboard", icon: Gauge },
    { id: "documentation" as TabId, label: "Academic Dossier", icon: BookOpen },
    { id: "conclusions" as TabId, label: "Conclusions", icon: Award }
  ];

  const handleNavigate = (tabId: string) => {
    setActiveTab(tabId as TabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* Upper Brand strip */}
      <div className="bg-slate-900 text-slate-400 py-1.5 px-4 md:px-6 text-[10px] font-mono tracking-wider flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Building2 className="h-3 w-3 text-blue-500" />
          <span>BPR MODELING PLATFORM • COMMERCIAL RETAIL BANKING</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span>CYCLE TIME COMPRESSION: -99.9%</span>
          <span>•</span>
          <span>OPEX REDUCTION: -94.4%</span>
        </div>
      </div>

      {/* Main Top Header Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div 
            onClick={() => handleNavigate("home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="bg-blue-600 text-white p-2 rounded-lg group-hover:bg-blue-500 transition-colors">
              <RefreshCw className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="block text-sm font-black text-slate-900 tracking-tight leading-none">
                BPR Banking System
              </span>
              <span className="block text-[10px] text-slate-500 font-semibold tracking-wide uppercase mt-0.5">
                Process Reengineering Model
              </span>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleNavigate(tab.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                    isActive 
                      ? "bg-blue-50 text-blue-600 border border-blue-100" 
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/50"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile menu hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors text-slate-600 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer / Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-lg px-4 py-4 space-y-1.5 sticky top-16 z-30">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  handleNavigate(tab.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-3 transition-colors cursor-pointer ${
                  isActive 
                    ? "bg-blue-600 text-white font-bold" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Active Screen Reading Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="transition-opacity duration-300">
          {activeTab === "home" && <HomeView onNavigate={handleNavigate} />}
          {activeTab === "analysis" && <ProcessAnalysisView />}
          {activeTab === "redesign" && <ProcessRedesignView />}
          {activeTab === "comparison" && <ComparisonView />}
          {activeTab === "dashboard" && <DashboardView />}
          {activeTab === "documentation" && <DocumentationView />}
          {activeTab === "conclusions" && <ConclusionsView />}
        </div>
      </main>

      {/* Corporate Academic Footer */}
      <footer className="bg-white border-t border-slate-200 text-slate-500 text-xs py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="space-y-1">
            <p className="font-bold text-slate-800">
              Business Process Reengineering Model for Banking System
            </p>
            <p className="text-[11px] text-slate-400">
              Pioneering digital-first organizational workflows using Hammer & Champy BPR theory.
            </p>
          </div>
          
          <div className="flex flex-col md:items-end gap-1.5 text-[10px] text-slate-400">
            <p>Developed as an Academic Analytical Modeling Sandbox</p>
            <p className="font-mono">PROJECT LEAD TIME STRETCH: v1.0.0 • React + Tailwind CSS</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
