import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Float, Environment, PerspectiveCamera, ContactShadows, useCursor, Box, Cylinder, Sphere, Torus, Cone } from '@react-three/drei';
import * as THREE from 'three';
import { STAGES } from '../constants';

interface GameSceneProps {
  currentStageIndex: number;
  isMoving: boolean;
  onMovementComplete: () => void;
  onStationClick: (index: number) => void;
}

// --- MATERIALS ---
const ConcreteMat = () => <meshStandardMaterial color="#94a3b8" roughness={0.7} />;
const SteelMat = () => <meshStandardMaterial color="#64748b" roughness={0.3} metalness={0.9} />;
const BlueWaterMat = () => <meshStandardMaterial color="#0ea5e9" roughness={0.1} transparent opacity={0.6} />;
const DirtyWaterMat = () => <meshStandardMaterial color="#0891b2" roughness={0.3} transparent opacity={0.8} />;
const SandMat = () => <meshStandardMaterial color="#facc15" roughness={1} />; // Yellow Sand
const CarbonMat = () => <meshStandardMaterial color="#1e293b" roughness={0.9} />; // Black Carbon
const ChlorineMat = () => <meshStandardMaterial color="#fde047" metalness={0.4} />; // Yellow Gas Tanks
const UvGlowMat = () => <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={2} />;
const ResinMat = () => <meshStandardMaterial color="#fca5a5" roughness={0.5} transparent opacity={0.9} />; // Pinkish Resins
const GlassMat = () => <meshPhysicalMaterial color="white" transmission={0.9} opacity={0.3} roughness={0} thickness={1} />;

// --- UTILS ---
const Rotator = ({ children, speed = 1, axis = 'y' }: { children?: React.ReactNode, speed?: number, axis?: 'x'|'y'|'z' }) => {
    const group = useRef<THREE.Group>(null);
    useFrame((state, delta) => {
        if (group.current) {
            if (axis === 'y') group.current.rotation.y += delta * speed;
            if (axis === 'z') group.current.rotation.z += delta * speed;
            if (axis === 'x') group.current.rotation.x += delta * speed;
        }
    });
    return <group ref={group}>{children}</group>;
}

// --- DETAILED STAGE MODELS ---

// 1. CAPTACIÓN: AZUD + POZO
const IntakeComplex = () => (
  <group position={[0, 1, 0]}>
    {/* AZUD (River Dam) - Left */}
    <group position={[-2.5, 0, 0]}>
         <Text position={[0, 2.8, 0]} fontSize={0.4} color="white">AZUD (PRESA)</Text>
         <mesh position={[0, 0, 0]}>
             <boxGeometry args={[3, 2, 4]} />
             <ConcreteMat />
         </mesh>
         <mesh position={[0, 0.8, 0]} rotation={[-Math.PI/2, 0, 0]}>
             <planeGeometry args={[2.8, 3.8]} />
             <BlueWaterMat />
         </mesh>
         {/* Spillway */}
         <mesh position={[1.6, 0.5, 0]} rotation={[0, 0, -0.5]}>
             <boxGeometry args={[1, 1.8, 4]} />
             <BlueWaterMat />
         </mesh>
    </group>

    {/* GROUNDWATER WELL (Pozo) - Right */}
    <group position={[2.5, 0, 0]}>
        <Text position={[0, 2.8, 0]} fontSize={0.4} color="white">POZO</Text>
        <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[1.2, 1.2, 3]} />
            <meshStandardMaterial color="#573a25" /> {/* Earth */}
        </mesh>
        <mesh position={[0, 2, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 2.5]} />
            <SteelMat />
        </mesh>
        <mesh position={[0, 3.2, 0]}>
            <boxGeometry args={[0.8, 0.8, 0.8]} />
            <meshStandardMaterial color="#ef4444" /> {/* Pump Motor */}
        </mesh>
    </group>
  </group>
);

// 2. PRETRATAMIENTO: REJAS + TAMIZ + DESSORRADOR
const PretreatmentComplex = () => (
    <group position={[0, 0.5, 0]}>
        {/* Channel Base */}
        <mesh position={[0, -0.5, 0]}>
            <boxGeometry args={[9, 1, 3]} />
            <ConcreteMat />
        </mesh>
        
        {/* A. REJAS (Desbaste) - Grueso */}
        <group position={[-3.5, 1, 0]}>
             <Text position={[0, 2, 0]} fontSize={0.3} color="white">DESBASTE (Rejas)</Text>
             {[...Array(5)].map((_, i) => (
                 <mesh key={i} position={[0, 0, (i-2)*0.4]} rotation={[0, 0, -0.3]}>
                     <boxGeometry args={[0.1, 1.8, 0.08]} />
                     <SteelMat />
                 </mesh>
             ))}
        </group>

        {/* B. TAMIZ (Malla Fina) */}
        <group position={[-0.5, 1, 0]}>
             <Text position={[0, 2, 0]} fontSize={0.3} color="white">TAMIZ (Malla)</Text>
             <mesh rotation={[0, 0, -0.3]}>
                 <boxGeometry args={[0.1, 1.8, 2.5]} />
                 <meshStandardMaterial color="#475569" transparent opacity={0.6} /> {/* Mesh look */}
             </mesh>
        </group>

        {/* C. DESSORRADOR (Longitudinal Channel) */}
        <group position={[3, 0.5, 0]}>
             <Text position={[0, 2, 0]} fontSize={0.3} color="white">DESSORRADOR</Text>
             <mesh position={[0, -0.2, 0]}>
                 <boxGeometry args={[3, 1, 2.5]} />
                 <ConcreteMat />
             </mesh>
             <mesh position={[0, 0.3, 0]} rotation={[-Math.PI/2, 0, 0]}>
                 <planeGeometry args={[2.8, 2.3]} />
                 <DirtyWaterMat />
             </mesh>
             {/* Scraper Bridge */}
             <mesh position={[0, 0.8, 0]}>
                 <boxGeometry args={[0.5, 0.2, 2.8]} />
                 <meshStandardMaterial color="#f59e0b" />
             </mesh>
        </group>
    </group>
);

// 3. QUÍMICA: COAGULACIÓN (Rápida) + FLOCULACIÓN (Lenta)
const CoagulationComplex = () => (
    <group position={[0, 1, 0]}>
        {/* Flash Mixer Tank */}
        <group position={[-2.5, 0, 0]}>
             <Text position={[0, 2.5, 0]} fontSize={0.3} color="white">MEZCLA RÁPIDA (Coag)</Text>
             <mesh>
                 <cylinderGeometry args={[1.2, 1.2, 2]} />
                 <ConcreteMat />
             </mesh>
             <Rotator speed={12}>
                 <mesh position={[0, 1, 0]}>
                     <cylinderGeometry args={[0.1, 0.1, 2]} />
                     <SteelMat />
                 </mesh>
                 <mesh position={[0, 0, 0]}>
                     <boxGeometry args={[0.8, 0.4, 0.1]} />
                     <meshStandardMaterial color="red" />
                 </mesh>
             </Rotator>
             {/* Chemical Dosing Fe/Al */}
             <mesh position={[-1, 1.5, 0]} rotation={[0,0, -0.5]}>
                 <cylinderGeometry args={[0.2, 0.2, 1]} />
                 <meshStandardMaterial color="#8b5cf6" />
             </mesh>
        </group>

        {/* Flocculator (Slow) */}
        <group position={[2.5, 0, 0]}>
             <Text position={[0, 2.5, 0]} fontSize={0.3} color="white">FLOCULACIÓN (Lenta)</Text>
             <mesh>
                 <boxGeometry args={[3.5, 1.5, 2.5]} />
                 <ConcreteMat />
             </mesh>
             {/* Paddle Wheels */}
             <Rotator speed={0.8} axis="z">
                 <group position={[0, 0.5, 0]}>
                     <mesh>
                         <cylinderGeometry args={[0.1, 0.1, 2.2]} rotation={[Math.PI/2, 0, 0]} />
                         <SteelMat />
                     </mesh>
                     {[0, 1, 2, 3].map(i => (
                         <mesh key={i} rotation={[0, 0, i * Math.PI/2]} position={[0, 0, 0]}>
                             <boxGeometry args={[0.1, 1.2, 2]} />
                             <meshStandardMaterial color="#fbbf24" />
                         </mesh>
                     ))}
                 </group>
             </Rotator>
        </group>
    </group>
);

// 4. DECANTACIÓN (Sedimentation Tank)
const SedimentationComplex = () => (
    <group position={[0, 0.5, 0]}>
        {/* Large Circular Clarifier */}
        <mesh>
            <cylinderGeometry args={[4, 3.5, 1.5, 32]} />
            <ConcreteMat />
        </mesh>
        <mesh position={[0, 0.7, 0]} rotation={[-Math.PI/2, 0, 0]}>
            <circleGeometry args={[3.8]} />
            <BlueWaterMat />
        </mesh>
        {/* Bridge */}
        <Rotator speed={0.2}>
            <group position={[0, 1, 0]}>
                <mesh>
                    <boxGeometry args={[8, 0.2, 0.5]} />
                    <SteelMat />
                </mesh>
                <mesh position={[0, -0.5, 0]}>
                     <boxGeometry args={[7.8, 1, 0.1]} />
                     <meshStandardMaterial color="#94a3b8" transparent opacity={0.5} />
                </mesh>
            </group>
        </Rotator>
        <Text position={[3, 2.5, 0]} fontSize={0.4} color="white">SEDIMENTACIÓN</Text>
        <Text position={[-3, 2.5, 0]} fontSize={0.4} color="white">DAF (Opcional)</Text>
    </group>
);

// 5. FILTRACIÓN: ARENA + CARBÓN
const FiltrationComplex = () => (
    <group position={[0, 1, 0]}>
        {/* Sand Filter */}
        <group position={[-2.5, 0, 0]}>
             <Text position={[0, 2, 0]} fontSize={0.3} color="yellow">FILTRO ARENA</Text>
             <mesh>
                 <boxGeometry args={[2.5, 2, 2.5]} />
                 <ConcreteMat />
             </mesh>
             <mesh position={[0, 1.01, 0]} rotation={[-Math.PI/2, 0, 0]}>
                 <planeGeometry args={[2.2, 2.2]} />
                 <SandMat />
             </mesh>
             {/* Backwash Pipes */}
             <mesh position={[1.2, 0, 0]} rotation={[0,0,Math.PI/2]}>
                <cylinderGeometry args={[0.1, 0.1, 1]} />
                <SteelMat />
             </mesh>
        </group>
        
        {/* Carbon Filter */}
        <group position={[2.5, 0, 0]}>
             <Text position={[0, 2, 0]} fontSize={0.3} color="black">CARBÓN ACTIVO</Text>
             <mesh>
                 <boxGeometry args={[2.5, 2, 2.5]} />
                 <SteelMat />
             </mesh>
             <mesh position={[0, 1.01, 0]} rotation={[-Math.PI/2, 0, 0]}>
                 <planeGeometry args={[2.2, 2.2]} />
                 <CarbonMat />
             </mesh>
        </group>
    </group>
);

// 6. DESINFECCIÓN: CLORO + UV
const DisinfectionComplex = () => (
    <group position={[0, 1, 0]}>
        {/* Chlorine Tanks */}
        <group position={[-2.5, 0, 0]}>
             <Text position={[0, 2.8, 0]} fontSize={0.3} color="#facc15">CLORO GAS</Text>
             {[-0.6, 0, 0.6].map((x, i) => (
                 <mesh key={i} position={[x, 1, 0]}>
                     <cylinderGeometry args={[0.3, 0.3, 2]} />
                     <ChlorineMat />
                 </mesh>
             ))}
             <mesh position={[0, 0, 0]}>
                 <boxGeometry args={[2.5, 0.5, 2]} />
                 <ConcreteMat />
             </mesh>
        </group>

        {/* UV Tunnel */}
        <group position={[2.5, 0.5, 0]}>
             <Text position={[0, 2, 0]} fontSize={0.3} color="#a78bfa">TÚNEL UV</Text>
             <mesh rotation={[0, 0, Math.PI/2]}>
                 <cylinderGeometry args={[0.8, 0.8, 3.5]} />
                 <SteelMat />
             </mesh>
             {/* Glowing Core */}
             <mesh rotation={[0, 0, Math.PI/2]}>
                 <cylinderGeometry args={[0.6, 0.6, 3.2]} />
                 <UvGlowMat />
             </mesh>
        </group>
    </group>
);

// 7. MEMBRANAS: RO + EDI
const MembraneComplex = () => (
    <group position={[0, 1.5, 0]}>
        <group position={[-2, 0, 0]}>
             <Text position={[0, 2.5, 0]} fontSize={0.3} color="white">ÓSMOSIS INVERSA</Text>
             {/* Pressure Vessels Rack */}
             <mesh position={[0, -1, 0]}>
                 <boxGeometry args={[3, 2, 0.5]} />
                 <SteelMat />
             </mesh>
             {[0, 1, 2].map(row => (
                 <group key={row} position={[0, -0.5 + row*0.6, 0.5]}>
                     {[-0.8, 0.8].map(col => (
                         <mesh key={col} position={[col, 0, 0]} rotation={[0, 0, Math.PI/2]}>
                             <cylinderGeometry args={[0.2, 0.2, 2.5]} />
                             <meshStandardMaterial color="white" roughness={0.1} />
                         </mesh>
                     ))}
                 </group>
             ))}
        </group>

        {/* EDI Stack */}
        <group position={[2, 0, 0]}>
            <Text position={[0, 2.5, 0]} fontSize={0.3} color="cyan">ELECTRODIÁLISIS (EDI)</Text>
            <mesh position={[0, -0.5, 0]}>
                 <boxGeometry args={[2, 2.5, 2]} />
                 <SteelMat />
            </mesh>
            {/* Plates details */}
             {[...Array(6)].map((_, i) => (
                 <mesh key={i} position={[(i-2.5)*0.3, -0.5, 0]}>
                     <boxGeometry args={[0.1, 2.2, 1.8]} />
                     <meshStandardMaterial color="#334155" />
                 </mesh>
             ))}
        </group>
    </group>
);

// 8. AFINAMIENTO FINAL: DESTILACIÓN + RESINAS
const RefiningComplex = () => (
    <group position={[0, 1.5, 0]}>
        {/* Distillation Column */}
        <group position={[-2.5, 0, 0]}>
             <Text position={[0, 3.5, 0]} fontSize={0.3} color="#d946ef">DESTILACIÓN</Text>
             <mesh position={[0, 1, 0]}>
                 <cylinderGeometry args={[0.6, 0.8, 3]} />
                 <SteelMat />
             </mesh>
             <mesh position={[0, 2.5, 0]}>
                 <sphereGeometry args={[0.8]} />
                 <GlassMat />
             </mesh>
             {/* Pipes */}
             <mesh position={[1, 2.5, 0]} rotation={[0,0,Math.PI/2]}>
                 <cylinderGeometry args={[0.1, 0.1, 2]} />
                 <SteelMat />
             </mesh>
        </group>

        {/* Ion Exchange Resins */}
        <group position={[2.5, 0, 0]}>
             <Text position={[0, 2.5, 0]} fontSize={0.3} color="#fca5a5">RESINAS IÓNICAS</Text>
             {[-0.6, 0.6].map((x, i) => (
                 <group key={i} position={[x, 0, 0]}>
                     <mesh position={[0, 0.5, 0]}>
                        <cylinderGeometry args={[0.5, 0.5, 2.5]} />
                        <GlassMat />
                     </mesh>
                     <mesh position={[0, 0.5, 0]}>
                        <cylinderGeometry args={[0.45, 0.45, 2.3]} />
                        <ResinMat />
                     </mesh>
                     <Text position={[0, -1, 0]} fontSize={0.2} color="white">{i===0 ? "CATION" : "ANION"}</Text>
                 </group>
             ))}
        </group>
    </group>
);


// --- MAIN SCENE COMPONENTS ---

const StagePlatform = ({ position, isActive, onClick, children, label, index }: any) => {
    const [hovered, setHover] = useState(false);
    useCursor(hovered);
    
    return (
        <group position={position}>
            {/* Stage Label */}
            <Float height={0.5} speed={2} floatingRange={[0, 0.2]}>
                <Text
                    position={[0, 5, 0]}
                    fontSize={0.8}
                    color={isActive ? "#fbbf24" : "white"}
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.04}
                    outlineColor="#000"
                >
                    {label.toUpperCase()}
                </Text>
            </Float>

            {/* Selection Arrow */}
            {isActive && (
                <Float speed={5} rotationIntensity={0} floatIntensity={0.5}>
                    <mesh position={[0, 4, 0]} rotation={[Math.PI, 0, 0]}>
                        <coneGeometry args={[0.5, 1, 4]} />
                        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={2} />
                    </mesh>
                </Float>
            )}

            {/* Interaction Zone */}
            <group 
                onClick={(e) => { e.stopPropagation(); onClick(); }} 
                onPointerOver={() => setHover(true)} 
                onPointerOut={() => setHover(false)}
                scale={hovered ? 1.05 : 1}
            >
                {/* Platform Base - Wide enough for complex machines */}
                <mesh position={[0, 0, 0]} receiveShadow>
                    <boxGeometry args={[9, 0.5, 6]} />
                    <meshStandardMaterial color={isActive ? "#1e40af" : "#334155"} />
                </mesh>
                
                {/* Active Glow Ring */}
                {isActive && (
                     <mesh position={[0, 0.3, 0]} rotation={[-Math.PI/2, 0, 0]}>
                        <planeGeometry args={[9.2, 6.2]} />
                        <meshBasicMaterial color="#fbbf24" transparent opacity={0.2} />
                     </mesh>
                )}
                
                {/* Machine Model */}
                {children}
            </group>
        </group>
    )
}

const ConnectionPipe = ({ start, end }: { start: [number, number, number], end: [number, number, number] }) => {
    const length = Math.abs(end[0] - start[0]);
    const midX = (start[0] + end[0]) / 2;
    return (
        <group position={[midX, 0, 0]}>
            {/* Main Pipe */}
            <mesh rotation={[0, 0, Math.PI/2]} castShadow receiveShadow>
                <cylinderGeometry args={[0.4, 0.4, length]} />
                <meshStandardMaterial color="#64748b" />
            </mesh>
            {/* Supports every 5 units */}
            {[...Array(Math.floor(length/5))].map((_, i) => (
                <mesh key={i} position={[(i - Math.floor(length/10)) * 5, -1, 0]}>
                    <boxGeometry args={[0.5, 2, 0.5]} />
                    <ConcreteMat />
                </mesh>
            ))}
        </group>
    );
};

const Droplet = ({ currentStageIndex, isMoving, onMovementComplete }: { currentStageIndex: number, isMoving: boolean, onMovementComplete: () => void }) => {
    const meshRef = useRef<THREE.Group>(null);
    const progress = useRef(0);
    const startPos = useRef(new THREE.Vector3());
    const endPos = useRef(new THREE.Vector3());
  
    useFrame((state, delta) => {
      if (!meshRef.current) return;
      
      // Idle Bounce
      if (!isMoving) {
         const stage = STAGES[currentStageIndex];
         if (stage) {
            meshRef.current.position.set(stage.position[0], 3.5, stage.position[2]);
            meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 5) * 0.2;
         }
         return;
      }
  
      // Long Jump Animation
      if (isMoving && STAGES[currentStageIndex] && STAGES[currentStageIndex + 1]) {
        if (progress.current === 0) {
            startPos.current.set(...STAGES[currentStageIndex].position);
            endPos.current.set(...STAGES[currentStageIndex + 1].position);
            startPos.current.y = 3.5;
            endPos.current.y = 3.5;
        }
  
        progress.current += delta * 0.5; // Slower speed for longer distances
        if (progress.current >= 1) {
          progress.current = 0;
          onMovementComplete();
          return;
        }
  
        meshRef.current.position.lerpVectors(startPos.current, endPos.current, progress.current);
        // High Parabolic arc
        meshRef.current.position.y = 3.5 + Math.sin(progress.current * Math.PI) * 6;
      }
    });
  
    return (
      <group ref={meshRef}>
          <mesh>
              <sphereGeometry args={[0.6, 32, 32]} />
              <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1} />
          </mesh>
          <pointLight distance={10} intensity={5} color="#38bdf8" />
      </group>
    );
  };

const GameScene: React.FC<GameSceneProps> = ({ currentStageIndex, isMoving, onMovementComplete, onStationClick }) => {
  const getModel = (index: number) => {
      switch(index) {
          case 0: return <IntakeComplex />;
          case 1: return <PretreatmentComplex />;
          case 2: return <CoagulationComplex />;
          case 3: return <SedimentationComplex />;
          case 4: return <FiltrationComplex />;
          case 5: return <DisinfectionComplex />;
          case 6: return <MembraneComplex />;
          case 7: return <RefiningComplex />;
          default: return <Box args={[2,2,2]}><meshStandardMaterial color="red"/></Box>;
      }
  }

  // Camera Controller - Smart "Auto-Pilot" then Release
  const CameraController = () => {
      const { camera, controls } = useThree();
      const vec = new THREE.Vector3();
      const [isAutoPiloting, setIsAutoPiloting] = useState(false);
      const lastStageIndex = useRef(currentStageIndex);

      useEffect(() => {
          // Trigger autopilot when stage changes
          if (currentStageIndex !== lastStageIndex.current) {
              setIsAutoPiloting(true);
              lastStageIndex.current = currentStageIndex;
          } else {
             // Also trigger on first load or manual click that doesn't change index but re-centers
             setIsAutoPiloting(true);
          }
      }, [currentStageIndex]);

      useFrame(() => {
          // Engage camera guide if we are moving the water OR if we just switched stages
          // But stop doing it once we are "close enough" so user can pan freely.
          if ((isMoving || isAutoPiloting) && controls) {
               const targetStage = STAGES[currentStageIndex];
               if(!targetStage) return;

               const targetPos = new THREE.Vector3(...targetStage.position);
               
               // Ideal Camera Position
               vec.set(targetPos.x, targetPos.y + 12, targetPos.z + 20);
               
               // Lerp Camera
               camera.position.lerp(vec, 0.04);
               
               // Ideal LookAt
               const lookAtPos = new THREE.Vector3(targetPos.x, targetPos.y + 2, targetPos.z);
               
               // Lerp Target
               // @ts-ignore
               controls.target.lerp(lookAtPos, 0.04);
               // @ts-ignore
               controls.update();

               // Release control if we are very close to destination and not moving water
               if (!isMoving && camera.position.distanceTo(vec) < 0.5) {
                   setIsAutoPiloting(false);
               }
          }
      });
      return null;
  }

  return (
    <Canvas shadows dpr={[1, 2]} gl={{ antialias: true }}>
      <Suspense fallback={null}>
        <PerspectiveCamera makeDefault position={[0, 15, 25]} fov={45} />
        <CameraController />
        {/* ENABLE PAN = TRUE allows right-click panning */}
        <OrbitControls enablePan={true} enableZoom={true} minDistance={5} maxDistance={100} />

        <ambientLight intensity={1.5} color="#e0f2fe" />
        <directionalLight position={[10, 20, 5]} intensity={2} castShadow shadow-bias={-0.0001} />
        <pointLight position={[-10, 5, 0]} intensity={1} color="#fcd34d" />
        
        <Environment preset="city" />

        {/* Endless Ground - Expanded to 1000x1000 */}
        <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, -2, 0]} receiveShadow>
            <planeGeometry args={[1000, 1000]} />
            <meshStandardMaterial color="#1e293b" />
        </mesh>
        
        <group position={[0, 0, 0]}>
            {STAGES.map((stage, i) => (
                <React.Fragment key={stage.id}>
                    <StagePlatform 
                        index={i}
                        position={stage.position}
                        isActive={i === currentStageIndex}
                        label={stage.technicalName}
                        onClick={() => onStationClick(i)}
                    >
                        {getModel(i)}
                    </StagePlatform>
                    
                    {i < STAGES.length - 1 && (
                        <ConnectionPipe start={stage.position} end={STAGES[i+1].position} />
                    )}
                </React.Fragment>
            ))}

            <Droplet 
                currentStageIndex={currentStageIndex} 
                isMoving={isMoving} 
                onMovementComplete={onMovementComplete} 
            />
        </group>

      </Suspense>
    </Canvas>
  );
};

export default GameScene;