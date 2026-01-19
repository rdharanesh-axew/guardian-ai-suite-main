import { Activity, TrendingUp, AlertCircle, Brain } from "lucide-react";
import { cn } from "@/lib/utils";

interface BehaviorEvent {
  id: string;
  timestamp: string;
  behavior: string;
  riskScore: number;
  camera: string;
  sequence: number[];
}

interface BehaviorAnalysisPanelProps {
  events: BehaviorEvent[];
}

export const BehaviorAnalysisPanel = ({ events }: BehaviorAnalysisPanelProps) => {
  const getRiskLevel = (score: number) => {
    if (score >= 0.8) return { label: "Critical", color: "text-destructive", bg: "bg-destructive/10" };
    if (score >= 0.6) return { label: "High", color: "text-warning", bg: "bg-warning/10" };
    if (score >= 0.4) return { label: "Medium", color: "text-primary", bg: "bg-primary/10" };
    return { label: "Low", color: "text-success", bg: "bg-success/10" };
  };

  return (
    <div className="glass-panel p-4 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent/30 flex items-center justify-center">
            <Brain className="w-4 h-4 text-accent-foreground" />
          </div>
          <div>
            <h2 className="font-semibold text-sm">Behavior Analysis</h2>
            <p className="text-xs text-muted-foreground font-mono">LSTM Sequence Model</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-xs font-mono text-muted-foreground">LIVE</span>
        </div>
      </div>

      {/* Risk Overview */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {["Low", "Medium", "High", "Critical"].map((level, i) => {
          const count = events.filter(e => {
            const r = getRiskLevel(e.riskScore).label;
            return r === level;
          }).length;
          const colors = ["bg-success", "bg-primary", "bg-warning", "bg-destructive"];
          
          return (
            <div key={level} className="text-center p-2 rounded-lg bg-secondary/30">
              <div className={cn("text-lg font-bold font-mono", colors[i].replace("bg-", "text-"))}>
                {count}
              </div>
              <div className="text-xs text-muted-foreground">{level}</div>
            </div>
          );
        })}
      </div>

      {/* Event Timeline */}
      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
        {events.map((event, index) => {
          const risk = getRiskLevel(event.riskScore);
          
          return (
            <div
              key={event.id}
              className={cn(
                "p-3 rounded-lg border border-border/50 bg-secondary/20 animate-fade-in",
                event.riskScore >= 0.8 && "border-destructive/30"
              )}
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {event.riskScore >= 0.8 ? (
                    <AlertCircle className="w-4 h-4 text-destructive animate-pulse" />
                  ) : (
                    <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  )}
                  <span className="font-medium text-sm">{event.behavior}</span>
                </div>
                <div className={cn("px-2 py-0.5 rounded text-xs font-mono", risk.bg, risk.color)}>
                  {(event.riskScore * 100).toFixed(0)}%
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-mono">{event.timestamp}</span>
                <span>Camera: <span className="text-primary font-mono">{event.camera}</span></span>
              </div>

              {/* LSTM Sequence Visualization */}
              <div className="mt-2 flex items-center gap-0.5">
                {event.sequence.map((val, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm transition-all"
                    style={{
                      height: `${Math.max(4, val * 20)}px`,
                      backgroundColor: `hsl(${190 - val * 190} 70% 50%)`,
                      opacity: 0.6 + val * 0.4,
                    }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
