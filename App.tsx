
import React, { useState, useCallback, useMemo } from 'react';
import { QUESTIONS, QUESTION_SCORES, GHL_WEBHOOK_URL } from './constants';
import { MindsetCategory, UserData, AnalysisResult } from './types';
import { generateDynamicAnalysis } from './services/geminiService';
import QuestionCard from './components/QuestionCard';
import MindsetChatbot from './components/MindsetChatbot';
import ImageVisualizer from './components/ImageVisualizer';

const App: React.FC = () => {
  const [step, setStep] = useState<'intro' | 'test' | 'lead' | 'results'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(Array(QUESTIONS.length).fill(null));
  const [userData, setUserData] = useState<UserData>({ name: '', email: '', phone: '' });
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const answeredCount = answers.filter(a => a !== null).length;
  const progressPercent = (answeredCount / QUESTIONS.length) * 100;

  const handleSelectOption = useCallback((opt: string) => {
    const newAnswers = [...answers];
    newAnswers[currentIdx] = opt;
    setAnswers(newAnswers);

    if (currentIdx < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIdx(prev => prev + 1), 200);
    } else {
      setTimeout(() => setStep('lead'), 300);
    }
  }, [answers, currentIdx]);

  const calculateResults = useCallback(async () => {
    if (!userData.name || !userData.email) return;

    setIsAnalyzing(true);
    setStep('results');

    const totalScore = answers.reduce((acc, opt, idx) => {
      if (!opt) return acc;
      return acc + (QUESTION_SCORES[idx][opt as keyof typeof QUESTION_SCORES[0]] || 0);
    }, 0);

    let category = MindsetCategory.MIXED;
    if (totalScore <= 30) category = MindsetCategory.FIXED;
    else if (totalScore >= 46) category = MindsetCategory.GROWTH;

    const p3 = answers.filter((opt, idx) => opt && QUESTION_SCORES[idx][opt as any] === 3).length;
    const p2 = answers.filter((opt, idx) => opt && QUESTION_SCORES[idx][opt as any] === 2).length;
    const p1 = answers.filter((opt, idx) => opt && QUESTION_SCORES[idx][opt as any] === 1).length;

    try {
      const result = await generateDynamicAnalysis(totalScore, category, `3pts:${p3}, 2pts:${p2}, 1pt:${p1}`);
      setAnalysis({ ...result, p3Count: p3, p2Count: p2, p1Count: p1 });

      // Send to GHL
      fetch(GHL_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...userData,
          score: totalScore,
          category,
          analysis: result.narrative,
          completedAt: new Date().toISOString()
        })
      }).catch(console.error);

    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  }, [answers, userData]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-16">
      {/* Header */}
      <header className="mb-12 relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#0b0b0b] to-[#050505] p-8 md:p-12 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/5 to-transparent pointer-events-none" />
        <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-white/50 mb-2 block">Mindset Assessment v2.0</span>
        <h1 className="text-4xl md:text-6xl font-heading text-yellow-500 uppercase leading-none mb-4">
          Growth vs Fixed <br /><span className="text-white">Mindset Test</span>
        </h1>
        <p className="text-white/70 max-w-2xl text-sm md:text-base leading-relaxed">
          Descubre los patrones automáticos que rigen tus decisiones bajo presión. Un análisis impulsado por IA para romper barreras mentales.
        </p>
      </header>

      <main>
        {step === 'intro' && (
          <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in duration-700">
            <div className="w-24 h-24 rounded-full border-2 border-yellow-500/20 flex items-center justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-yellow-500/10 flex items-center justify-center animate-pulse">
                <div className="w-4 h-4 rounded-full bg-yellow-500" />
              </div>
            </div>
            <h2 className="text-2xl font-heading uppercase mb-4">¿Estás listo para la verdad?</h2>
            <p className="text-white/60 mb-8 max-w-md">20 preguntas rápidas. No pienses, solo reacciona. Tu mente no puede mentir ante la velocidad.</p>
            <button 
              onClick={() => setStep('test')}
              className="bg-yellow-500 text-black px-12 py-4 rounded-md font-black uppercase tracking-widest hover:bg-yellow-400 transition-all transform hover:scale-105"
            >
              Comenzar Test
            </button>
          </div>
        )}

        {step === 'test' && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/5 p-4 rounded-lg border border-white/10 sticky top-4 z-10 backdrop-blur-md">
              <div className="flex-1 w-full">
                <div className="flex justify-between text-[10px] font-bold uppercase text-white/40 mb-2">
                  <span>Pregunta {currentIdx + 1} / {QUESTIONS.length}</span>
                  <span>{Math.round(progressPercent)}% Completado</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 transition-all duration-300" 
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx(prev => prev - 1)}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded hover:bg-white/10 disabled:opacity-20 transition-all text-xs font-bold uppercase"
                >
                  Prev
                </button>
                <button 
                  onClick={() => {
                    if (confirm("¿Reiniciar test?")) {
                      setAnswers(Array(QUESTIONS.length).fill(null));
                      setCurrentIdx(0);
                    }
                  }}
                  className="px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-500 rounded hover:bg-red-500/20 transition-all text-xs font-bold uppercase"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="bg-[#0b0b0b] border border-white/10 rounded-xl p-6 md:p-10 shadow-xl min-h-[400px]">
              <QuestionCard 
                question={QUESTIONS[currentIdx]}
                index={currentIdx}
                total={QUESTIONS.length}
                selectedOption={answers[currentIdx]}
                onSelect={handleSelectOption}
              />
            </div>
          </div>
        )}

        {step === 'lead' && (
          <div className="max-w-2xl mx-auto bg-[#0b0b0b] border border-white/10 rounded-xl p-8 md:p-12 shadow-2xl animate-in zoom-in-95 duration-500">
            <h2 className="text-3xl font-heading text-yellow-500 uppercase mb-4">Último paso</h2>
            <p className="text-white/60 mb-8 leading-relaxed">
              Necesitamos tus datos para enviarte el informe completo por email. <br />
              <span className="text-yellow-500/80 italic font-medium">Verás tus resultados en pantalla inmediatamente después.</span>
            </p>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-white/40 tracking-widest">Nombre</label>
                  <input 
                    type="text" 
                    placeholder="Tu nombre completo"
                    className="w-full bg-white/5 border border-white/10 p-3 rounded text-white focus:border-yellow-500/50 outline-none transition-all"
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-white/40 tracking-widest">WhatsApp</label>
                  <input 
                    type="tel" 
                    placeholder="+34..."
                    className="w-full bg-white/5 border border-white/10 p-3 rounded text-white focus:border-yellow-500/50 outline-none transition-all"
                    value={userData.phone}
                    onChange={(e) => setUserData({...userData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black text-white/40 tracking-widest">Email</label>
                <input 
                  type="email" 
                  placeholder="tu@correo.com"
                  className="w-full bg-white/5 border border-white/10 p-3 rounded text-white focus:border-yellow-500/50 outline-none transition-all"
                  value={userData.email}
                  onChange={(e) => setUserData({...userData, email: e.target.value})}
                />
              </div>
              <button 
                onClick={calculateResults}
                disabled={!userData.name || !userData.email}
                className="w-full bg-yellow-500 text-black py-4 rounded font-black uppercase tracking-widest mt-6 hover:bg-yellow-400 transition-all disabled:opacity-50"
              >
                Ver Mi Análisis IA
              </button>
            </div>
          </div>
        )}

        {step === 'results' && (
          <div className="space-y-8 animate-in fade-in duration-1000">
            {isAnalyzing ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="w-16 h-16 border-4 border-yellow-500/20 border-t-yellow-500 rounded-full animate-spin" />
                <h3 className="font-heading uppercase tracking-widest text-xl text-yellow-500">Gemini está analizando tus patrones...</h3>
                <p className="text-white/40 text-sm italic">Conectando neuronas artificiales...</p>
              </div>
            ) : analysis && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Score & Narrative */}
                <div className="lg:col-span-2 space-y-8">
                  <div className="bg-[#0b0b0b] border border-white/10 rounded-xl p-8 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <span className="bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                          Resultado Final
                        </span>
                        <h2 className="text-6xl md:text-8xl font-heading text-white mt-4">{analysis.score}<span className="text-white/20 text-4xl">/60</span></h2>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-bold text-white/40 uppercase mb-1">Categoría</p>
                        <p className="text-2xl font-heading text-yellow-500 uppercase">{analysis.category}</p>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-yellow-500/5 border-l-4 border-yellow-500 rounded-r-lg mb-8">
                      <p className="text-white italic text-lg font-medium">"{analysis.brutalTruth}"</p>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-heading uppercase text-white/50 text-sm tracking-widest">Análisis del Patrón</h4>
                      <p className="text-white/80 leading-relaxed whitespace-pre-line">{analysis.narrative}</p>
                    </div>
                  </div>

                  <div className="bg-[#0b0b0b] border border-white/10 rounded-xl p-8 shadow-xl">
                    <h4 className="font-heading uppercase text-yellow-500 text-sm tracking-widest mb-4">Plan de Acción (Próximos 7 días)</h4>
                    <div className="bg-white/5 p-6 rounded-lg text-white/90 leading-relaxed whitespace-pre-line">
                      {analysis.actionPlan}
                    </div>
                  </div>

                  {/* Desktop Breakdown Table */}
                  <div className="hidden md:block overflow-x-auto bg-[#0b0b0b] border border-white/10 rounded-xl">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/5">
                          <th className="p-4 font-heading uppercase text-[10px] tracking-widest text-white/40">Q#</th>
                          <th className="p-4 font-heading uppercase text-[10px] tracking-widest text-white/40">Pregunta</th>
                          <th className="p-4 font-heading uppercase text-[10px] tracking-widest text-white/40 text-center">Pts</th>
                        </tr>
                      </thead>
                      <tbody>
                        {QUESTIONS.map((q, i) => (
                          <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                            <td className="p-4 text-xs font-bold text-yellow-500/60">{i+1}</td>
                            <td className="p-4 text-xs text-white/70">{q.text}</td>
                            <td className="p-4 text-xs font-bold text-center text-white">{answers[i] ? QUESTION_SCORES[i][answers[i] as any] : '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Sidebar: AI Tools */}
                <div className="space-y-8 no-print">
                   <div className="bg-gradient-to-br from-yellow-500/10 to-transparent border border-yellow-500/20 rounded-xl p-6">
                    <h3 className="font-heading uppercase text-yellow-500 text-xs tracking-widest mb-4">Métricas Rápidas</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-white/50">Respuestas de Crecimiento</span>
                        <span className="font-bold text-green-400">{analysis.p3Count}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-white/50">Respuestas Mixtas</span>
                        <span className="font-bold text-yellow-400">{analysis.p2Count}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-white/50">Respuestas Fijas</span>
                        <span className="font-bold text-red-400">{analysis.p1Count}</span>
                      </div>
                    </div>
                  </div>

                  <MindsetChatbot analysis={analysis} />
                  <ImageVisualizer category={analysis.category} />

                  <button 
                    onClick={() => window.print()}
                    className="w-full bg-white text-black py-4 rounded font-black uppercase tracking-widest hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Imprimir Informe PDF</span>
                  </button>
                  <button 
                    onClick={() => {
                      setStep('intro');
                      setAnswers(Array(QUESTIONS.length).fill(null));
                      setCurrentIdx(0);
                      setAnalysis(null);
                    }}
                    className="w-full bg-transparent border border-white/20 text-white/40 py-2 rounded font-bold text-[10px] uppercase hover:text-white transition-all"
                  >
                    Repetir Test
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/10 pt-8 text-center text-white/20 text-[10px] uppercase tracking-widest no-print">
        &copy; {new Date().getFullYear()} Mindset Mastery AI • Powered by Google Gemini
      </footer>
    </div>
  );
};

export default App;
