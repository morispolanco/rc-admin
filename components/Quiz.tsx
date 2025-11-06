
import React, { useState } from 'react';
import type { QuizQuestion } from '../types';
import CheckIcon from './icons/CheckIcon';

interface QuizProps {
  questions: QuizQuestion[];
}

const Quiz: React.FC<QuizProps> = ({ questions }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelectAnswer = (questionIndex: number, option: string) => {
    if (submitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: option,
    });
  };

  const handleSubmit = () => {
    let currentScore = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        currentScore++;
      }
    });
    setScore(currentScore);
    setSubmitted(true);
  };

  const getOptionClasses = (questionIndex: number, option: string) => {
    if (!submitted) {
      return `border-slate-600 ${selectedAnswers[questionIndex] === option ? 'bg-cyan-900/70 ring-2 ring-cyan-500' : 'bg-slate-700 hover:bg-slate-600'}`;
    }
    const isCorrect = option === questions[questionIndex].correctAnswer;
    const isSelected = selectedAnswers[questionIndex] === option;
    if (isCorrect) return 'bg-green-500/20 border-green-500 text-green-300 ring-2 ring-green-500';
    if (isSelected && !isCorrect) return 'bg-red-500/20 border-red-500 text-red-300 ring-2 ring-red-500';
    return 'border-slate-600 bg-slate-700';
  };

  return (
    <div className="space-y-8">
      {questions.map((q, index) => (
        <div key={index} className="bg-slate-800/50 p-6 rounded-lg">
          <p className="text-lg font-medium text-slate-100 mb-4">{`${index + 1}. ${q.question}`}</p>
          <div className="space-y-3">
            {q.options.map((option, optionIndex) => (
              <button
                key={optionIndex}
                onClick={() => handleSelectAnswer(index, option)}
                disabled={submitted}
                className={`w-full text-left p-3 rounded-md border transition-colors duration-200 ${getOptionClasses(index, option)}`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="mt-8 text-center">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Enviar Respuestas
          </button>
        ) : (
          <div className="bg-slate-800 p-6 rounded-lg inline-flex flex-col items-center">
            <h3 className="text-2xl font-bold text-white mb-2">¡Cuestionario Completado!</h3>
            <p className="text-xl text-cyan-400">
              Tu puntuación: {score} de {questions.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
