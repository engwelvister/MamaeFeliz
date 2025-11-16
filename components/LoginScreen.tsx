
import React from 'react';

interface LoginScreenProps {
  onLogin: () => void;
}

const AppleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19.333 12.02c0 1.25.103 2.533-.314 3.755a5.15 5.15 0 0 1-1.2 1.833c-.785.733-1.803 1.156-2.827 1.156-1.023 0-2-.41-2.82-1.143-.833-.744-1.44-1.856-1.812-2.968-.372-1.112-.48-2.223-.48-2.223s.012-1.1.378-2.223c.366-1.11.96-2.193 1.78-2.93.834-.736 1.837-1.168 2.87-1.168.91 0 1.84.375 2.618 1.058a5.156 5.156 0 0 1 1.6 3.53zm-6.264-6.425c.01-.01.02-.02.03-.03.585-.63 1.03-1.494 1.2-2.455-.41-.013-.82-.013-1.23-.013-1.23 0-2.4.46-3.26 1.28-.79.74-1.31 1.78-1.49 2.85.45.03 1.1.08 1.6.08s1.08-.04 1.55-.16a4.13 4.13 0 0 1 1.6-.54z"/></svg>
);

const GoogleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
);

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 to-rose-200 p-4">
      <div className="w-full max-w-sm mx-auto bg-white rounded-2xl shadow-xl p-8 text-center">
        <h1 className="text-4xl font-bold text-pink-500 mb-2">Bem-vinda!</h1>
        <p className="text-gray-500 mb-8">Acompanhe sua jornada mágica.</p>
        
        <form className="space-y-4">
          <div>
            <input 
              type="email" 
              placeholder="E-mail"
              className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="Senha"
              className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
          </div>
          <button 
            type="button"
            onClick={onLogin}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-4 rounded-lg transition-transform transform hover:scale-105"
          >
            Entrar
          </button>
        </form>

        <div className="my-6 flex items-center">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-4 text-gray-400 text-sm">OU</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <div className="space-y-3">
            <button
                onClick={onLogin}
                className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 rounded-lg transition"
            >
                <GoogleIcon />
                Continuar com Google
            </button>
            <button
                onClick={onLogin}
                className="w-full flex items-center justify-center gap-3 bg-black hover:bg-gray-800 text-white font-semibold py-3 px-4 rounded-lg transition"
            >
                <AppleIcon />
                Continuar com Apple
            </button>
        </div>

        <div className="mt-6 text-sm">
            <a href="#" className="text-pink-500 hover:underline">Esqueceu a senha?</a>
            <p className="text-gray-500 mt-2">
                Não tem uma conta? <a href="#" className="text-pink-500 font-bold hover:underline">Cadastre-se</a>
            </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
