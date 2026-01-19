export const mockCameras = [
  {
    id: "CAM-001",
    name: "Main Entrance",
    location: "Building A, Floor 1",
    status: "online" as const,
    detections: [
      { id: "d1", type: "person" as const, confidence: 0.95, bbox: { x: 20, y: 30, w: 15, h: 35 }, label: "Person" },
      { id: "d2", type: "face" as const, confidence: 0.89, bbox: { x: 22, y: 32, w: 8, h: 10 }, label: "John Doe" },
    ],
  },
  {
    id: "CAM-002",
    name: "Parking Lot A",
    location: "Outdoor, North Side",
    status: "online" as const,
    detections: [
      { id: "d3", type: "suspicious" as const, confidence: 0.78, bbox: { x: 60, y: 45, w: 12, h: 30 }, label: "Suspicious" },
    ],
  },
  {
    id: "CAM-003",
    name: "Server Room",
    location: "Building B, Basement",
    status: "online" as const,
    detections: [],
  },
  {
    id: "CAM-004",
    name: "Emergency Exit",
    location: "Building A, Floor 2",
    status: "warning" as const,
    detections: [
      { id: "d4", type: "person" as const, confidence: 0.92, bbox: { x: 40, y: 25, w: 18, h: 40 }, label: "Person" },
    ],
  },
  {
    id: "CAM-005",
    name: "Reception Area",
    location: "Building A, Floor 1",
    status: "online" as const,
    detections: [
      { id: "d5", type: "face" as const, confidence: 0.97, bbox: { x: 30, y: 20, w: 10, h: 12 }, label: "Jane Smith" },
      { id: "d6", type: "person" as const, confidence: 0.94, bbox: { x: 28, y: 18, w: 14, h: 38 }, label: "Person" },
    ],
  },
  {
    id: "CAM-006",
    name: "Warehouse",
    location: "Building C, Ground",
    status: "alert" as const,
    detections: [
      { id: "d7", type: "suspicious" as const, confidence: 0.85, bbox: { x: 50, y: 35, w: 20, h: 45 }, label: "Intrusion" },
    ],
  },
];

export const mockFaces = [
  {
    id: "f1",
    name: "John Doe",
    confidence: 0.94,
    status: "authorized" as const,
    lastSeen: "2 min ago",
    camera: "CAM-001",
  },
  {
    id: "f2",
    name: "Unknown Person",
    confidence: 0.45,
    status: "unknown" as const,
    lastSeen: "5 min ago",
    camera: "CAM-002",
  },
  {
    id: "f3",
    name: "Jane Smith",
    confidence: 0.97,
    status: "authorized" as const,
    lastSeen: "1 min ago",
    camera: "CAM-005",
  },
  {
    id: "f4",
    name: "Mark Wilson",
    confidence: 0.88,
    status: "watchlist" as const,
    lastSeen: "3 min ago",
    camera: "CAM-006",
  },
];

export const mockBehaviors = [
  {
    id: "b1",
    timestamp: "14:32:15",
    behavior: "Loitering detected",
    riskScore: 0.72,
    camera: "CAM-002",
    sequence: [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.72, 0.71, 0.7, 0.68],
  },
  {
    id: "b2",
    timestamp: "14:30:42",
    behavior: "Aggressive movement pattern",
    riskScore: 0.85,
    camera: "CAM-006",
    sequence: [0.1, 0.2, 0.4, 0.6, 0.75, 0.8, 0.85, 0.84, 0.82, 0.8],
  },
  {
    id: "b3",
    timestamp: "14:28:19",
    behavior: "Normal walking pattern",
    riskScore: 0.15,
    camera: "CAM-001",
    sequence: [0.1, 0.12, 0.14, 0.15, 0.14, 0.13, 0.15, 0.16, 0.14, 0.15],
  },
  {
    id: "b4",
    timestamp: "14:25:33",
    behavior: "Sudden running detected",
    riskScore: 0.58,
    camera: "CAM-004",
    sequence: [0.2, 0.25, 0.35, 0.45, 0.55, 0.58, 0.56, 0.54, 0.52, 0.5],
  },
  {
    id: "b5",
    timestamp: "14:22:07",
    behavior: "Unusual gathering",
    riskScore: 0.65,
    camera: "CAM-002",
    sequence: [0.3, 0.35, 0.4, 0.5, 0.55, 0.6, 0.65, 0.64, 0.62, 0.6],
  },
];

export const mockAlerts = [
  {
    id: "a1",
    type: "critical" as const,
    title: "Potential Intrusion Detected",
    description: "Unauthorized person detected in restricted warehouse area with aggressive movement patterns.",
    gptExplanation: "The system has detected an individual in the warehouse (CAM-006) exhibiting behavior patterns consistent with unauthorized entry. The subject bypassed the normal entry point and is moving erratically between storage areas. The LSTM model indicates a 85% probability of criminal intent based on trajectory analysis. Immediate security response is recommended. The individual's face does not match any authorized personnel in the database.",
    timestamp: "14:30:42",
    camera: "CAM-006",
    location: "Warehouse, Building C",
    acknowledged: false,
  },
  {
    id: "a2",
    type: "warning" as const,
    title: "Watchlist Individual Identified",
    description: "Known watchlist subject 'Mark Wilson' detected near warehouse entrance.",
    gptExplanation: "FaceNet has identified Mark Wilson (Watchlist ID: WL-2847) with 88% confidence near the warehouse entrance. Previous incidents associated with this individual include attempted theft (June 2024) and trespassing (March 2024). Current behavior shows purposeful movement toward the warehouse. Historical pattern analysis suggests elevated risk during current time window.",
    timestamp: "14:28:19",
    camera: "CAM-006",
    location: "Warehouse Entrance",
    acknowledged: false,
  },
  {
    id: "a3",
    type: "warning" as const,
    title: "Loitering Activity Detected",
    description: "Individual has been stationary in parking lot for extended period.",
    gptExplanation: "Behavioral analysis indicates an unidentified individual has remained in Parking Lot A for approximately 15 minutes without vehicle activity. The LSTM sequence model shows a gradual increase in suspicion score from 0.2 to 0.72, suggesting potential surveillance or waiting behavior. The subject appears to be monitoring the main entrance area.",
    timestamp: "14:25:33",
    camera: "CAM-002",
    location: "Parking Lot A",
    acknowledged: true,
  },
  {
    id: "a4",
    type: "info" as const,
    title: "After-Hours Access Recorded",
    description: "Authorized personnel accessed server room outside normal hours.",
    gptExplanation: "Jane Smith (Employee ID: EMP-1042) accessed the server room at 14:22. While this is outside regular maintenance hours, her access credentials are valid and she has appropriate clearance level. No anomalous behavior detected. This alert is logged for audit purposes only.",
    timestamp: "14:22:07",
    camera: "CAM-003",
    location: "Server Room, Building B",
    acknowledged: true,
  },
];

export const mockSystemStats = {
  cpuUsage: 67,
  memoryUsage: 54,
  networkLatency: 23,
  activeCameras: 5,
  totalCameras: 6,
  modelsLoaded: 3,
  detectedThreats: 2,
};
