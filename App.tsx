import React, { useState, useEffect, useCallback } from 'react';
import GameScene from './components/GameScene';
import InteractionPanel from './components/InteractionPanel';
import { STAGES } from './constants';
import { GameState } from './types';
import { generateStageExplanation } from './services/geminiService';
import { Droplets, Info, RefreshCw, Trophy, X, MapPin, Cpu, Activity, User, FileDown } from 'lucide-react';
import { jsPDF } from 'jspdf';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentStageIndex: 0,
    isMoving: false,
    isInteractionComplete: false,
    aiExplanation: null,
    isLoadingAi: false,
    completed: false,
    isPanelOpen: false,
  });

  // Track global score
  const [score, setScore] = useState(0);

  // Calculate total possible questions
  const totalQuestions = STAGES.reduce((acc, stage) => acc + (stage.quizData?.length || 0), 0);

  const currentStage = STAGES[gameState.currentStageIndex];

  // Fetch AI content when panel is opened
  useEffect(() => {
    if (gameState.isPanelOpen && !gameState.aiExplanation && !gameState.isLoadingAi) {
      const fetchContent = async () => {
        setGameState(prev => ({ ...prev, isLoadingAi: true }));
        const text = await generateStageExplanation(currentStage);
        setGameState(prev => ({ ...prev, aiExplanation: text, isLoadingAi: false }));
      };
      fetchContent();
    }
  }, [gameState.isPanelOpen, currentStage, gameState.aiExplanation, gameState.isLoadingAi]);

  const handleInteractionComplete = useCallback(() => {
    setGameState(prev => ({ ...prev, isInteractionComplete: true }));
  }, []);

  const handleScoreUpdate = useCallback((points: number) => {
    setScore(prev => prev + points);
  }, []);

  const handleNextStage = () => {
    if (gameState.currentStageIndex < STAGES.length - 1) {
      setGameState(prev => ({
        ...prev,
        isMoving: true,
        isInteractionComplete: false,
        aiExplanation: null, // Clear previous text
        isPanelOpen: false // Close panel for movement
      }));
    } else {
      setGameState(prev => ({ ...prev, completed: true, isPanelOpen: false }));
    }
  };

  const handleMovementComplete = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      currentStageIndex: prev.currentStageIndex + 1,
      isMoving: false
    }));
  }, []);

  const handleRestart = () => {
    setGameState({
      currentStageIndex: 0,
      isMoving: false,
      isInteractionComplete: false,
      aiExplanation: null,
      isLoadingAi: false,
      completed: false,
      isPanelOpen: false
    });
    setScore(0);
  };

  const handleStationClick = (index: number) => {
    if (!gameState.isMoving) {
      setGameState(prev => ({ 
        ...prev, 
        currentStageIndex: index,
        isPanelOpen: true, 
        isInteractionComplete: false, 
        aiExplanation: null, 
        completed: false 
      }));
    }
  };

  const handleClosePanel = () => {
      setGameState(prev => ({ ...prev, isPanelOpen: false }));
  }

  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Background
    doc.setFillColor(5, 10, 20);
    doc.rect(0, 0, 210, 297, 'F');

    // Header
    doc.setTextColor(6, 182, 212); // Cyan
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("ECO-DROP SYSTEMS", 105, 20, { align: "center" });

    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text("INFORME DE CAPACITACIÓN TÉCNICA", 105, 30, { align: "center" });

    // Line
    doc.setDrawColor(6, 182, 212);
    doc.line(20, 35, 190, 35);

    // Info
    doc.setFontSize(12);
    doc.text(`FECHA: ${new Date().toLocaleDateString()}`, 20, 50);
    doc.text(`OPERADOR: INVITADO`, 20, 60);

    // Score Circle
    const percentage = Math.round((score / totalQuestions) * 100);
    doc.setDrawColor(250, 204, 21); // Yellow
    doc.circle(105, 90, 20, 'S');
    doc.setFontSize(20);
    doc.setTextColor(250, 204, 21);
    doc.text(`${percentage}%`, 105, 92, { align: "center" });
    
    doc.setFontSize(12);
    doc.setTextColor(255, 255, 255);
    doc.text(`PUNTUACIÓN: ${score} / ${totalQuestions}`, 105, 115, { align: "center" });

    // Status
    let status = "APROBADO";
    let color = [16, 185, 129]; // Green
    if (percentage < 50) {
        status = "REPROBADO - REQUIERE REENTRENAMIENTO";
        color = [239, 68, 68]; // Red
    } else if (percentage < 80) {
        status = "APROBADO - SATISFACTORIO";
    } else {
        status = "CERTIFICADO DE EXCELENCIA";
    }

    doc.setTextColor(color[0], color[1], color[2]);
    doc.setFontSize(16);
    doc.text(status, 105, 130, { align: "center" });

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text("Generado por Simulador EcoDrop - Planta de Tratamiento Virtual", 105, 280, { align: "center" });

    doc.save("ecodrop-certificado.pdf");
  };

  return (
    <div className="relative w-full h-screen bg-[#1e293b] overflow-hidden text-cyan-50 font-sans selection:bg-cyan-500 selection:text-black">
      
      {/* 3D Scene Layer */}
      <div className="absolute inset-0 z-0">
        <GameScene
          currentStageIndex={gameState.currentStageIndex}
          isMoving={gameState.isMoving}
          onMovementComplete={handleMovementComplete}
          onStationClick={handleStationClick}
        />
      </div>

      {/* Top Header / HUD */}
      <div className="absolute top-0 left-0 w-full z-10 pointer-events-none">
          <div className="flex justify-between items-start p-6">
              {/* Title Block */}
              <div className="flex flex-col gap-1">
                  <h1 className="text-4xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)] flex items-center gap-3">
                    <Droplets className="w-8 h-8 text-cyan-400 fill-cyan-400/20" />
                    ECO-DROP <span className="text-sm font-sans font-normal text-cyan-600 tracking-[0.5em] mt-2">SYSTEMS</span>
                  </h1>
                  <div className="h-0.5 w-full bg-gradient-to-r from-cyan-500 to-transparent"></div>
              </div>

              {/* CREDIT / AUTHOR */}
              <div className="hud-border bg-black/40 backdrop-blur-md px-4 py-2 rounded-bl-xl border-t-0 border-r-0 border-l border-b border-cyan-500/30 flex items-center gap-3 animate-pulse-slow">
                  <User className="w-4 h-4 text-cyan-400" />
                  <div className="flex flex-col items-end">
                      <span className="text-[10px] text-cyan-600 uppercase tracking-widest">System Architect</span>
                      <span className="text-sm font-bold text-cyan-100 font-display">NIL GARCIA</span>
                  </div>
              </div>
          </div>
      </div>

      {/* Interactive Navigation Rail (Bottom Center) */}
      <div className="absolute top-24 md:top-6 left-1/2 -translate-x-1/2 z-10 pointer-events-auto">
        <div className="hud-border bg-black/60 backdrop-blur-md rounded-full px-2 py-1 flex items-center gap-2 overflow-x-auto max-w-[90vw] no-scrollbar">
            {STAGES.map((stage, idx) => {
                const isActive = gameState.currentStageIndex === idx;
                const isPast = gameState.currentStageIndex > idx;
                
                return (
                    <button
                        key={stage.id}
                        onClick={() => handleStationClick(idx)}
                        className={`
                            group relative w-10 h-10 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border border-transparent
                            ${isActive 
                                ? 'bg-cyan-500/20 text-cyan-100 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)] scale-110' 
                                : isPast 
                                    ? 'bg-blue-900/40 text-blue-300 hover:bg-blue-800/60' 
                                    : 'bg-slate-900/40 text-slate-600 hover:bg-slate-800/60'
                            }
                        `}
                        title={stage.title}
                    >
                        {idx + 1}
                        {isActive && <div className="absolute inset-0 rounded-full border border-cyan-400 animate-ping opacity-20"></div>}
                    </button>
                )
            })}
        </div>
      </div>

      {/* Location Badge (Floating Left) */}
       <div className="absolute top-1/4 left-6 z-10 pointer-events-none hidden md:block">
            <div className="flex items-center gap-3">
                <div className="w-1 h-16 bg-gradient-to-b from-transparent via-cyan-500 to-transparent"></div>
                <div>
                    <div className="flex items-center gap-2 text-cyan-400 mb-1">
                        <Activity className="w-4 h-4 animate-pulse" />
                        <span className="text-xs uppercase tracking-[0.2em]">Live Feed</span>
                    </div>
                    <h2 className="text-3xl font-display font-bold text-white hud-text-shadow">
                        {currentStage.technicalName.toUpperCase()}
                    </h2>
                    <p className="text-sm text-cyan-300/70 font-mono">SECTOR {gameState.currentStageIndex + 1}</p>
                    <p className="text-xs text-yellow-500 mt-2 font-mono">SCORE: {score}/{totalQuestions}</p>
                </div>
            </div>
       </div>

      {/* Main UI Overlay - Interaction Panel */}
      {gameState.isPanelOpen && !gameState.completed && !gameState.isMoving && (
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 z-20 flex flex-col md:flex-row items-end justify-between gap-6 pointer-events-none">
          
          {/* Info Card (Left) */}
            <div className="hud-border bg-black/80 backdrop-blur-xl text-cyan-50 p-6 rounded-tr-3xl rounded-bl-3xl max-w-md w-full pointer-events-auto transition-all animate-[slideUp_0.4s_ease-out] relative group">
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-500"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-500"></div>
              
              <button onClick={handleClosePanel} className="absolute top-4 right-4 text-cyan-700 hover:text-cyan-400 transition-colors">
                  <X size={20} />
              </button>

              <h2 className="text-2xl font-display font-bold text-cyan-400 mb-3 flex items-center gap-2">
                <Info className="w-5 h-5" />
                {currentStage.title}
              </h2>
              
              <div className="min-h-[80px] text-sm md:text-base font-light tracking-wide leading-relaxed text-slate-300">
                {gameState.isLoadingAi ? (
                  <div className="flex items-center gap-2 text-cyan-500">
                    <RefreshCw className="animate-spin w-4 h-4" /> 
                    <span className="animate-pulse">DECRYPTING DATA...</span>
                  </div>
                ) : (
                  <div className="relative">
                     {/* Scanning Line Effect */}
                     <div className="absolute top-0 left-0 w-full h-0.5 bg-cyan-500/50 animate-[scan_2s_ease-in-out_infinite] opacity-30"></div>
                     <p>{gameState.aiExplanation || currentStage.shortDescription}</p>
                  </div>
                )}
              </div>
              
              <div className="mt-4 pt-4 border-t border-cyan-900/50 flex justify-between items-center text-xs text-cyan-700 font-mono">
                 <span>STATUS: ACTIVE</span>
                 <span>ID: {currentStage.id.toString().padStart(3, '0')}</span>
              </div>
            </div>

          {/* Interaction Zone (Right) */}
            <div className="pointer-events-auto flex flex-col items-end gap-4 animate-[slideUp_0.5s_ease-out_0.1s] w-full md:w-auto">
              <InteractionPanel 
                stage={currentStage}
                isActive={!gameState.isInteractionComplete}
                onComplete={handleInteractionComplete}
                onScoreUpdate={handleScoreUpdate}
              />
              
              {/* Navigation Actions */}
              <div className="flex gap-4 w-full md:w-auto justify-end">
                  {gameState.isInteractionComplete && gameState.currentStageIndex < STAGES.length - 1 && (
                     <button 
                        onClick={handleNextStage}
                        className="bg-cyan-600 hover:bg-cyan-500 text-black font-bold font-display py-4 px-8 rounded-sm shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all flex items-center justify-center gap-3 text-lg w-full md:w-auto uppercase tracking-widest clip-path-slant"
                     >
                        Initiate Sequence <Droplets className="fill-black w-5 h-5" />
                     </button>
                  )}
                  {gameState.isInteractionComplete && gameState.currentStageIndex === STAGES.length - 1 && (
                      <button 
                        onClick={handleNextStage} 
                        className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold font-display py-4 px-8 rounded-sm shadow-[0_0_20px_rgba(234,179,8,0.4)] transition-all flex items-center justify-center gap-3 text-lg w-full md:w-auto uppercase tracking-widest"
                      >
                         <Trophy className="w-5 h-5" /> COMPLETE MISSION
                      </button>
                  )}
              </div>
            </div>
        </div>
      )}

      {/* Victory Screen */}
      {gameState.completed && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/90 backdrop-blur-md z-50 pointer-events-auto">
           <div className="hud-border bg-black/60 p-10 max-w-2xl w-full text-center relative overflow-hidden">
              {/* Decoration */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>

              <div className="flex justify-center mb-8">
                 <div className="relative">
                    <div className="absolute inset-0 bg-cyan-500 blur-xl opacity-40 animate-pulse"></div>
                    <Trophy className="w-24 h-24 text-cyan-400 relative z-10" />
                 </div>
              </div>
              <h2 className="text-5xl font-display font-black text-white mb-2 tracking-tighter">MISSION ACCOMPLISHED</h2>
              <p className="text-cyan-500 font-mono mb-8 tracking-[0.5em]">WATER PURIFICATION 100%</p>
              
              <div className="grid grid-cols-3 gap-4 mb-8 text-sm font-mono text-slate-400">
                  <div className="border border-slate-800 p-2 rounded bg-slate-900/50">
                      <div className="text-cyan-600 text-xs">QUALITY</div>
                      <div className="text-white font-bold">OPTIMAL</div>
                  </div>
                  <div className="border border-slate-800 p-2 rounded bg-slate-900/50">
                      <div className="text-cyan-600 text-xs">SCORE</div>
                      <div className="text-yellow-400 font-bold text-xl">{score} / {totalQuestions}</div>
                  </div>
                  <div className="border border-slate-800 p-2 rounded bg-slate-900/50">
                      <div className="text-cyan-600 text-xs">TOKENS</div>
                      <div className="text-white font-bold">MAX</div>
                  </div>
              </div>

              <div className="flex flex-col gap-3">
                <button 
                    onClick={generatePDF}
                    className="w-full bg-cyan-600 hover:bg-cyan-500 text-black font-bold font-display py-4 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                >
                    <FileDown className="w-5 h-5" /> Download Report
                </button>

                <button 
                    onClick={handleRestart}
                    className="w-full bg-transparent border border-slate-700 text-slate-400 font-bold font-display py-4 hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                >
                    <RefreshCw className="w-4 h-4" /> Reboot System
                </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;