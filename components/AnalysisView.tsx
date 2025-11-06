import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import BookIcon from './icons/BookIcon';
import PaperAirplaneIcon from './icons/PaperAirplaneIcon';

interface AnalysisViewProps {
  caseStudy: string;
  topic: string;
  messages: ChatMessage[];
  isBotTyping: boolean;
  onSendMessage: (message: string) => void;
  onReset: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({
  caseStudy,
  topic,
  messages,
  isBotTyping,
  onSendMessage,
  onReset,
}) => {
  const [inputValue, setInputValue] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isBotTyping]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isBotTyping) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-white">Análisis del Caso: <span className="text-cyan-400">{topic}</span></h1>
          <button onClick={onReset} className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            Generar Nuevo Caso
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel: Case Study */}
          <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg flex flex-col h-[80vh]">
            <div className="flex items-center mb-4 flex-shrink-0">
              <BookIcon className="w-8 h-8 text-cyan-400 mr-3" />
              <h2 className="text-2xl font-bold text-white">Caso de Estudio</h2>
            </div>
            <div className="overflow-y-auto pr-4">
              <p className="text-base leading-relaxed whitespace-pre-wrap font-sans">{caseStudy}</p>
            </div>
          </div>

          {/* Right Panel: Chatbot */}
          <div className="bg-slate-800/50 rounded-lg shadow-lg flex flex-col h-[80vh]">
            <div className="p-4 border-b border-slate-700 flex-shrink-0">
                <h2 className="text-2xl font-bold text-white text-center">Tutor de Razonamiento Crítico</h2>
            </div>
            <div className="flex-grow p-4 overflow-y-auto">
                <div className="space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-lg px-4 py-2 rounded-lg ${msg.sender === 'user' ? 'bg-cyan-800 text-white' : 'bg-slate-700 text-slate-200'}`}>
                                <p className="text-base whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        </div>
                    ))}
                    {isBotTyping && (
                        <div className="flex justify-start">
                            <div className="max-w-lg px-4 py-3 rounded-lg bg-slate-700 text-slate-200">
                                <div className="flex items-center space-x-1">
                                    <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce"></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>
            </div>
            <div className="p-4 border-t border-slate-700 flex-shrink-0">
                <form onSubmit={handleSubmit} className="flex space-x-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        disabled={isBotTyping}
                        placeholder="Escribe tu respuesta..."
                        className="flex-grow bg-slate-700 border border-slate-600 text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        aria-label="Chat input"
                    />
                    <button
                        type="submit"
                        disabled={isBotTyping || !inputValue.trim()}
                        className="bg-cyan-600 text-white p-3 rounded-lg disabled:bg-slate-600 disabled:cursor-not-allowed hover:bg-cyan-700 transition-colors"
                        aria-label="Send message"
                    >
                        <PaperAirplaneIcon className="w-6 h-6" />
                    </button>
                </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;
