
import React, { useState } from 'react';
import { generateMindsetVisualization } from '../services/geminiService';
import { MindsetCategory } from '../types';

/**
 * Defining AIStudio interface to match the environment's expected type structure.
 * This resolves the conflict where 'aistudio' must be of type 'AIStudio'.
 */
interface AIStudio {
  hasSelectedApiKey: () => Promise<boolean>;
  openSelectKey: () => Promise<void>;
}

declare global {
  interface Window {
    /**
     * Ensuring aistudio uses the correct named type to resolve TypeScript modifier and type mismatches.
     * This fix addresses the error: "All declarations of 'aistudio' must have identical modifiers".
     */
    aistudio: AIStudio;
  }
}

const ImageVisualizer: React.FC<{ category: MindsetCategory }> = ({ category }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [size, setSize] = useState<"1K" | "2K" | "4K">("1K");

  const handleGenerate = async () => {
    setLoading(true);
    try {
      /**
       * Per API Key Selection rules: check if a key is selected.
       * If not, trigger the selection dialog.
       */
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await window.aistudio.openSelectKey();
      }
      
      const url = await generateMindsetVisualization(category, size);
      setImageUrl(url);
    } catch (err: any) {
      /**
       * If the request fails due to missing entity, prompt user to select a key again.
       */
      if (err.message?.includes("Requested entity was not found")) {
        await window.aistudio.openSelectKey();
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-heading text-yellow-500 uppercase tracking-widest text-sm">Visualización de tu Mente</h3>
        <div className="flex gap-2">
          {["1K", "2K", "4K"].map((s) => (
            <button
              key={s}
              onClick={() => setSize(s as any)}
              className={`text-[10px] px-2 py-1 rounded border ${size === s ? 'border-yellow-500 text-yellow-500 bg-yellow-500/10' : 'border-white/20 text-white/40'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="aspect-video bg-black rounded-lg border border-white/5 overflow-hidden relative flex items-center justify-center">
        {imageUrl ? (
          <img src={imageUrl} alt="AI Mindset Visualization" className="w-full h-full object-cover" />
        ) : (
          <div className="text-center p-8">
            <p className="text-white/30 text-xs italic mb-4">Genera una representación artística de tu mentalidad {category.toLowerCase()} en resolución {size}.</p>
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="bg-white/10 border border-white/20 text-white px-6 py-2 rounded font-bold text-xs hover:bg-white/20 transition-all disabled:opacity-50"
            >
              {loading ? 'Imaginando...' : 'Generar Arte IA'}
            </button>
          </div>
        )}
        {loading && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center flex-col gap-2">
            <div className="w-8 h-8 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-[10px] text-yellow-500 font-bold uppercase tracking-widest">Renderizando Redes Neuronales...</p>
          </div>
        )}
      </div>
      
      {imageUrl && (
        <a 
          href={imageUrl} 
          download={`mindset-${category}-${size}.png`}
          className="block text-center text-[10px] text-white/40 hover:text-white transition-all"
        >
          Descargar imagen en alta resolución
        </a>
      )}
    </div>
  );
};

export default ImageVisualizer;
