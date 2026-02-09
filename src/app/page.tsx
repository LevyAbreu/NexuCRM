'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, User, Loader2, AlertCircle, Eye, EyeOff, ArrowRight } from 'lucide-react';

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

    await new Promise(resolve => setTimeout(resolve, 1200));

    if (username.toLowerCase() === 'admin' && password === '0000') {
      router.push('/system');
    } else {
      setError('Credenciais inválidas. Tente admin / 0000');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 md:p-6 font-sans">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div className="hidden md:block space-y-8 animate-in slide-in-from-left duration-700">
          <div className="space-y-4">
            <span className="text-brand-blue font-bold tracking-widest uppercase text-sm">Nexu CRM</span>
            <h1 className="text-7xl font-black text-white leading-tight">
              Gerencie com <br/>
              <span className="text-brand-blue">Precisão.</span>
            </h1>
            <p className="text-text-muted text-xl max-w-md leading-relaxed">
              O painel de CRM mais moderno para monitorar seus leads e acompanhar sua equipe em tempo real.
            </p>
          </div>
          
          <Link 
            href="/auth/register"
            className="group inline-flex items-center gap-3 text-white font-semibold hover:text-brand-blue transition-colors"
          >
            Não tem uma conta? <span className="underline decoration-brand-blue/30">Registre-se agora</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="flex justify-center md:justify-end animate-in zoom-in duration-500">
          <div className="w-full max-w-[420px] bg-panel/60 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 shadow-2xl border border-white/5">
            <div className="mb-8 md:mb-10 text-center">
              <h2 className="text-3xl font-black text-white tracking-tight">Login</h2>
              <p className="text-text-muted text-sm mt-2">Acesse sua conta para continuar</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-5 md:space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Username</label>
                <div className="relative group">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-blue transition-colors" />
                  <input 
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="ex: admin"
                    className="w-full bg-background/40 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition-all text-base"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Senha</label>
                  <Link 
                    href="/auth/forgotPassword"
                    className="text-[10px] text-brand-blue hover:underline uppercase font-bold"
                  >
                    Esqueceu?
                  </Link>
                </div>

                <div className="relative group">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-blue transition-colors" />
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-background/40 border border-white/10 rounded-2xl pl-12 pr-12 py-4 text-white focus:outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition-all text-base"
                    required
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white cursor-pointer transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-brand-blue hover:bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-brand-blue/20 transition-all cursor-pointer active:scale-[0.98] flex items-center justify-center disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : "Entrar no Sistema"}
              </button>

              <div className="md:hidden text-center pt-2">
                <Link href="/auth/register" className="text-sm text-text-muted">
                  Não tem conta? <span className="text-brand-blue font-bold">Registre-se</span>
                </Link>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-400 text-sm justify-center bg-red-400/10 py-3 rounded-xl border border-red-400/20 animate-in fade-in zoom-in">
                  <AlertCircle size={16} />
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