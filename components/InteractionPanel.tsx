import React, { useState, useEffect } from 'react';
import { StageConfig, InteractionType, QuizOption } from '../types';
import { CheckCircle2, GraduationCap, ArrowRight, XCircle, AlertTriangle, Cpu, AlertOctagon } from 'lucide-react';

interface InteractionPanelProps {
  stage: StageConfig;
  onComplete: () => void;
  isActive: boolean;
  onScoreUpdate: (points: number) => void;
}

const InteractionPanel: React.FC<InteractionPanelProps> = ({ stage, onComplete, isActive, onScoreUpdate }) => {
  const [completed, setCompleted] = useState(false);
  
  // Quiz Logic State
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    setCompleted(false);
    setCurrentQuizIndex(0);
    setSelectedOptionId(null);
    setShowFeedback(false);
    setIsCorrect(false);
  }, [stage]);

  const handleQuizAnswer = (option: QuizOption) => {
      // ONE CHANCE POLICY: If feedback is already shown, do nothing.
      if (showFeedback) return;
      
      setSelectedOptionId(option.id);
      setShowFeedback(true);
      setIsCorrect(option.isCorrect);

      if (option.isCorrect) {
          onScoreUpdate(1);
      }
  };

  const handleNextQuestion = () => {
      if (!stage.quizData) return;
      if (currentQuizIndex < stage.quizData.length - 1) {
          setCurrentQuizIndex(prev => prev + 1);
          setSelectedOptionId(null);
          setShowFeedback(false);
          setIsCorrect(false);
      } else {
          setCompleted(true);
          onComplete();
      }
  };

  if (!isActive) return null;

  if (stage.interactionType === InteractionType.QUIZ && stage.quizData) {
      const currentQuestion = stage.quizData[currentQuizIndex];
      const totalQuestions = stage.quizData.length;

      return (
        <div className="hud-border bg-black/80 backdrop-blur-xl p-6 rounded-tl-3xl rounded-br-3xl w-full max-w-xl mx-auto shadow-2xl relative overflow-hidden group">
            {/* Tech Decoration Lines */}
            <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-cyan-500/20 rounded-tr-3xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 border-b border-l border-cyan-500/20 rounded-bl-3xl"></div>

            {/* Header */}
            <div className="flex justify-between items-start mb-6 relative z-10">
                <div>
                    <h3 className="text-xl font-display font-bold text-cyan-400 flex items-center gap-2">
                        <Cpu className="w-5 h-5" />
                        SYSTEM CHALLENGE
                    </h3>
                    <p className="text-slate-400 text-xs font-mono mt-1">MODULE {currentQuizIndex + 1}/{totalQuestions} - <span className="text-red-400 font-bold">SINGLE ATTEMPT</span></p>
                </div>
                <div className="flex gap-1 mt-2">
                    {stage.quizData.map((_, idx) => (
                        <div 
                            key={idx} 
                            className={`h-1 w-4 transition-colors ${
                                idx < currentQuizIndex ? 'bg-cyan-500 shadow-[0_0_5px_#06b6d4]' : 
                                idx === currentQuizIndex ? 'bg-yellow-400 shadow-[0_0_5px_#facc15]' : 'bg-slate-800'
                            }`}
                        />
                    ))}
                </div>
            </div>

            {/* Question Card */}
            <div className="mb-6 relative z-10">
                <p className="text-gray-100 text-lg font-light leading-relaxed bg-slate-900/50 p-4 border-l-2 border-cyan-500">
                    {currentQuestion.question}
                </p>
            </div>
            
            {/* Options */}
            <div className="flex flex-col gap-3 relative z-10">
                {currentQuestion.options.map((option) => {
                    const isSelected = selectedOptionId === option.id;
                    let buttonStyle = "bg-slate-900/60 border border-slate-700 text-slate-300 hover:border-cyan-500/50 hover:bg-slate-800";
                    
                    if (showFeedback) {
                        // In feedback mode, we show the Correct answer in Green, and if they picked Wrong, that one in Red.
                        // All others are dimmed.
                        if (option.isCorrect) {
                            buttonStyle = "bg-emerald-900/50 border-emerald-500 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.2)]";
                        } else if (isSelected && !option.isCorrect) {
                            buttonStyle = "bg-red-900/50 border-red-500 text-red-100 opacity-100";
                        } else {
                            buttonStyle = "bg-slate-900/20 border-slate-900 text-slate-700 opacity-40 cursor-not-allowed";
                        }
                    } else if (isSelected) {
                         buttonStyle = "bg-cyan-900/40 border-cyan-400 text-cyan-50 shadow-[0_0_10px_rgba(34,211,238,0.2)]";
                    }

                    return (
                        <button
                            key={option.id}
                            onClick={() => handleQuizAnswer(option)}
                            disabled={showFeedback}
                            className={`p-4 text-left transition-all duration-200 flex justify-between items-center group/btn relative overflow-hidden ${buttonStyle}`}
                            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 98% 100%, 0 100%)' }}
                        >
                            <span className="flex-1 font-mono text-sm">{option.text}</span>
                            {showFeedback && option.isCorrect && <CheckCircle2 className="w-5 h-5 ml-2 text-emerald-400" />}
                            {showFeedback && isSelected && !option.isCorrect && <XCircle className="w-5 h-5 ml-2 text-red-400" />}
                            
                            {/* Hover effect bar (only if not answered) */}
                            {!showFeedback && <div className="absolute left-0 top-0 h-full w-0.5 bg-cyan-500 opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>}
                        </button>
                    )
                })}
            </div>

            {/* Feedback & Next Button */}
            {showFeedback && (
                <div className="mt-6 animate-[fadeIn_0.3s_ease-out] relative z-10">
                    <div className={`p-4 mb-4 flex items-start gap-3 border-l-4 ${isCorrect ? 'bg-emerald-950/30 border-emerald-500' : 'bg-red-950/30 border-red-500'}`}>
                         <div className="shrink-0 mt-0.5">
                             {isCorrect ? <CheckCircle2 className="text-emerald-500" /> : <AlertOctagon className="text-red-500" />}
                         </div>
                         <div>
                             <p className={`font-bold font-display tracking-wider mb-1 ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
                                 {isCorrect ? 'ANSWER RECORDED: CORRECT' : 'ANSWER RECORDED: INCORRECT'}
                             </p>
                             <p className="text-sm opacity-90 leading-relaxed text-slate-300 font-mono">
                                {currentQuestion.options.find(o => o.isCorrect)?.feedback}
                             </p>
                         </div>
                    </div>

                    <button
                        onClick={handleNextQuestion}
                        className={`w-full py-4 font-bold font-display text-lg transition-all flex items-center justify-center gap-2 uppercase tracking-widest ${
                            'bg-slate-700 hover:bg-slate-600 text-white shadow-lg'
                        }`}
                        style={{ clipPath: 'polygon(2% 0, 100% 0, 100% 100%, 0% 100%, 0% 15%)' }}
                    >
                        {currentQuizIndex < totalQuestions - 1 ? (
                            <>Proceed <ArrowRight className="w-5 h-5" /></>
                        ) : (
                            <>Complete Module <CheckCircle2 className="w-5 h-5" /></>
                        )}
                    </button>
                </div>
            )}
        </div>
      );
  }

  return null;
};

export default InteractionPanel;