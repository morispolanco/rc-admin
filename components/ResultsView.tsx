import React, { useState } from 'react';
import type { QuizQuestion } from '../types';
import Quiz from './Quiz';
import BookIcon from './icons/BookIcon';
import LightbulbIcon from './icons/LightbulbIcon';
import CheckIcon from './icons/CheckIcon';

interface ResultsViewProps {
  caseStudy: string;
  analysisSummary: string;
  quizQuestions: QuizQuestion[];
  topic: string;
  onReset: () => void;
}

type Tab = 'analysis' | 'quiz';

const ResultsView: React.FC<ResultsViewProps> = ({ caseStudy, analysisSummary, quizQuestions, topic, onReset }) => {
  const [activeTab, setActiveTab] = useState<Tab>('analysis');

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-white">Resultados del Caso: <span className="text-cyan-400">{topic}</span></h1>
            <button onClick={onReset} className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                Generar Nuevo Caso
            </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel: Case Study */}
          <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg">
            <div className="flex items-center mb-4">
              <BookIcon className="w-8 h-8 text-cyan-400 mr-3"/>
              <h2 className="text-2xl font-bold text-white">Caso de Estudio</h2>
            </div>
            <div className="max-w-none whitespace-pre-wrap font-sans text-base leading-relaxed">
              {caseStudy}
            </div>
          </div>

          {/* Right Panel: Tabs */}
          <div>
            <div className="mb-4 border-b border-slate-700">
              <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                <button
                  onClick={() => setActiveTab('analysis')}
                  className={`${activeTab === 'analysis' ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-500'}
                             whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg flex items-center transition-colors`}
                >
                  <LightbulbIcon className="w-6 h-6 mr-2" />
                  Análisis y su Utilidad
                </button>
                <button
                  onClick={() => setActiveTab('quiz')}
                  className={`${activeTab === 'quiz' ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-500'}
                             whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg flex items-center transition-colors`}
                >
                  <CheckIcon className="w-6 h-6 mr-2" />
                  Evaluación Final
                </button>
              </nav>
            </div>
            
            <div>
              {activeTab === 'analysis' && (
                <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg">
                   <div className="bg-slate-900/50 border border-cyan-500/30 p-4 rounded-lg mb-6">
                        <div className="flex items-center mb-2">
                            <LightbulbIcon className="w-6 h-6 text-cyan-400 mr-3" />
                            <h3 className="text-xl font-bold text-white">La Utilidad del Razonamiento Crítico</h3>
                        </div>
                        <p className="text-slate-300">
                            El análisis que ha completado demuestra cómo un enfoque estructurado y crítico puede transformar la toma de decisiones. En lugar de reaccionar instintivamente, un administrador utiliza estos principios para desglosar problemas complejos, evaluar la evidencia objetivamente, identificar riesgos ocultos (como supuestos falsos o falacias) y considerar múltiples soluciones. Este proceso conduce a estrategias más robustas, decisiones mejor fundamentadas y un liderazgo más efectivo.
                        </p>
                    </div>
                  <div className="max-w-none whitespace-pre-wrap font-sans text-base leading-relaxed">
                    {analysisSummary}
                  </div>
                </div>
              )}
              {activeTab === 'quiz' && (
                <Quiz questions={quizQuestions} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsView;