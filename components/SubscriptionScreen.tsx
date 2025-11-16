
import React from 'react';
import { PlanType } from '../types';

interface SubscriptionScreenProps {
  onSelectPlan: (plan: PlanType) => void;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const PlanCard: React.FC<{
    title: string;
    price: string;
    period: string;
    features: string[];
    isPopular?: boolean;
    onClick: () => void;
}> = ({ title, price, period, features, isPopular, onClick }) => (
    <div className={`border-2 p-6 rounded-2xl text-center transition-all duration-300 ${isPopular ? 'bg-pink-100 border-pink-500 transform scale-105 shadow-2xl' : 'bg-white border-gray-200'}`}>
        {isPopular && <div className="bg-pink-500 text-white text-xs font-bold py-1 px-3 rounded-full -mt-9 mb-4 inline-block">MAIS POPULAR</div>}
        <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
        <p className="text-4xl font-extrabold text-pink-500 my-4">{price}<span className="text-lg font-medium text-gray-500">/{period}</span></p>
        <ul className="space-y-2 text-left mb-6">
            {features.map(feature => (
                <li key={feature} className="flex items-center gap-2">
                    <CheckIcon />
                    <span className="text-gray-600">{feature}</span>
                </li>
            ))}
        </ul>
        <button 
            onClick={onClick}
            className={`w-full font-bold py-3 px-4 rounded-lg transition-transform transform hover:scale-105 ${isPopular ? 'bg-pink-500 text-white' : 'bg-pink-200 text-pink-700'}`}
        >
            Selecionar Plano
        </button>
    </div>
);


const SubscriptionScreen: React.FC<SubscriptionScreenProps> = ({ onSelectPlan }) => {
  return (
    <div className="p-4 md:p-6 bg-gradient-to-b from-pink-50 to-rose-100 min-h-screen">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-pink-500">Torne-se Premium</h1>
        <p className="text-gray-600 mt-2 max-w-lg mx-auto">Desbloqueie todos os recursos e tenha uma experiência completa na sua jornada!</p>
      </header>
      
      <div className="space-y-8 max-w-4xl mx-auto">
        <PlanCard
            title="Trimestral"
            price="R$ 19,90"
            period="tri"
            isPopular
            features={[
                'Tudo do plano básico',
                'Quizzes ilimitados',
                'Conteúdos extras',
                'Diário completo com fotos',
                'Alertas avançados',
            ]}
            onClick={() => onSelectPlan(PlanType.Quarterly)}
        />
        <div className="grid md:grid-cols-2 gap-8">
            <PlanCard
                title="Mensal"
                price="R$ 9,90"
                period="mês"
                features={[
                    'Acesso a conteúdos premium',
                    'Novos quizzes toda semana',
                    'Diário com fotos (até 10)',
                ]}
                onClick={() => onSelectPlan(PlanType.Monthly)}
            />
            <PlanCard
                title="Anual"
                price="R$ 59,90"
                period="ano"
                features={[
                    'Melhor custo-benefício',
                    'Todos os recursos premium',
                    'Acesso por toda a gestação',
                    'Suporte prioritário',
                ]}
                onClick={() => onSelectPlan(PlanType.Annual)}
            />
        </div>
      </div>
       <div className="text-center mt-8">
         <button onClick={() => onSelectPlan(PlanType.Free)} className="text-gray-500 hover:text-pink-500">Continuar com plano gratuito</button>
       </div>
    </div>
  );
};

export default SubscriptionScreen;
