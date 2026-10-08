import React, { useState } from 'react';
import { DEVELOPMENT_STAGES, DevelopmentStage } from '../data/services';
import { ArrowRight, CheckCircle2, FlaskConical, Gauge, ChefHat, Factory } from 'lucide-react';
import { ProductIllustration } from './ProductIllustration';

interface FoodLabDiagramProps {
  onStageSelect?: (stageName: string) => void;
}

export const FoodLabDiagram: React.FC<FoodLabDiagramProps> = ({ onStageSelect }) => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const activeStage = DEVELOPMENT_STAGES[activeStageIndex];

  const getStageIcon = (index: number) => {
    switch (index) {
      case 0:
        return <FlaskConical className="w-5 h-5" />;
      case 1:
        return <ChefHat className="w-5 h-5" />;
      case 2:
        return <Gauge className="w-5 h-5" />;
      case 3:
        return <Factory className="w-5 h-5" />;
      default:
        return <FlaskConical className="w-5 h-5" />;
    }
  };

  return (
    <div className="bg-white border-2 border-[#14223B] shadow-xl overflow-hidden">
      {/* Sequence Header Bar */}
      <div className="bg-[#14223B] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2457E7]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-[#C9F36A]"></span>
          <span className="font-mono text-xs uppercase tracking-wider text-[#C9F36A]">
            COMMERCIALIZATION PIPELINE · INTERACTIVE WORKFLOW
          </span>
        </div>
        <div className="font-mono text-xs text-slate-300">
          SELECT STAGE 01 — 04 TO INSPECT DELIVERABLES
        </div>
      </div>

      {/* 4-Stage Horizontal Selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
        {DEVELOPMENT_STAGES.map((stage, idx) => {
          const isActive = idx === activeStageIndex;
          return (
            <button
              key={stage.step}
              onClick={() => {
                setActiveStageIndex(idx);
                if (onStageSelect) onStageSelect(stage.name);
              }}
              className={`p-4 sm:p-5 text-left transition-all relative flex flex-col justify-between border-r border-[#E2E8F0] last:border-r-0 ${
                isActive
                  ? 'bg-white text-[#2457E7]'
                  : 'hover:bg-slate-100/80 text-[#64748B]'
              }`}
            >
              {/* Active top line indicator */}
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#2457E7]"></div>
              )}
              <div className="flex items-center justify-between mb-2">
                <span className={`font-mono text-xs font-bold ${isActive ? 'text-[#2457E7]' : 'text-[#94A3B8]'}`}>
                  {stage.step}
                </span>
                <span className={isActive ? 'text-[#2457E7]' : 'text-[#94A3B8]'}>
                  {getStageIcon(idx)}
                </span>
              </div>
              <div>
                <span className={`font-display font-black text-lg block ${isActive ? 'text-[#14223B]' : 'text-[#334155]'}`}>
                  {stage.name}
                </span>
                <span className="text-[11px] text-[#64748B] line-clamp-1">
                  {stage.subtitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Panel */}
      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold">
            <span>PHASE {activeStage.step} OF 04</span>
            <span>·</span>
            <span>{activeStage.name}</span>
          </div>

          <div>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-[#14223B]">
              {activeStage.subtitle}
            </h3>
            <p className="mt-3 text-[#334155] text-base leading-relaxed">
              {activeStage.description}
            </p>
          </div>

          {/* Scientific focus callout */}
          <div className="bg-[#F8FAFC] border-l-4 border-[#2457E7] p-4 text-xs">
            <span className="font-mono font-bold uppercase text-[#2457E7] block mb-1">
              Food Science & Rheology Focus
            </span>
            <p className="text-[#334155] italic">
              "{activeStage.scientificFocus}"
            </p>
          </div>

          {/* Key Deliverables */}
          <div className="space-y-2.5">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Phase Deliverables & Verification
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeStage.deliverables.map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#14223B]">
                  <CheckCircle2 className="w-4 h-4 text-[#2457E7] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Lab Diagram Asset */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-[#CBD5E1] p-4 relative flex items-center justify-center">
          <div className="absolute top-3 left-3 px-2 py-0.5 bg-[#C9F36A] text-[#14223B] font-mono text-[10px] font-bold">
            STAGE 0{activeStageIndex + 1} BENCHMARK
          </div>
          {activeStageIndex === 0 && (
            <ProductIllustration type="lab" className="w-full h-64" />
          )}
          {activeStageIndex === 1 && (
            <ProductIllustration type="blends" className="w-full h-64" accent="#C9F36A" />
          )}
          {activeStageIndex === 2 && (
            <ProductIllustration type="bread" className="w-full h-64" accent="#2457E7" />
          )}
          {activeStageIndex === 3 && (
            <ProductIllustration type="facility" className="w-full h-64" />
          )}
        </div>
      </div>
    </div>
  );
};
