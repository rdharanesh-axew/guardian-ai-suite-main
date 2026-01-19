import { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { CameraFeed } from "@/components/dashboard/CameraFeed";
import { FaceRecognitionPanel } from "@/components/dashboard/FaceRecognitionPanel";
import { BehaviorAnalysisPanel } from "@/components/dashboard/BehaviorAnalysisPanel";
import { AlertPanel } from "@/components/dashboard/AlertPanel";
import { SystemStats } from "@/components/dashboard/SystemStats";
import { ArchitectureView } from "@/components/dashboard/ArchitectureView";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  mockCameras, 
  mockFaces, 
  mockBehaviors, 
  mockAlerts, 
  mockSystemStats 
} from "@/data/mockData";
import { Camera, LayoutDashboard, Layers } from "lucide-react";

const Index = () => {
  const [alerts, setAlerts] = useState(mockAlerts);

  const handleAcknowledge = (id: string) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === id ? { ...alert, acknowledged: true } : alert
      )
    );
  };

  return (
    <div className="min-h-screen bg-background grid-overlay">
      <Header />
      
      <main className="p-6">
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="glass-panel mb-6 p-1">
            <TabsTrigger value="dashboard" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="cameras" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Camera className="w-4 h-4" />
              All Cameras
            </TabsTrigger>
            <TabsTrigger value="architecture" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Layers className="w-4 h-4" />
              Architecture
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6 animate-fade-in">
            {/* Top Row - Camera Grid + Stats */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              {/* Camera Grid */}
              <div className="xl:col-span-3">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockCameras.slice(0, 6).map((camera) => (
                    <CameraFeed
                      key={camera.id}
                      id={camera.id}
                      name={camera.name}
                      location={camera.location}
                      status={camera.status}
                      detections={camera.detections}
                    />
                  ))}
                </div>
              </div>

              {/* System Stats */}
              <div className="xl:col-span-1">
                <SystemStats {...mockSystemStats} />
              </div>
            </div>

            {/* Bottom Row - Analysis Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <FaceRecognitionPanel faces={mockFaces} />
              <BehaviorAnalysisPanel events={mockBehaviors} />
              <AlertPanel alerts={alerts} onAcknowledge={handleAcknowledge} />
            </div>
          </TabsContent>

          <TabsContent value="cameras" className="animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {mockCameras.map((camera) => (
                <CameraFeed
                  key={camera.id}
                  id={camera.id}
                  name={camera.name}
                  location={camera.location}
                  status={camera.status}
                  detections={camera.detections}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="architecture" className="animate-fade-in">
            <ArchitectureView />
            
            {/* Deployment Steps */}
            <div className="mt-6 glass-panel p-6">
              <h2 className="text-lg font-semibold mb-4">Deployment Guide</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    step: "01",
                    title: "Infrastructure Setup",
                    items: ["Deploy GPU servers (NVIDIA A100)", "Configure RTSP streams", "Set up Redis queue", "Initialize PostgreSQL"],
                  },
                  {
                    step: "02",
                    title: "Model Deployment",
                    items: ["Load FaceNet weights", "Initialize LSTM model", "Connect GPT API", "Warm up inference pipeline"],
                  },
                  {
                    step: "03",
                    title: "Integration",
                    items: ["Connect camera feeds", "Sync face database", "Configure alert rules", "Set up monitoring"],
                  },
                  {
                    step: "04",
                    title: "Go Live",
                    items: ["Run validation tests", "Enable real-time alerts", "Deploy dashboard", "Monitor performance"],
                  },
                ].map((phase) => (
                  <div key={phase.step} className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl font-bold font-mono text-primary">{phase.step}</span>
                      <h3 className="font-semibold text-sm">{phase.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {phase.items.map((item, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;
