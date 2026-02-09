'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Loader2, AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  const handleRecover = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (email.includes('@')) {
      setIsSent(true);
    } else {
      setError('Por favor, insira um e-mail válido.');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 md:p-6 font-sans">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        
        <div className="hidden md:block space-y-8 animate-in slide-in-from-left duration-700">
          <div className="space-y-4">
            <span className="text-brand-blue font-bold tracking-widest uppercase text-sm">Segurança</span>
            <h1 className="text-6xl font-black text-white leading-tight">
              Recupere seu <br/>
              <span className="text-brand-blue">Acesso.</span>
            </h1>
            <p className="text-text-muted text-xl max-w-md leading-relaxed">
              Não se preocupe, acontece com os melhores. Enviaremos um link de redefinição para o seu e-mail cadastrado.
            </p>
          </div>
          
          <button 
            onClick={() => router.push('/')}
            className="group flex items-center gap-3 text-white font-semibold hover:text-brand-blue transition-colors cursor-pointer"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            Voltar para o Login
          </button>
        </div>

        <div className="flex justify-center md:justify-end animate-in zoom-in duration-500">
          <div className="w-full max-w-[420px] bg-panel/60 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 shadow-2xl border border-white/5">
            
            {!isSent ? (
              <>
                <div className="mb-8 md:mb-10 text-center">
                  <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Esqueceu a senha?</h2>
                  <p className="text-text-muted text-sm mt-2">Insira seu e-mail para receber as instruções</p>
                </div>
                
                <form onSubmit={handleRecover} className="space-y-5 md:space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">E-mail</label>
                    <div className="relative group">
                      <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-blue transition-colors" />
                      <input 
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="exemplo@saude.com"
                        className="w-full bg-background/40 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition-all text-base"
                        required
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-brand-blue hover:bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-brand-blue/20 transition-all active:scale-[0.98] flex items-center justify-center disabled:opacity-50 cursor-pointer"
                  >
                    {isLoading ? <Loader2 className="animate-spin" /> : "Enviar Instruções"}
                  </button>

                  <div className="md:hidden text-center pt-2">
                    <button 
                      type="button"
                      onClick={() => router.push('/')}
                      className="text-sm text-text-muted inline-flex items-center gap-2"
                    >
                      <ArrowLeft size={14} /> Voltar ao Login
                    </button>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-red-400 text-sm justify-center bg-red-400/10 py-3 rounded-xl border border-red-400/20 animate-in fade-in zoom-in">
                      <AlertCircle size={16} />
                      <span>{error}</span>
                    </div>
                  )}
                </form>
              </>
            ) : (
              <div className="text-center py-4 md:py-8 animate-in zoom-in duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-green-500/20 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} className="text-green-500 md:hidden" />
                  <CheckCircle2 size={40} className="text-green-500 hidden md:block" />
                </div>
                <h2 className="text-2xl font-black text-white mb-4">E-mail Enviado!</h2>
                <p className="text-text-muted text-sm md:text-base leading-relaxed mb-8">
                  Verifique sua caixa de entrada para o link enviado para <br className="hidden md:block"/>
                  <span className="text-white font-medium">{email}</span>.
                </p>
                <button 
                  onClick={() => router.push('/')}
                  className="w-full bg-white/5 hover:bg-white/10 text-white py-4 rounded-2xl font-bold border border-white/10 transition-all cursor-pointer"
                >
                  Voltar ao Login
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}