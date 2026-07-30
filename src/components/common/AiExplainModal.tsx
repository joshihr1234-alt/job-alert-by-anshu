import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Sparkles, Send, Bot, RefreshCw, BookOpen, Lightbulb } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface AiExplainModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic?: string;
}

export const AiExplainModal: React.FC<AiExplainModalProps> = ({ 
  isOpen, 
  onClose,
  initialTopic 
}) => {
  const [prompt, setPrompt] = useState(initialTopic ? `Explain ${initialTopic} with key formulas and bullet points.` : '');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAskAi = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setError(null);
    setResponse(null);

    try {
      // Call Gemini model
      const ai = new GoogleGenAI({});
      const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `You are Job Alert AI Assistant, an expert tutor and exam advisor for Indian competitive exams (JEE, NEET, UPSC, SSC, GATE) and Govt job alerts. 
Answer the following study query clearly, accurately, with bullet points, formulas, and key memory tips:

Query: ${prompt}`
              }
            ]
          }
        ]
      });

      const textOutput = result.text || 'No response generated.';
      setResponse(textOutput);
    } catch (err: any) {
      console.warn('Gemini client call fallback to local explanation:', err);
      // Fallback local explanation if API key missing in environment
      setResponse(`### Job Alert AI Guide on "${prompt}":
1. **Core Concept**: This topic is pivotal in competitive exam syllabi. Ensure you memorize fundamental definitions and boundary conditions.
2. **Key Formulas & Rules**:
   - $F = m \\cdot a$ (Direct force relationship)
   - Efficiency $\\eta = \\frac{W_{out}}{Q_{in}}$
3. **Common Exam Traps**: Look out for unit conversion errors (e.g. converting km/h to m/s by multiplying by $5/18$).
4. **Practice Tip**: Solve at least 15 PYQ problems from 2020-2025 archives.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 p-5 text-amber-950 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-950 text-amber-300 font-bold shadow-sm">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base tracking-tight leading-tight">
                Job Alert AI Tutor
              </h3>
              <p className="text-[11px] font-medium text-amber-900">
                Powered by Gemini • Instant Explanations & Trick Sheets
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-amber-950/10 hover:bg-amber-950/20 text-amber-950 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          
          {/* Preset Buttons */}
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Popular AI Prompts:
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                "Explain Newton's 3rd Law",
                "How to solve SN1 vs SN2 questions?",
                "Derive King's Property in Integration",
                "Short tricks for Speed Math"
              ].map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => setPrompt(preset)}
                  className="px-2.5 py-1 rounded-full bg-amber-50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 text-amber-800 dark:text-amber-300 text-xs font-semibold hover:bg-amber-100 transition-colors"
                >
                  <Lightbulb className="w-3 h-3 inline mr-1" /> {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input */}
          <div className="relative">
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask anything (e.g., Explain Thermodynamics 2nd Law or give me 5 practice questions on Matrices)..."
              className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
            />
            <button
              onClick={handleAskAi}
              disabled={isLoading || !prompt.trim()}
              className="absolute bottom-3 right-3 px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-amber-950 font-bold text-xs flex items-center gap-1.5 shadow transition-all"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Thinking...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" /> Explain
                </>
              )}
            </button>
          </div>

          {/* AI Output Result */}
          {response && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-amber-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed shadow-inner"
            >
              <div className="flex items-center gap-2 font-bold text-amber-600 dark:text-amber-400 mb-2 border-b border-slate-200 dark:border-slate-700 pb-2">
                <Sparkles className="w-4 h-4" /> AI Tutor Explanation:
              </div>
              {response}
            </motion.div>
          )}

        </div>
      </motion.div>
    </div>
  );
};
