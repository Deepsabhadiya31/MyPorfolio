import React from 'react';
import type { AutomationNode } from '../../data/automations';
import { ArrowRight, CheckCircle2, CircleDot } from 'lucide-react';

interface WorkflowNodeFlowProps {
  nodes: AutomationNode[];
  activeNodeIndex: number;
  isComplete?: boolean;
}

export const WorkflowNodeFlow: React.FC<WorkflowNodeFlowProps> = ({
  nodes,
  activeNodeIndex,
  isComplete = false,
}) => {
  return (
    <div className="w-full p-4 bg-[#141419] border border-[#303038] clip-badge overflow-x-auto custom-scrollbar">
      <div className="flex items-center justify-between gap-1 min-w-[620px] py-1">
        {nodes.map((node, index) => {
          const isActive = index === activeNodeIndex && !isComplete;
          const isPassed = index < activeNodeIndex || isComplete;

          return (
            <React.Fragment key={node.id}>
              {/* Node Card */}
              <div
                className={`flex-1 p-2.5 rounded-sm border transition-all duration-300 relative text-center min-w-[95px] ${
                  isActive
                    ? 'bg-[#FF4655]/15 border-[#FF4655] shadow-[0_0_15px_rgba(255,70,85,0.4)] scale-105'
                    : isPassed
                    ? 'bg-[#10B981]/10 border-[#10B981]/60 text-[#10B981]'
                    : 'bg-[#1B1B22] border-[#303038] text-[#71717A]'
                }`}
              >
                {/* Active indicator dot */}
                <div className="flex items-center justify-center gap-1 mb-1">
                  {isPassed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                  ) : isActive ? (
                    <CircleDot className="w-3.5 h-3.5 text-[#FF4655] animate-pulse" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-[#303038]" />
                  )}
                  <span className="text-[10px] font-mono-tactical font-bold uppercase">
                    STEP 0{index + 1}
                  </span>
                </div>

                <div
                  className={`font-display font-bold text-xs uppercase tracking-wide truncate ${
                    isActive
                      ? 'text-[#FF4655]'
                      : isPassed
                      ? 'text-[#F5F5F5]'
                      : 'text-[#A1A1AA]'
                  }`}
                  title={node.label}
                >
                  {node.label}
                </div>

                <div className="text-[9px] font-mono-tactical text-[#71717A] truncate">
                  {node.sublabel}
                </div>
              </div>

              {/* Connecting Arrow */}
              {index < nodes.length - 1 && (
                <div className="shrink-0 px-1 text-[#303038]">
                  <ArrowRight
                    className={`w-3.5 h-3.5 transition-colors ${
                      index < activeNodeIndex || isComplete
                        ? 'text-[#10B981]'
                        : index === activeNodeIndex
                        ? 'text-[#FF4655] animate-pulse'
                        : 'text-[#303038]'
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
