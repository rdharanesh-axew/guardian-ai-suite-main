import { Cpu, HardDrive, Wifi, Zap, Camera, Brain, Shield } from "lucide-react";
import { StatusIndicator } from "./StatusIndicator";
import { cn } from "@/lib/utils";

interface SystemStatsProps {
  cpuUsage: number;
  memoryUsage: number;
  networkLatency: number;
  activeCameras: number;
  totalCameras: number;
  modelsLoaded: number;
  detectedThreats: number;
}

export const SystemStats = ({
  cpuUsage,
  memoryUsage,
  networkLatency,
  activeCameras,
  totalCameras,
  modelsLoaded,
  detectedThreats,
}: SystemStatsProps) => {
  const stats = [
    {
      icon: Cpu,
      label: "CPU",
      value: `${cpuUsage}%`,
      color: cpuUsage > 80 ? "text-destructive" : cpuUsage > 60 ? "text-warning" : "text-success",
      barColor: cpuUsage > 80 ? "bg-destructive" : cpuUsage > 60 ? "bg-warning" : "bg-success",
      percentage: cpuUsage,
    },
    {
      icon: HardDrive,
      label: "Memory",
      value: `${memoryUsage}%`,
      color: memoryUsage > 80 ? "text-destructive" : memoryUsage > 60 ? "text-warning" : "text-success",
      barColor: memoryUsage > 80 ? "bg-destructive" : memoryUsage > 60 ? "bg-warning" : "bg-success",
      percentage: memoryUsage,
    },
    {
      icon: Wifi,
      label: "Latency",
      value: `${networkLatency}ms`,
      color: networkLatency > 100 ? "text-destructive" : networkLatency > 50 ? "text-warning" : "text-success",
      barColor: networkLatency > 100 ? "bg-destructive" : networkLatency > 50 ? "bg-warning" : "bg-success",
      percentage: Math.min(100, networkLatency),
    },
  ];

  return (
    <div className="glass-panel p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Zap className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-sm">System Status</h2>
            <p className="text-xs text-muted-foreground font-mono">All systems operational</p>
          </div>
        </div>
        <StatusIndicator status="online" />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="p-3 rounded-lg bg-secondary/30 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Camera className="w-3.5 h-3.5 text-primary" />
          </div>
          <div className="text-xl font-bold font-mono text-primary">{activeCameras}/{totalCameras}</div>
          <div className="text-xs text-muted-foreground">Cameras</div>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Brain className="w-3.5 h-3.5 text-accent-foreground" />
          </div>
          <div className="text-xl font-bold font-mono text-accent-foreground">{modelsLoaded}</div>
          <div className="text-xs text-muted-foreground">AI Models</div>
        </div>
        <div className="p-3 rounded-lg bg-secondary/30 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Shield className="w-3.5 h-3.5 text-destructive" />
          </div>
          <div className="text-xl font-bold font-mono text-destructive">{detectedThreats}</div>
          <div className="text-xs text-muted-foreground">Threats</div>
        </div>
      </div>

      {/* Resource Bars */}
      <div className="space-y-3">
        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <stat.icon className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
              <span className={cn("text-xs font-mono font-medium", stat.color)}>
                {stat.value}
              </span>
            </div>
            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all duration-500", stat.barColor)}
                style={{ width: `${stat.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
