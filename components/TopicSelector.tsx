import React from 'react';
import { BUSINESS_TOPICS } from '../constants';
import BookIcon from './icons/BookIcon';

interface TopicSelectorProps {
  onSelectTopic: (topic: string) => void;
}

const TopicSelector: React.FC<TopicSelectorProps> = ({ onSelectTopic }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6">
      <div className="text-center mb-10 max-w-2xl">
        <BookIcon className="w-16 h-16 mx-auto text-cyan-400 mb-4" />
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">Entrenamiento en Razonamiento Crítico</h1>
        <p className="text-lg sm:text-xl text-slate-400">
          Una herramienta interactiva diseñada para demostrar la utilidad del razonamiento crítico en la administración de empresas. Aprenda a aplicar principios analíticos para tomar mejores decisiones, identificar riesgos ocultos y formular estrategias más sólidas. Seleccione un área para comenzar.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
        {BUSINESS_TOPICS.map((topic) => (
          <button
            key={topic}
            onClick={() => onSelectTopic(topic)}
            className="p-4 sm:p-6 bg-slate-800 rounded-lg shadow-lg hover:bg-cyan-900/50 hover:ring-2 hover:ring-cyan-400 transition-all duration-300 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <h2 className="text-base sm:text-lg font-semibold text-white text-center">{topic}</h2>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TopicSelector;