import { User, Shield, AlertTriangle, Clock, Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface RecognizedFace {
  id: string;
  name: string;
  confidence: number;
  status: "authorized" | "unknown" | "watchlist";
  lastSeen: string;
  camera: string;
  embedding?: number[];
}

interface FaceRecognitionPanelProps {
  faces: RecognizedFace[];
}

export const FaceRecognitionPanel = ({ faces }: FaceRecognitionPanelProps) => {
  const getStatusConfig = (status: RecognizedFace["status"]) => {
    switch (status) {
      case "authorized":
        return { icon: Shield, color: "text-success", bg: "bg-success/10", label: "Authorized" };
      case "watchlist":
        return { icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10", label: "Watchlist" };
      default:
        return { icon: Search, color: "text-warning", bg: "bg-warning/10", label: "Unknown" };
    }
  };

  return (
    <div className="glass-panel p-4 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-sm">Face Recognition</h2>
            <p className="text-xs text-muted-foreground font-mono">FaceNet v2.1</p>
          </div>
        </div>
        <div className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
          {faces.length} DETECTED
        </div>
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
        {faces.map((face, index) => {
          const statusConfig = getStatusConfig(face.status);
          const StatusIcon = statusConfig.icon;
          
          return (
            <div
              key={face.id}
              className={cn(
                "p-3 rounded-lg border border-border/50 bg-secondary/30 animate-slide-in",
                face.status === "watchlist" && "border-destructive/30 bg-destructive/5"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-3">
                {/* Avatar placeholder */}
                <div className={cn(
                  "w-12 h-12 rounded-lg flex items-center justify-center",
                  statusConfig.bg
                )}>
                  <User className={cn("w-6 h-6", statusConfig.color)} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-sm truncate">{face.name}</h3>
                    <div className={cn(
                      "flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-mono",
                      statusConfig.bg, statusConfig.color
                    )}>
                      <StatusIcon className="w-3 h-3" />
                      {statusConfig.label}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <span className="text-primary font-mono">{(face.confidence * 100).toFixed(1)}%</span>
                      <span>match</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{face.lastSeen}</span>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center gap-1">
                    <span className="text-xs text-muted-foreground">Camera:</span>
                    <span className="text-xs font-mono text-primary">{face.camera}</span>
                  </div>

                  {/* Confidence bar */}
                  <div className="mt-2 h-1 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        face.status === "watchlist" ? "bg-destructive" : "bg-primary"
                      )}
                      style={{ width: `${face.confidence * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
