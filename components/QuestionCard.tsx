
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  index: number;
  total: number;
  selectedOption: string | null;
  onSelect: (opt: string) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, index, total, selectedOption, onSelect }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center text-yellow-500 font-heading text-xl shrink-0">
          {index + 1}
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-heading uppercase tracking-wider text-white leading-tight">
            {question.text}
          </h2>
          <p className="text-white/60 text-sm mt-2">Selecciona la opción que más te identifique hoy.</p>
        </div>
      </div>

      <div className="grid gap-3">
        {(['A', 'B', 'C', 'D'] as const).map((key) => (
          <button
            key={key}
            onClick={() => onSelect(key)}
            className={`flex items-start gap-4 p-4 rounded-lg border transition-all text-left group
              ${selectedOption === key 
                ? 'bg-yellow-500/10 border-yellow-500/50 shadow-[0_0_20px_rgba(253,198,10,0.1)]' 
                : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/[0.07]'}`}
          >
            <div className={`w-6 h-6 rounded-full border-2 mt-0.5 shrink-0 flex items-center justify-center transition-colors
              ${selectedOption === key ? 'border-yellow-500' : 'border-white/20'}`}>
              {selectedOption === key && <div className="w-3 h-3 rounded-full bg-yellow-500" />}
            </div>
            <div>
              <span className="text-yellow-500 font-heading text-sm mr-2">{key}</span>
              <span className="text-white/90 font-medium">{question.opts[key]}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
