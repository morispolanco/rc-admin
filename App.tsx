import React, { useState, useCallback } from 'react';
import TopicSelector from './components/TopicSelector';
import LoadingView from './components/LoadingView';
import ResultsView from './components/ResultsView';
import AnalysisView from './components/AnalysisView';
import { generateBusinessCase, getChatResponse, generateQuiz } from './services/geminiService';
import type { QuizQuestion, ChatMessage } from './types';

type AppStep = 'selection' | 'loading' | 'analysis' | 'quizLoading' | 'results' | 'error';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('selection');
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [caseStudy, setCaseStudy] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [analysisSummary, setAnalysisSummary] = useState<string>('');
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [error, setError] = useState<string>('');

  const handleGenerate = useCallback(async (topic: string) => {
    setStep('loading');
    setSelectedTopic(topic);
    try {
      const generatedCase = await generateBusinessCase(topic);
      setCaseStudy(generatedCase);

      const initialBotMessage = await getChatResponse(generatedCase, []);
      setMessages([{ sender: 'bot', text: initialBotMessage }]);
      setStep('analysis');
    } catch (e) {
      handleError(e);
    }
  }, []);

  const handleSendMessage = useCallback(async (userInput: string) => {
    const newMessages: ChatMessage[] = [...messages, { sender: 'user', text: userInput }];
    setMessages(newMessages);
    setIsBotTyping(true);

    try {
        const botResponseText = await getChatResponse(caseStudy, newMessages);
        
        const summaryMarker = 'RESUMEN DEL ANÁLISIS:';
        if (botResponseText.includes(summaryMarker)) {
            const parts = botResponseText.split(summaryMarker);
            const finalBotMessage = parts[0].trim();
            const summary = parts[1].trim();

            if (finalBotMessage) {
              setMessages(prev => [...prev, { sender: 'bot', text: finalBotMessage }]);
            }
            
            handleAnalysisComplete(summary);
        } else {
            setMessages(prev => [...prev, { sender: 'bot', text: botResponseText }]);
        }
    } catch (e) {
        handleError(e);
    } finally {
        setIsBotTyping(false);
    }
  }, [messages, caseStudy]);
  
  const handleAnalysisComplete = useCallback(async (summary: string) => {
    setAnalysisSummary(summary);
    setStep('quizLoading');
    try {
        const generatedQuizData = await generateQuiz(caseStudy, summary);
        setQuizQuestions(generatedQuizData.questions);
        setStep('results');
    } catch (e) {
        handleError(e);
    }
  }, [caseStudy]);

  const handleError = (e: unknown) => {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      console.error(e);
      setError(`Hubo un error al procesar la solicitud. Por favor, intente de nuevo. Detalles: ${errorMessage}`);
      setStep('error');
  };

  const handleReset = () => {
    setStep('selection');
    setSelectedTopic('');
    setCaseStudy('');
    setMessages([]);
    setAnalysisSummary('');
    setQuizQuestions([]);
    setError('');
  };

  const renderContent = () => {
    switch (step) {
      case 'selection':
        return <TopicSelector onSelectTopic={handleGenerate} />;
      case 'loading':
        return <LoadingView message="Generando un caso de estudio empresarial complejo..." />;
      case 'analysis':
        return (
            <AnalysisView 
                caseStudy={caseStudy}
                topic={selectedTopic}
                messages={messages}
                isBotTyping={isBotTyping}
                onSendMessage={handleSendMessage}
                onReset={handleReset}
            />
        );
      case 'quizLoading':
        return <LoadingView message="Creando el cuestionario de evaluación final..." />;
      case 'results':
        return (
          <ResultsView
            topic={selectedTopic}
            caseStudy={caseStudy}
            analysisSummary={analysisSummary}
            quizQuestions={quizQuestions}
            onReset={handleReset}
          />
        );
      case 'error':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
            <h2 className="text-2xl font-semibold text-red-400 mb-4">Error</h2>
            <p className="text-slate-300 max-w-lg mb-6">{error}</p>
            <button onClick={handleReset} className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-lg">
              Volver a Empezar
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return <div className="bg-slate-900 min-h-screen font-sans">{renderContent()}</div>;
};

export default App;
