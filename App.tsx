import React, { useState, useCallback, useEffect } from 'react';
import LandingScreen from './components/LandingScreen';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import WeeklyTracker from './components/WeeklyTracker';
import Quiz from './components/Quiz';
import Diary from './components/Diary';
import SubscriptionScreen from './components/SubscriptionScreen';
import BottomNav from './components/BottomNav';
import type { User, PlanType } from './types';
import { initialUser } from './constants';

type View = 'landing' | 'login' | 'app';
type Screen = 'home' | 'weekly' | 'quiz' | 'diary' | 'subscription';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [view, setView] = useState<View>('landing');

  const handleLogin = useCallback(() => {
    setUser(initialUser);
    setView('app');
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    setView('landing');
  }, []);
  
  const handleSetPlan = useCallback((plan: PlanType) => {
      if(user) {
          setUser({...user, plan});
          setCurrentScreen('home');
      }
  }, [user]);
  
  const renderScreen = () => {
    switch(currentScreen) {
      case 'home':
        return <HomeScreen user={user!} onLogout={handleLogout} navigateToSubscription={() => setCurrentScreen('subscription')} />;
      case 'weekly':
        return <WeeklyTracker week={user!.pregnancyWeek} />;
      case 'quiz':
        return <Quiz userPlan={user!.plan} />;
      case 'diary':
        return <Diary userPlan={user!.plan} />;
      case 'subscription':
        return <SubscriptionScreen onSelectPlan={handleSetPlan} />;
      default:
        return <HomeScreen user={user!} onLogout={handleLogout} navigateToSubscription={() => setCurrentScreen('subscription')} />;
    }
  }

  if (view === 'landing') {
    return <LandingScreen onNavigateToLogin={() => setView('login')} />;
  }

  if (view === 'login') {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-pink-50 text-gray-800 flex flex-col">
      <main className="flex-grow pb-20">
        {renderScreen()}
      </main>
      <BottomNav currentScreen={currentScreen} setScreen={setCurrentScreen} />
    </div>
  );
};

export default App;
