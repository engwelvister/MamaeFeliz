import React from 'react';

type Screen = 'home' | 'weekly' | 'quiz' | 'diary';

interface BottomNavProps {
  currentScreen: Screen | 'subscription'; // Allow subscription screen as well
  setScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{
    // FIX: Changed JSX.Element to React.ReactElement to resolve namespace issue.
    icon: React.ReactElement;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${isActive ? 'text-pink-500' : 'text-gray-400 hover:text-pink-400'}`}
    >
        {icon}
        <span className="text-xs font-medium">{label}</span>
    </button>
);

const HomeIcon = ({ isActive }: { isActive: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill={isActive ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);

const CalendarIcon = ({ isActive }: { isActive: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill={isActive ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const QuizIcon = ({ isActive }: { isActive: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill={isActive ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const DiaryIcon = ({ isActive }: { isActive: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill={isActive ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.5 8.25V6.002a2.002 2.002 0 012-2h13.002a2 2 0 012 2v11.996a2 2 0 01-2 2H5.498a2 2 0 01-2-2v-2.25" />
    </svg>
);

const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, setScreen }) => {
  // FIX: Changed JSX.Element to React.ReactElement to resolve namespace issue.
  const navItems: { screen: Screen; label: string; icon: (isActive: boolean) => React.ReactElement }[] = [
    { screen: 'home', label: 'Início', icon: (isActive) => <HomeIcon isActive={isActive} /> },
    { screen: 'weekly', label: 'Semanas', icon: (isActive) => <CalendarIcon isActive={isActive} /> },
    { screen: 'quiz', label: 'Quiz', icon: (isActive) => <QuizIcon isActive={isActive} /> },
    { screen: 'diary', label: 'Diário', icon: (isActive) => <DiaryIcon isActive={isActive} /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200 shadow-top">
      <div className="flex justify-around items-center h-full max-w-lg mx-auto">
        {navItems.map(item => (
            <NavItem 
                key={item.screen}
                label={item.label}
                icon={item.icon(currentScreen === item.screen)}
                isActive={currentScreen === item.screen}
                onClick={() => setScreen(item.screen)}
            />
        ))}
      </div>
    </div>
  );
};

export default BottomNav;
