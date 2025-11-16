
import React, { useState } from 'react';
import type { DiaryEntry } from '../types';
import { PlanType } from '../types';
import { sampleDiaryEntries } from '../constants';

interface DiaryProps {
  userPlan: PlanType;
}

const moodEmojis = {
    happy: '😄',
    sad: '😢',
    tired: '😴',
    excited: '🤩',
    nauseous: '🤢'
};

const Diary: React.FC<DiaryProps> = ({ userPlan }) => {
  const [entries, setEntries] = useState<DiaryEntry[]>(sampleDiaryEntries);
  const [isWriting, setIsWriting] = useState(false);
  const isPremium = userPlan !== PlanType.Free;

  const handleAddEntry = () => {
    if(!isPremium && entries.length >= 3) {
      alert("Assine o plano premium para adicionar anotações ilimitadas no diário!");
      return;
    }
    setIsWriting(true);
  }

  if (isWriting) {
      return (
        <div className="p-4">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Nova Entrada</h1>
            <div className="bg-white p-6 rounded-2xl shadow-lg max-w-lg mx-auto space-y-4">
                <textarea className="w-full h-32 p-3 border rounded-lg focus:ring-2 focus:ring-pink-400" placeholder="Como você está se sentindo hoje?"></textarea>
                <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                        {Object.entries(moodEmojis).map(([mood, emoji]) => (
                            <button key={mood} className="text-2xl p-2 rounded-full hover:bg-gray-100">{emoji}</button>
                        ))}
                    </div>
                    <label className="cursor-pointer text-pink-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <input type="file" className="hidden" />
                    </label>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setIsWriting(false)} className="flex-1 bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-full">Cancelar</button>
                    <button onClick={() => setIsWriting(false)} className="flex-1 bg-pink-500 text-white font-bold py-2 px-4 rounded-full">Salvar</button>
                </div>
            </div>
        </div>
      );
  }

  return (
    <div className="p-4 md:p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Meu Diário</h1>
        <button onClick={handleAddEntry} className="bg-pink-500 text-white rounded-full p-2 shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        </button>
      </div>
      
      <div className="space-y-4">
        {entries.map(entry => (
          <div key={entry.id} className="bg-white p-4 rounded-2xl shadow-md">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-bold text-gray-700">{entry.date}</p>
                <p className="text-gray-600 mt-2">{entry.text}</p>
              </div>
              <span className="text-2xl">{moodEmojis[entry.mood]}</span>
            </div>
            {entry.photo && <img src={entry.photo} alt="Entrada do diário" className="mt-4 rounded-lg w-full" />}
          </div>
        ))}
         {!isPremium && (
            <div className="text-center p-4 bg-purple-100 border-2 border-dashed border-purple-300 rounded-2xl">
                <h3 className="font-bold text-purple-700">Torne-se Premium!</h3>
                <p className="text-purple-600 text-sm">Adicione fotos e entradas ilimitadas no seu diário.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default Diary;
