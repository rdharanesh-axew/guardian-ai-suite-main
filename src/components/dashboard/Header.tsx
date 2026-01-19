import { Shield, Bell, Settings, User } from "lucide-react";
import { StatusIndicator } from "./StatusIndicator";

export const Header = () => {
  return (
    <header className="glass-panel border-b border-border/50 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">
                <span className="text-gradient-primary">SENTINEL</span>
                <span className="text-muted-foreground font-normal ml-2 text-sm">AI</span>
              </h1>
              <p className="text-xs text-muted-foreground font-mono">Crime Detection System v3.0</p>
            </div>
          </div>
          
          <div className="h-8 w-px bg-border/50 mx-4" />
          
          <div className="flex items-center gap-6">
            <StatusIndicator status="online" label="System Active" />
            <StatusIndicator status="online" label="AI Models" />
            <StatusIndicator status="online" label="Database" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center font-mono">
              3
            </span>
          </button>
          <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
          <div className="h-6 w-px bg-border/50 mx-2" />
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary transition-colors">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium">Admin</p>
              <p className="text-xs text-muted-foreground font-mono">Operator</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
