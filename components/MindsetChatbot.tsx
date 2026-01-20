
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiClient } from '../services/geminiService';
import { AnalysisResult } from '../types';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const MindsetChatbot: React.FC<{ analysis: AnalysisResult }> = ({ analysis }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: `Hola! Soy tu mentor IA. He analizado tu resultado de ${analysis.score}/60. ¿Quieres profundizar en algún aspecto de tu plan de acción?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const ai = getGeminiClient();
      const chat = ai.chats.create({
        model: 'gemini-3-pro-preview',
        config: {
          systemInstruction: `Eres un coach experto en psicología del rendimiento y mentalidad de crecimiento (Dweck). 
          Has analizado que el usuario tiene un score de ${analysis.score} (${analysis.category}).
          Su plan es: ${analysis.actionPlan}.
          Responde de forma directa, motivadora pero exigente. Usa el 'tuteo'.`,
        }
      });

      const response = await chat.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'model', text: response.text || 'No pude procesar eso.' }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', text: 'Lo siento, hubo un error conectando con mis circuitos de coaching.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden flex flex-col h-[500px]">
      <div className="bg-white/10 p-4 border-bottom border-white/10">
        <h3 className="font-heading text-yellow-500 uppercase tracking-widest text-sm">Mindset Mentor AI</h3>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-lg text-sm leading-relaxed ${
              m.role === 'user' ? 'bg-yellow-500 text-black font-semibold' : 'bg-white/10 text-white/90 border border-white/5'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white/10 p-3 rounded-lg animate-pulse text-white/50 text-xs">Analizando...</div>
          </div>
        )}
      </div>

      <div className="p-4 bg-black/40 border-t border-white/10 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Pregúntame sobre tu mentalidad..."
          className="flex-1 bg-white/5 border border-white/10 rounded-md px-4 py-2 text-sm focus:outline-none focus:border-yellow-500/50"
        />
        <button 
          onClick={handleSend}
          disabled={loading}
          className="bg-yellow-500 text-black px-4 py-2 rounded-md font-bold text-sm hover:bg-yellow-400 transition-colors disabled:opacity-50"
        >
          Enviar
        </button>
      </div>
    </div>
  );
};

export default MindsetChatbot;
