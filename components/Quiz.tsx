
import React, { useState } from 'react';
import type { QuizQuestion } from '../types';
import { PlanType } from '../types';
import { quizQuestions } from '../constants';

interface QuizProps {
  userPlan: PlanType;
}

const Quiz: React.FC<QuizProps> = ({ userPlan }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const availableQuestions = quizQuestions.filter(q => userPlan !== PlanType.Free || !q.premium);
  const currentQuestion = availableQuestions[currentQuestionIndex];

  const handleAnswerClick = (option: string) => {
    setSelectedAnswer(option);
    if (option === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
    
    setTimeout(() => {
      const nextQuestion = currentQuestionIndex + 1;
      if (nextQuestion < availableQuestions.length) {
        setCurrentQuestionIndex(nextQuestion);
      } else {
        setShowScore(true);
      }
      setSelectedAnswer(null);
    }, 1000);
  };
  
  const getButtonClass = (option: string) => {
      if (!selectedAnswer) return "bg-white hover:bg-pink-100";
      if (option === currentQuestion.correctAnswer) return "bg-green-200 border-green-500";
      if (option === selectedAnswer && option !== currentQuestion.correctAnswer) return "bg-red-200 border-red-500";
      return "bg-white";
  }

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
  };

  if (showScore) {
    return (
      <div className="p-4 md:p-6 text-center flex flex-col items-center justify-center h-full">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
            <span className="text-6xl mb-4">🏆</span>
            <h2 className="text-3xl font-bold text-pink-500 mb-2">Quiz Concluído!</h2>
            <p className="text-gray-600 text-lg mb-6">
                Você acertou {score} de {availableQuestions.length} perguntas.
            </p>
            <button
                onClick={restartQuiz}
                className="bg-pink-500 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105"
            >
                Jogar Novamente
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Quiz da Gravidez</h1>
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-lg mx-auto">
        {currentQuestion.premium && userPlan === PlanType.Free ? (
            <div className="text-center p-4">
                <span className="text-4xl">👑</span>
                <h3 className="font-bold text-xl text-purple-600 mt-2">Conteúdo Premium</h3>
                <p className="text-gray-600 my-4">Esta pergunta é exclusiva para assinantes. Faça upgrade para ter acesso a todos os quizzes!</p>
                <button className="bg-purple-500 text-white font-bold py-2 px-6 rounded-full">Ver Planos</button>
            </div>
        ) : (
            <>
                <div className="mb-4">
                    <p className="text-gray-500 text-sm">Pergunta {currentQuestionIndex + 1}/{availableQuestions.length}</p>
                    <h2 className="text-xl font-semibold text-gray-800 mt-1">{currentQuestion.question}</h2>
                </div>
                <div className="space-y-3">
                    {currentQuestion.options.map(option => (
                        <button
                            key={option}
                            onClick={() => handleAnswerClick(option)}
                            disabled={!!selectedAnswer}
                            className={`w-full text-left p-4 rounded-lg border-2 transition ${getButtonClass(option)}`}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </>
        )}
      </div>
    </div>
  );
};

export default Quiz;
