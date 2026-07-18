import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { useStadium } from '../context/StadiumContext';
import { Sun, Moon, Info, Sparkles } from 'lucide-react';

// Stand component for the 3D view
const Stand3D: React.FC<{
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  size: [number, number, number];
  label: string;
  onClick: () => void;
  isSelected: boolean;
}> = ({ position, rotation, color, size, label, onClick, isSelected }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <mesh
      position={position}
      rotation={rotation}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={isSelected ? '#38BDF8' : color}
        roughness={0.2}
        metalness={0.8}
        emissive={isSelected ? '#38BDF8' : color}
        emissiveIntensity={hovered ? 0.6 : isSelected ? 0.4 : 0.1}
        wireframe={false}
      />
    </mesh>
  );
};

// 3D Stadium Field & Setup
const StadiumScene: React.FC<{
  selectedZone: string | null;
  onSelectZone: (id: string) => void;
  isNight: boolean;
  zones: any[];
}> = ({ selectedZone, onSelectZone, isNight, zones }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return '#EF4444';
      case 'high': return '#F59E0B';
      case 'moderate': return '#eab308';
      case 'normal':
      default:
        return '#22C55E';
    }
  };

  // Find dynamic colors from state
  const northColor = getStatusColor(zones.find(z => z.id === 'ZN-N02')?.status || 'normal');
  const eastColor = getStatusColor(zones.find(z => z.id === 'ZN-E02')?.status || 'normal');
  const southColor = getStatusColor(zones.find(z => z.id === 'ZN-S02')?.status || 'normal');
  const westColor = getStatusColor(zones.find(z => z.id === 'ZN-W02')?.status || 'normal');

  return (
    <>
      {/* Lights */}
      <ambientLight intensity={isNight ? 0.3 : 0.8} />
      <pointLight position={[10, 15, 10]} intensity={isNight ? 1.5 : 1} color="#38BDF8" castShadow />
      <directionalLight position={[-10, 20, -10]} intensity={isNight ? 0.5 : 1.2} />

      {/* Soccer Pitch Field */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial color="#0c1e30" roughness={0.9} />
      </mesh>

      {/* Field Lines Wireframe */}
      <gridHelper args={[12, 12, '#1E293B', '#1E293B']} position={[0, -0.05, 0]} />

      {/* Stands */}
      {/* North Stand */}
      <Stand3D
        position={[0, 1, -5.2]}
        rotation={[0.3, 0, 0]}
        size={[12, 2.2, 1.5]}
        color={northColor}
        label="North"
        isSelected={selectedZone === 'ZN-N02'}
        onClick={() => onSelectZone('ZN-N02')}
      />

      {/* South Stand */}
      <Stand3D
        position={[0, 1, 5.2]}
        rotation={[-0.3, 0, 0]}
        size={[12, 2.2, 1.5]}
        color={southColor}
        label="South"
        isSelected={selectedZone === 'ZN-S02'}
        onClick={() => onSelectZone('ZN-S02')}
      />

      {/* East Stand */}
      <Stand3D
        position={[7.2, 1, 0]}
        rotation={[0, 0, 0.3]}
        size={[1.5, 2.2, 8]}
        color={eastColor}
        label="East"
        isSelected={selectedZone === 'ZN-E02'}
        onClick={() => onSelectZone('ZN-E02')}
      />

      {/* West Stand */}
      <Stand3D
        position={[-7.2, 1, 0]}
        rotation={[0, 0, -0.3]}
        size={[1.5, 2.2, 8]}
        color={westColor}
        label="West"
        isSelected={selectedZone === 'ZN-W02'}
        onClick={() => onSelectZone('ZN-W02')}
      />

      {/* Floor / Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#07111F" roughness={1.0} />
      </mesh>
    </>
  );
};

export const Stadium3D: React.FC = () => {
  const { zones } = useStadium();
  const [selectedZone, setSelectedZone] = useState<string | null>('ZN-E02');
  const [isNight, setIsNight] = useState(true);
  const [webGlSupported, setWebGlSupported] = useState(true);

  const handleSelectZone = (id: string) => {
    setSelectedZone(id);
  };

  const zoneDetails = zones.find(z => z.id === selectedZone);

  return (
    <div className="bg-[#111F33]/40 border border-[#1E293B] rounded-xl p-5 backdrop-blur-md flex flex-col xl:flex-row gap-6">
      
      {/* 3D Canvas Box */}
      <div className="xl:col-span-2 flex-1 bg-[#07111F]/80 border border-[#1E293B] rounded-lg relative min-h-[400px] overflow-hidden flex flex-col justify-between p-4">
        
        {/* Toolbar UI Overlay */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest">
              3D Digital Twin Viewer
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setIsNight(!isNight)}
              className="p-2 rounded bg-[#111F33] border border-[#1E293B] text-slate-400 hover:text-slate-100 transition"
              title={isNight ? 'Switch to Day Light' : 'Switch to Night Lights'}
            >
              {isNight ? <Moon className="w-4 h-4 text-sky-400" /> : <Sun className="w-4 h-4 text-[#F59E0B]" />}
            </button>
          </div>
        </div>

        {/* 3D Viewport */}
        <div className="absolute inset-0 flex items-center justify-center pt-10 pb-8">
          {webGlSupported ? (
            <Canvas shadows className="w-full h-full cursor-grab active:cursor-grabbing">
              <PerspectiveCamera makeDefault position={[0, 8, 14]} fov={50} />
              <Suspense fallback={null}>
                <StadiumScene
                  selectedZone={selectedZone}
                  onSelectZone={handleSelectZone}
                  isNight={isNight}
                  zones={zones}
                />
              </Suspense>
              <OrbitControls 
                enableDamping 
                dampingFactor={0.05}
                maxPolarAngle={Math.PI / 2.1} 
                minDistance={5}
                maxDistance={22}
              />
            </Canvas>
          ) : (
            <div className="text-slate-500 font-mono text-xs">
              WebGL not supported or disabled.
            </div>
          )}
        </div>

        {/* View instruction */}
        <div className="z-10 flex items-center justify-between text-[10px] text-slate-500 font-mono">
          <span>◄ Rotate: Left Click + Drag | Pan: Right Click + Drag | Zoom: Scroll ►</span>
          <span className="text-sky-400">MetLife Venue Twin v1.0</span>
        </div>
      </div>

      {/* Details sidebar Panel */}
      <div className="w-full xl:w-80 bg-[#07111F]/80 border border-[#1E293B] rounded-lg p-4 flex flex-col justify-between">
        {zoneDetails ? (
          <div>
            <div className="pb-3 border-b border-[#1E293B] flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-200 uppercase font-mono">{zoneDetails.name}</h4>
                <p className="text-[10px] text-slate-400 font-mono">3D Mesh Sector ID: {zoneDetails.id}</p>
              </div>
            </div>

            <div className="mt-4 space-y-3 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Zone Density:</span>
                <span className={`font-bold ${
                  zoneDetails.status === 'critical' ? 'text-[#EF4444]' : zoneDetails.status === 'high' ? 'text-[#F59E0B]' : 'text-[#22C55E]'
                }`}>{zoneDetails.status.toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Head Count:</span>
                <span className="text-slate-200 font-bold">{zoneDetails.crowdCount} / {zoneDetails.capacity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Safety Index:</span>
                <span className="text-slate-200 font-bold">{100 - zoneDetails.riskScore}%</span>
              </div>
            </div>

            <div className="mt-6 bg-[#111F33] p-3 border border-[#1E293B] rounded-lg">
              <span className="text-[10px] font-bold text-sky-400 tracking-wider flex items-center gap-1 font-mono uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5" /> 3D Spatial recommendation
              </span>
              <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                Sector occupancy stands at {Math.round(zoneDetails.crowdCount / zoneDetails.capacity * 100)}%. AI CCTV monitors show normal transit levels inside egress routes. Restroom queues are running at {zoneDetails.id === 'ZN-E02' ? 'high' : 'normal'} load.
              </p>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500 font-mono text-xs">
            Select a stand in the 3D viewport to inspect
          </div>
        )}
      </div>
    </div>
  );
};
export default Stadium3D;
