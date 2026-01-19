import { Camera, Cpu, Brain, MessageSquare, Database, Shield, ArrowRight, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export const ArchitectureView = () => {
  const components = [
    {
      id: "cameras",
      icon: Camera,
      label: "CCTV Network",
      description: "HD Video Streams",
      color: "bg-primary/20 text-primary border-primary/30",
    },
    {
      id: "preprocessing",
      icon: Cpu,
      label: "Pre-processing",
      description: "Frame Extraction & Enhancement",
      color: "bg-secondary text-secondary-foreground border-border",
    },
    {
      id: "facenet",
      icon: Shield,
      label: "FaceNet",
      description: "Face Detection & Recognition",
      color: "bg-success/20 text-success border-success/30",
    },
    {
      id: "lstm",
      icon: Brain,
      label: "LSTM Network",
      description: "Behavior Sequence Analysis",
      color: "bg-warning/20 text-warning border-warning/30",
    },
    {
      id: "gpt",
      icon: MessageSquare,
      label: "GPT Engine",
      description: "Natural Language Alerts",
      color: "bg-accent text-accent-foreground border-accent-foreground/30",
    },
    {
      id: "database",
      icon: Database,
      label: "Database",
      description: "Events & Face Embeddings",
      color: "bg-muted text-muted-foreground border-border",
    },
  ];

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Zap className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h2 className="font-semibold">System Architecture</h2>
          <p className="text-xs text-muted-foreground font-mono">AI-Powered Crime Detection Pipeline</p>
        </div>
      </div>

      {/* Pipeline Visualization */}
      <div className="relative">
        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-4">
          {components.map((component, index) => (
            <div key={component.id} className="flex items-center">
              <div className={cn(
                "flex flex-col items-center p-4 rounded-xl border min-w-[120px] transition-all hover:scale-105",
                component.color
              )}>
                <component.icon className="w-8 h-8 mb-2" />
                <span className="text-xs font-semibold text-center">{component.label}</span>
                <span className="text-xs opacity-70 text-center mt-1">{component.description}</span>
              </div>
              {index < components.length - 1 && (
                <ArrowRight className="w-6 h-6 text-muted-foreground mx-2 flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Technical Details */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
            <Shield className="w-4 h-4 text-success" />
            FaceNet Model
          </h3>
          <ul className="text-xs text-muted-foreground space-y-1 font-mono">
            <li>• 128-dim embeddings</li>
            <li>• Triplet loss training</li>
            <li>• 99.63% LFW accuracy</li>
            <li>• Real-time inference</li>
          </ul>
        </div>
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
            <Brain className="w-4 h-4 text-warning" />
            LSTM Network
          </h3>
          <ul className="text-xs text-muted-foreground space-y-1 font-mono">
            <li>• 256 hidden units</li>
            <li>• 30-frame sequences</li>
            <li>• Bidirectional layers</li>
            <li>• Attention mechanism</li>
          </ul>
        </div>
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-primary" />
            GPT Integration
          </h3>
          <ul className="text-xs text-muted-foreground space-y-1 font-mono">
            <li>• Context-aware prompts</li>
            <li>• Structured outputs</li>
            <li>• Multi-language support</li>
            <li>• Severity classification</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
