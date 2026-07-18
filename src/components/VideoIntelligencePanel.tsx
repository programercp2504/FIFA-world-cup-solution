import React, { useState, useEffect } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Video, ShieldAlert, Cpu, Check, AlertOctagon } from 'lucide-react';

interface CameraFeed {
  id: string;
  name: string;
  sector: string;
  status: 'active' | 'offline';
  aiTags: string[];
  simulatedDetections: string[];
  gridCoords: { x: number; y: number; w: number; h: number; label: string }[];
}

export const VideoIntelligencePanel: React.FC = () => {
  const { logIncident, stadiumState } = useStadium();
  const [selectedCamId, setSelectedCamId] = useState('CAM-E-204');
  const [feedLogs, setFeedLogs] = useState<string[]>([]);
  const [detectorStatus, setDetectorStatus] = useState(true);

  const cameraFeeds: CameraFeed[] = [
    {
      id: 'CAM-E-204',
      name: 'East Stand Upper Access stairs E3',
      sector: 'East Stand',
      status: 'active',
      aiTags: ['Anomaly Alert', 'Fight probability: 92%'],
      simulatedDetections: ['Crowd density spikes', 'Aggressive posture identified'],
      gridCoords: [
        { x: 30, y: 40, w: 40, h: 50, label: 'Altercation (ESP vs ARG jersey)' },
        { x: 120, y: 80, w: 30, h: 40, label: 'Crowd density critical' }
      ]
    },
    {
      id: 'CAM-G9-01',
      name: 'Gate 9 Checkpoint Queue Line A',
      sector: 'Gate 9 Plaza',
      status: 'active',
      aiTags: ['Wait Time: 28m', 'Heat Exhaustion Risk'],
      simulatedDetections: ['Queue bottleneck', 'Stretcher space corridor blocked'],
      gridCoords: [
        { x: 50, y: 60, w: 80, h: 30, label: 'Congested wait queue line' },
        { x: 10, y: 20, w: 20, h: 35, label: 'Emergency corridor blocked' }
      ]
    },
    {
      id: 'CAM-W-302',
      name: 'West Exit Tunnel Egress Corridor 18',
      sector: 'West Stand',
      status: 'active',
      aiTags: ['Egress Obstruction', 'Door blocked'],
      simulatedDetections: ['Blocked fire doors', 'Fallen spectator detected'],
      gridCoords: [
        { x: 90, y: 30, w: 50, h: 60, label: 'Object Obstruction: Cart container' }
      ]
    },
    {
      id: 'CAM-VIP-01',
      name: 'VIP Private Entrance Gate 5 Lobby',
      sector: 'VIP Section',
      status: 'active',
      aiTags: ['Secure Zone Clear'],
      simulatedDetections: [],
      gridCoords: []
    }
  ];

  const activeFeed = cameraFeeds.find(c => c.id === selectedCamId) || cameraFeeds[0];

  // Tick loop simulating AI detections triggering log Incident events
  useEffect(() => {
    if (!detectorStatus || stadiumState.simulationSpeed === 'paused') return;

    const interval = setInterval(() => {
      // Small chance to auto trigger incident via video analytics
      if (Math.random() > 0.9) {
        const events = [
          { category: 'Lost Child', location: 'Concourse Food Court North', desc: 'AI Object tracking: Unattended minor detected near food stall B3.' },
          { category: 'Blocked Exit', location: 'West Gate 18 Corridor', desc: 'AI Vision analysis: Metal debris container blocking fire exit stairwell.' },
          { category: 'Unauthorized Access', location: 'VIP Council Lounge Entrance', desc: 'Restricted area intrusion: Fan without matching credential collar passed VIP gate.' }
        ];
        const randomEvent = events[Math.floor(Math.random() * events.length)];
        
        logIncident({
          category: randomEvent.category as any,
          location: randomEvent.location,
          severity: 'medium',
          description: randomEvent.desc,
          assignedTeam: 'Tactical Steward Unit 5'
        });

        setFeedLogs(prev => [
          `[${new Date().toLocaleTimeString()}] Video Analytics triggered alert: ${randomEvent.category} at ${randomEvent.location}`,
          ...prev.slice(0, 9)
        ]);
      }
    }, 9000);

    return () => clearInterval(interval);
  }, [detectorStatus, stadiumState.simulationSpeed]);

  return (
    <div className="bg-[#111F33]/85 border border-[#1E293B] rounded-xl p-5 shadow-lg relative backdrop-blur-md flex flex-col xl:flex-row gap-6">
      
      {/* CCTV Screen Viewport simulator */}
      <div className="flex-1 bg-[#07111F] rounded-lg border border-[#1E293B] overflow-hidden flex flex-col justify-between min-h-[350px] relative p-3">
        
        {/* Status headers overlay */}
        <div className="flex items-center justify-between z-10 bg-slate-950/80 px-3 py-1.5 rounded border border-[#1E293B] select-none text-[10px] font-mono">
          <div className="flex items-center gap-2">
            <Video className="w-4.5 h-4.5 text-[#EF4444] animate-pulse" />
            <span className="text-slate-200 font-bold uppercase">{activeFeed.id} FEED</span>
          </div>
          <span className="text-emerald-400">TELEMETRY STREAM: 60FPS</span>
        </div>

        {/* CCTV Grid View simulator */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4">
          <div className="w-full h-full border border-slate-900/60 relative">
            
            {/* Grid overlay */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-10 border-slate-800">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="border border-slate-700"></div>
              ))}
            </div>

            {/* Bounding box projections */}
            {detectorStatus && activeFeed.gridCoords.map((box, idx) => (
              <div
                key={idx}
                className="absolute border border-red-500 bg-red-500/10 p-1 flex flex-col justify-between"
                style={{
                  left: `${box.x}px`,
                  top: `${box.y}px`,
                  width: `${box.w}px`,
                  height: `${box.h}px`,
                  boxShadow: '0 0 10px rgba(239, 68, 68, 0.4)'
                }}
              >
                <span className="text-[7px] font-mono text-red-400 font-extrabold uppercase bg-slate-950/90 py-0.5 px-1 rounded inline-block whitespace-nowrap">
                  {box.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Diagnostics logs overlay */}
        <div className="z-10 bg-slate-950/80 p-2.5 rounded border border-[#1E293B] font-mono text-[9px] text-[#38BDF8]">
          <p>STADIUMLINK_TARGET: metlife_vision_edge_node_42</p>
          <p>VERTEX_AI_MODEL: edge_crowd_detector_yolov8 (CONFIDENCE: 92%)</p>
        </div>
      </div>

      {/* Control panel list */}
      <div className="w-full xl:w-80 flex flex-col justify-between">
        <div>
          <div className="pb-3 border-b border-[#1E293B] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cpu className="w-4.5 h-4.5 text-sky-400" />
              <h4 className="text-xs font-bold text-slate-200 font-mono uppercase">AI Video Intelligence</h4>
            </div>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={detectorStatus}
                onChange={() => setDetectorStatus(!detectorStatus)}
                className="rounded bg-[#111F33] border-[#1E293B] text-sky-500 w-3.5 h-3.5 focus:ring-sky-500"
              />
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">AI Vision ON</span>
            </label>
          </div>

          {/* Camera Selection */}
          <div className="mt-3 space-y-1.5">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold block">Edge Sensors</span>
            {cameraFeeds.map((cam) => (
              <button
                key={cam.id}
                onClick={() => setSelectedCamId(cam.id)}
                className={`w-full p-2 rounded text-left border flex items-center justify-between transition ${
                  selectedCamId === cam.id
                    ? 'bg-sky-500/10 border-sky-500/30 text-sky-400 font-bold'
                    : 'bg-transparent border-[#1E293B] text-slate-400 hover:text-slate-200'
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono block">{cam.id}</span>
                  <span className="text-[9px] font-sans block truncate w-48 text-slate-400">{cam.name}</span>
                </div>
                {cam.aiTags.length > 0 && (
                  <span className="w-2 h-2 rounded-full bg-[#EF4444]"></span>
                )}
              </button>
            ))}
          </div>

          {/* Auto triggers log */}
          <div className="mt-4">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold block mb-1">Detections Log</span>
            <div className="bg-[#07111F] border border-[#1E293B] rounded p-2 text-[9px] font-mono text-slate-400 max-h-[110px] overflow-y-auto space-y-1">
              {feedLogs.length === 0 ? (
                <span className="text-slate-600 italic block py-2 text-center">Zero anomaly frames logged</span>
              ) : (
                feedLogs.map((log, index) => (
                  <p key={index} className="border-b border-[#1E293B]/50 pb-1 leading-normal">{log}</p>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Compatibility and architecture reference footer */}
        <div className="mt-4 pt-3 border-t border-[#1E293B] text-[9px] text-slate-500 leading-normal font-sans">
          <strong>Production Cloud Setup Note:</strong> Compatible with Vertex AI Vision API stream pipelines, Pub/Sub message buses, and Google Cloud Run event ingestion.
        </div>
      </div>
    </div>
  );
};
export default VideoIntelligencePanel;
