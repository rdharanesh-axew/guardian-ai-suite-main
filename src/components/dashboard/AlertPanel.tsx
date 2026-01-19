import { useState } from "react";
import { Bell, MessageSquare, ChevronDown, ChevronUp, Sparkles, Clock, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  description: string;
  gptExplanation?: string;
  timestamp: string;
  camera: string;
  location: string;
  acknowledged: boolean;
}

interface AlertPanelProps {
  alerts: Alert[];
  onAcknowledge?: (id: string) => void;
}

export const AlertPanel = ({ alerts, onAcknowledge }: AlertPanelProps) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getAlertStyle = (type: Alert["type"]) => {
    switch (type) {
      case "critical":
        return {
          border: "border-destructive/50",
          bg: "bg-destructive/5",
          icon: "bg-destructive text-destructive-foreground",
          glow: "glow-destructive",
        };
      case "warning":
        return {
          border: "border-warning/50",
          bg: "bg-warning/5",
          icon: "bg-warning text-warning-foreground",
          glow: "glow-warning",
        };
      default:
        return {
          border: "border-primary/50",
          bg: "bg-primary/5",
          icon: "bg-primary text-primary-foreground",
          glow: "glow-primary",
        };
    }
  };

  return (
    <div className="glass-panel p-4 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center relative">
            <Bell className="w-4 h-4 text-destructive" />
            {alerts.filter(a => !a.acknowledged).length > 0 && (
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center font-mono">
                {alerts.filter(a => !a.acknowledged).length}
              </div>
            )}
          </div>
          <div>
            <h2 className="font-semibold text-sm">Alert Feed</h2>
            <p className="text-xs text-muted-foreground font-mono">GPT-Enhanced Analysis</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {alerts.map((alert, index) => {
          const style = getAlertStyle(alert.type);
          const isExpanded = expandedId === alert.id;
          
          return (
            <div
              key={alert.id}
              className={cn(
                "rounded-lg border p-3 transition-all duration-300 animate-slide-in",
                style.border,
                style.bg,
                !alert.acknowledged && alert.type === "critical" && "animate-pulse-glow"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-3">
                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0", style.icon)}>
                  <Bell className="w-4 h-4" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium text-sm">{alert.title}</h3>
                    <span className={cn(
                      "text-xs font-mono px-1.5 py-0.5 rounded uppercase",
                      style.icon
                    )}>
                      {alert.type}
                    </span>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mt-1">{alert.description}</p>
                  
                  <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span className="font-mono">{alert.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{alert.location}</span>
                    </div>
                  </div>

                  {/* GPT Explanation Toggle */}
                  {alert.gptExplanation && (
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : alert.id)}
                      className="flex items-center gap-1 mt-3 text-xs text-primary hover:text-primary/80 transition-colors"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>AI Analysis</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3 h-3" />
                      ) : (
                        <ChevronDown className="w-3 h-3" />
                      )}
                    </button>
                  )}

                  {/* Expandable GPT Explanation */}
                  {isExpanded && alert.gptExplanation && (
                    <div className="mt-3 p-3 rounded-lg bg-secondary/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <MessageSquare className="w-3.5 h-3.5 text-primary" />
                        <span className="text-xs font-medium text-primary">GPT Explanation</span>
                      </div>
                      <p className="text-xs text-foreground/90 leading-relaxed">
                        {alert.gptExplanation}
                      </p>
                    </div>
                  )}

                  {/* Acknowledge button */}
                  {!alert.acknowledged && (
                    <button
                      onClick={() => onAcknowledge?.(alert.id)}
                      className="mt-3 text-xs px-3 py-1.5 rounded bg-secondary hover:bg-secondary/80 transition-colors font-medium"
                    >
                      Acknowledge
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
