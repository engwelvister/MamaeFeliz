
import React from 'react';
import type { User } from '../types';
import { PlanType } from '../types';
import { weeklyData } from '../constants';

interface HomeScreenProps {
  user: User;
  onLogout: () => void;
  navigateToSubscription: () => void;
}

const SizeComparisonCard: React.FC<{ week: number }> = ({ week }) => {
    const data = weeklyData.find(w => w.week === week) || weeklyData[0];
    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center space-x-4">
            <img src={data.sizeComparison.image} alt={data.sizeComparison.item} className="w-20 h-20 object-cover rounded-full" />
            <div>
                <p className="text-gray-500 text-sm">Seu bebê tem o tamanho de</p>
                <p className="text-2xl font-bold text-pink-500">{data.sizeComparison.item}</p>
            </div>
        </div>
    );
};

const PremiumBanner: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between cursor-pointer" onClick={onClick}>
        <div>
            <h3 className="font-bold text-xl">Desbloqueie o Premium!</h3>
            <p className="text-sm">Conteúdos, quizzes e mais.</p>
        </div>
        <div className="bg-white text-pink-500 font-bold py-2 px-4 rounded-full">
            Ver Planos
        </div>
    </div>
)

const HomeScreen: React.FC<HomeScreenProps> = ({ user, onLogout, navigateToSubscription }) => {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <header className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold text-gray-800">Olá, {user.name}!</h1>
            <p className="text-gray-500">Você está na {user.pregnancyWeek}ª semana.</p>
        </div>
        <button onClick={onLogout} className="text-gray-400 hover:text-pink-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
        </button>
      </header>

      <SizeComparisonCard week={user.pregnancyWeek} />
      
      {user.plan === PlanType.Free && <PremiumBanner onClick={navigateToSubscription} />}

      <div className="bg-rose-100 p-6 rounded-2xl shadow-inner-soft">
        <h3 className="font-bold text-xl text-rose-800 mb-3">Jornada Compartilhada</h3>
        <p className="text-rose-700 mb-4">Convide o papai ou seu/sua parceiro(a) para acompanhar a gestação com você!</p>
        <button className="bg-rose-500 text-white font-bold py-2 px-6 rounded-full w-full hover:bg-rose-600 transition">
            {user.partnerInvited ? 'Gerenciar Convite' : 'Convidar Parceiro(a)'}
        </button>
      </div>

      <div>
        <h3 className="font-bold text-xl text-gray-700 mb-3">Ferramentas Úteis</h3>
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl shadow-md text-center">
                <span className="text-4xl">📝</span>
                <p className="font-semibold mt-2">Checklists</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-md text-center">
                <span className="text-4xl">❤️</span>
                <p className="font-semibold mt-2">Sintomas</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
