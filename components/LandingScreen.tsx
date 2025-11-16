import React from 'react';

interface LandingScreenProps {
  onNavigateToLogin: () => void;
}

const LogoIcon = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z" fill="url(#paint0_linear_1_2)"/>
        <path d="M18.5 19.5C18.5 19.5 17.5 21 16 21C14.5 21 13.5 19.5 13.5 19.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="12.5" cy="14.5" r="1.5" fill="white"/>
        <circle cx="19.5" cy="14.5" r="1.5" fill="white"/>
        <defs>
            <linearGradient id="paint0_linear_1_2" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F472B6"/>
                <stop offset="1" stopColor="#EC4899"/>
            </linearGradient>
        </defs>
    </svg>
);


const LandingScreen: React.FC<LandingScreenProps> = ({ onNavigateToLogin }) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-rose-50 to-pink-100 text-gray-700 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <header className="flex justify-between items-center py-6">
          <div className="flex items-center gap-2">
            <LogoIcon />
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              MamaeFeliz
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-gray-600 font-medium">
            <a href="#" className="hover:text-pink-500 transition-colors">Recursos</a>
            <a href="#" className="hover:text-pink-500 transition-colors">Planos</a>
            <button onClick={onNavigateToLogin} className="hover:text-pink-500 transition-colors">Entrar</button>
            <button onClick={onNavigateToLogin} className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold px-5 py-2 rounded-lg shadow-md hover:scale-105 transition-transform">
              Cadastre-se
            </button>
          </nav>
          <button className="md:hidden text-gray-600">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
          </button>
        </header>

        {/* Hero Section */}
        <main className="flex flex-col items-center text-center pt-20 pb-24">
          <div className="bg-pink-200 text-pink-700 text-sm font-semibold px-4 py-1 rounded-full mb-4 inline-flex items-center gap-2 shadow-inner">
            <span role="img" aria-label="sparkles">✨</span>
            Acompanhamento completo para gestantes
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 leading-tight">
            Sua Jornada Materna com <br/> Muito Amor e Cuidado
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-600">
            Acompanhe cada semana da sua gravidez com informações afetivas, compartilhe momentos especiais e prepare-se para receber seu bebê com todo o carinho do mundo.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button onClick={onNavigateToLogin} className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:scale-105 transition-transform transform">
              Começar Gratuitamente
            </button>
            <button onClick={onNavigateToLogin} className="bg-white text-pink-600 font-bold px-8 py-4 rounded-xl shadow-lg border border-pink-200 hover:bg-pink-50 transition-all transform hover:scale-105">
              Conhecer Planos
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LandingScreen;
