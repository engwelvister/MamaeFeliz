
import React, { useState, useEffect } from 'react';
import { getWeeklyUpdate } from '../services/geminiService';
import { weeklyData } from '../constants';

interface WeeklyTrackerProps {
  week: number;
}

const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse space-y-4">
        <div className="h-6 bg-gray-200 rounded-md w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded-md w-full"></div>
        <div className="h-4 bg-gray-200 rounded-md w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded-md w-full"></div>
    </div>
)

const WeeklyTracker: React.FC<WeeklyTrackerProps> = ({ week }) => {
  const [content, setContent] = useState<{ baby: string; mom: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const data = weeklyData.find(w => w.week === week) || weeklyData[0];

  useEffect(() => {
    const fetchUpdate = async () => {
      setLoading(true);
      const weeklyContent = await getWeeklyUpdate(week);
      setContent(weeklyContent);
      setLoading(false);
    };

    fetchUpdate();
  }, [week]);

  return (
    <div className="p-4 md:p-6 space-y-6">
      <header className="text-center">
        <h1 className="text-4xl font-bold text-pink-500">Semana {week}</h1>
        <p className="text-gray-600 mt-2">Uma nova fase da sua jornada!</p>
      </header>

      <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center space-y-4">
        <img src={data.sizeComparison.image} alt={data.sizeComparison.item} className="w-32 h-32 object-cover rounded-full border-4 border-pink-200" />
        <p className="text-center text-lg">
          Seu bebê está do tamanho de <span className="font-bold text-pink-500">{data.sizeComparison.item}</span>!
        </p>
        <button className="bg-pink-100 text-pink-600 font-semibold py-2 px-4 rounded-full text-sm flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" /></svg>
            Compartilhar
        </button>
      </div>
      
      <div className="bg-white p-6 rounded-2xl shadow-lg space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-rose-500 mb-2">👶 O que acontece com o bebê:</h2>
          {loading ? <LoadingSkeleton /> : <p className="text-gray-700 leading-relaxed">{content?.baby}</p>}
        </div>
        <hr className="border-rose-100" />
        <div>
          <h2 className="text-2xl font-bold text-teal-500 mb-2">💖 O que acontece com a mamãe:</h2>
           {loading ? <LoadingSkeleton /> : <p className="text-gray-700 leading-relaxed">{content?.mom}</p>}
        </div>
      </div>
    </div>
  );
};

export default WeeklyTracker;
