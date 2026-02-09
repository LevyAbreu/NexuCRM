'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, User, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulação de delay para feedback visual
    await new Promise(resolve => setTimeout(resolve, 1500));

    const validUsers = ['admin'];
    if (!validUsers.includes(username.toLowerCase())) {
      setError('Usuário não cadastrado.');
      setIsLoading(false);
      return;
    }

    if (password !== '0000') {
      setError('Senha incorreta.');
      setIsLoading(false);
      return;
    }

    router.push('/system');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 md:p-20 font-sans">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">
        
        {/* Lado Esquerdo: Boas-vindas */}
        <div className="text-white space-y-6">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
            Bem vindo!
          </h1>
          <p className="text-text-muted text-lg max-w-md leading-relaxed">
            Acesse o painel administrativo do seu HealthHubApp para gerenciar seus clientes e consultas.
          </p>
          <button 
            onClick={() => router.push('/register')}
            className="bg-brand-blue hover:opacity-90 text-white px-10 py-3 rounded-full font-bold transition-all shadow-lg active:scale-95"
          >
            Registrar
          </button>
        </div>

        {/* Lado Direito: Card de Login */}
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[420px] bg-panel rounded-[2rem] p-10 shadow-2xl border border-halli-border">
            <h2 className="text-3xl font-bold text-white text-center mb-10 tracking-tight">Login</h2>
            
            <form onSubmit={handleLogin} className="space-y-8">
              {/* Input Usuário */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-300 ml-1">Login</label>
                <div className="relative group">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-brand-blue transition-colors" />
                  <input 
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Your login"
                    className="w-full bg-background/50 border border-halli-border rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-blue transition-all"
                    required
                  />
                </div>
              </div>

              {/* Input Senha */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-300 ml-1">Password</label>
                <div className="relative group">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-brand-blue transition-colors" />
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="********"
                    className="w-full bg-background/50 border border-halli-border rounded-2xl pl-12 pr-12 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-brand-blue transition-all"
                    required
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-white"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <div className="text-right">
                  <button type="button" className="text-xs text-text-muted hover:text-white transition-colors">
                    Esqueceu sua senha?
                  </button>
                </div>
              </div>

              {/* Botão Entrar Dinâmico */}
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-brand-blue hover:opacity-90 text-white py-4 rounded-2xl font-bold text-lg shadow-[0_0_20px_rgba(0,71,255,0.2)] transition-all active:scale-[0.98] flex items-center justify-center disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : "Entrar"}
              </button>

              {/* Social Login */}
              <div className="flex justify-center gap-6 pt-4 border-t border-halli-border">
                <button type="button" className="p-2 hover:bg-white/5 rounded-lg transition-all">
                  <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-6 h-6" />
                </button>
                <button type="button" className="p-2 hover:bg-white/5 rounded-lg transition-all">
                  <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="Facebook" className="w-6 h-6" />
                </button>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-400 text-xs justify-center animate-bounce">
                  <AlertCircle size={14} />
                  <span>{error}</span>
                </div>
              )}
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}