import { CASE_STAGES } from "@/lib/mock-data";
import { Check } from "lucide-react";

export function CaseStepper({ currentStage }: { currentStage: number }) {
  return (
    <div className="flex flex-col md:flex-row md:items-start gap-0 md:gap-2">
      {CASE_STAGES.map((stage, i) => {
        const complete = i < currentStage;
        const active = i === currentStage;
        return (
          <div key={stage} className="flex md:flex-col flex-1 items-start md:items-start gap-3 md:gap-2">
            <div className="flex md:w-full items-center">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-mono border-2 ${
                  complete
                    ? "bg-sage border-sage text-on-dark"
                    : active
                    ? "border-gold text-gold bg-paper"
                    : "border-line text-ink-soft bg-paper"
                }`}
              >
                {complete ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              {i < CASE_STAGES.length - 1 && (
                <span
                  className={`hidden md:block h-0.5 flex-1 ml-2 ${complete ? "bg-sage" : "bg-line"}`}
                />
              )}
            </div>
            <p className={`text-xs md:mt-2 ${active ? "text-gold font-semibold" : "text-ink-soft"}`}>
              {stage}
            </p>
          </div>
        );
      })}
    </div>
  );
}
