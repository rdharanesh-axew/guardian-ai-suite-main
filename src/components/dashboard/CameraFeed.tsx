import { useState, useEffect } from "react";
import { StatusIndicator } from "./StatusIndicator";
import { Camera, Users, AlertTriangle, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Detection {
  id: string;
  type: "face" | "person" | "suspicious";
  confidence: number;
  bbox: { x: number; y: number; w: number; h: number };
  label?: string;
}

interface CameraFeedProps {
  id: string;
  name: string;
  location: string;
  status: "online" | "warning" | "alert" | "offline";
  detections?: Detection[];
  onMaximize?: () => void;
}

export const CameraFeed = ({ id, name, location, status, detections = [], onMaximize }: CameraFeedProps) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hasAlert = detections.some(d => d.type === "suspicious");

  return (
    <div className={cn(
      "glass-panel overflow-hidden group relative",
      hasAlert && "ring-1 ring-destructive/50"
    )}>
      {/* Camera viewport */}
      <div className="relative aspect-video bg-gradient-to-br from-secondary to-background overflow-hidden">
        {/* Scan line effect */}
        <div className="absolute inset-0 scan-line pointer-events-none opacity-30" />
        
        {/* Grid overlay */}
        <div className="absolute inset-0 grid-overlay pointer-events-none" />

        {/* Simulated camera view */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Camera className="w-16 h-16 text-muted-foreground/20" />
        </div>

        {/* Detection boxes */}
        {detections.map((detection) => (
          <div
            key={detection.id}
            className={cn(
              detection.type === "suspicious" ? "alert-box" : "detection-box"
            )}
            style={{
              left: `${detection.bbox.x}%`,
              top: `${detection.bbox.y}%`,
              width: `${detection.bbox.w}%`,
              height: `${detection.bbox.h}%`,
            }}
          >
            <div className={cn(
              "absolute -top-6 left-0 text-xs font-mono px-1 py-0.5 rounded",
              detection.type === "suspicious" 
                ? "bg-destructive text-destructive-foreground" 
                : "bg-primary text-primary-foreground"
            )}>
              {detection.label || detection.type} {(detection.confidence * 100).toFixed(0)}%
            </div>
          </div>
        ))}

        {/* Timestamp overlay */}
        <div className="absolute bottom-2 right-2 font-mono text-xs text-primary/80 bg-background/60 px-2 py-1 rounded">
          {currentTime.toLocaleTimeString()}
        </div>

        {/* Camera ID */}
        <div className="absolute top-2 left-2 font-mono text-xs text-muted-foreground bg-background/60 px-2 py-1 rounded flex items-center gap-2">
          <span className="text-primary">CAM</span>
          <span>{id}</span>
        </div>

        {/* Maximize button */}
        <button
          onClick={onMaximize}
          className="absolute top-2 right-2 p-2 bg-background/60 rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background/80"
        >
          <Maximize2 className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Info bar */}
      <div className="p-3 border-t border-border/50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-sm text-foreground">{name}</h3>
            <p className="text-xs text-muted-foreground">{location}</p>
          </div>
          <div className="flex items-center gap-3">
            {detections.length > 0 && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="w-3.5 h-3.5" />
                <span className="font-mono">{detections.filter(d => d.type === "person" || d.type === "face").length}</span>
              </div>
            )}
            {hasAlert && (
              <div className="flex items-center gap-1 text-xs text-destructive">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span className="font-mono">{detections.filter(d => d.type === "suspicious").length}</span>
              </div>
            )}
            <StatusIndicator status={status} size="sm" />
          </div>
        </div>
      </div>
    </div>
  );
};
