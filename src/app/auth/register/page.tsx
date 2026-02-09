'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Loader2, AlertCircle, Eye, EyeOff, ArrowLeft } from 'lucide-react';

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 md:p-6 font-sans">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        
        <div className="hidden md:block text-white space-y-8 animate-in slide-in-from-right duration-700 md:order-2">
          <h1 className="text-6xl md:text-7xl font-black tracking-tight leading-tight">
            Crie sua <br/>
            <span className="text-brand-blue">Conta.</span>
          </h1>
          <p className="text-text-muted text-lg max-w-md leading-relaxed">
            Junte-se a empresas que otimizaram sua gestão de saúde com o Nexu CRM.
          </p>
          <button 
            onClick={() => router.push('/')}
            className="flex items-center gap-2 bg-white/5 cursor-pointer hover:bg-white/10 text-white px-8 py-3 rounded-full font-bold transition-all border border-white/10"
          >
            <ArrowLeft size={18} /> Já tenho conta
          </button>
        </div>

        <div className="flex justify-center md:justify-start animate-in zoom-in duration-500 md:order-1">
          <div className="w-full max-w-[440px] bg-panel/60 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 shadow-2xl border border-white/5">
            <div className="mb-8">
              <h2 className="text-3xl font-black text-white tracking-tight">Novo Membro</h2>
              <p className="text-text-muted text-sm mt-2 md:hidden">Preencha os dados para se cadastrar</p>
            </div>
            
            <form onSubmit={handleRegister} className="space-y-4 md:space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 tracking-wider">Usuário</label>
                <div className="relative group">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-blue transition-colors" />
                  <input 
                    type="text"
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    placeholder="Nome de usuário"
                    className="w-full bg-background/40 border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-brand-blue transition-all text-base"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 tracking-wider">E-mail Corporativo</label>
                <div className="relative group">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-blue transition-colors" />
                  <input 
                    type="email"
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="email@empresa.com"
                    className="w-full bg-background/40 border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-brand-blue transition-all text-base"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 tracking-wider">Senha</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full bg-background/40 border border-white/10 rounded-2xl px-4 pr-10 py-3.5 text-white focus:outline-none focus:border-brand-blue transition-all text-base"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 tracking-wider">Confirmar</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      className="w-full bg-background/40 border border-white/10 rounded-2xl px-4 pr-10 py-3.5 text-white focus:outline-none focus:border-brand-blue transition-all text-base"
                      required
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-brand-blue hover:bg-blue-600 text-white py-4 rounded-2xl font-bold mt-4 shadow-lg shadow-brand-blue/20 transition-all active:scale-[0.98] flex items-center cursor-pointer justify-center disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : "Criar Minha Conta"}
              </button>

              <div className="md:hidden text-center pt-2">
                <button 
                  type="button"
                  onClick={() => router.push('/')}
                  className="text-sm text-text-muted"
                >
                  Já tem uma conta? <span className="text-brand-blue font-bold">Entrar</span>
                </button>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-400 text-xs justify-center bg-red-400/10 py-2 rounded-xl border border-red-400/20">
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