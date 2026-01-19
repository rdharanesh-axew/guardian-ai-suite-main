import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status: "online" | "warning" | "alert" | "offline";
  label?: string;
  size?: "sm" | "md" | "lg";
}

export const StatusIndicator = ({ status, label, size = "md" }: StatusIndicatorProps) => {
  const sizeClasses = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-4 h-4",
  };

  const statusClasses = {
    online: "bg-success glow-success",
    warning: "bg-warning glow-warning",
    alert: "bg-destructive glow-destructive blink",
    offline: "bg-muted-foreground",
  };

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className={cn("rounded-full", sizeClasses[size], statusClasses[status])} />
        {status === "alert" && (
          <div className={cn("absolute inset-0 rounded-full bg-destructive pulse-ring")} />
        )}
      </div>
      {label && (
        <span className="text-sm font-mono text-muted-foreground uppercase tracking-wider">
          {label}
        </span>
      )}
    </div>
  );
};
