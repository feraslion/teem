import React, { useState } from 'react';
import { Language } from '../types';
import { Building2, Lock, Mail, RefreshCw, KeyRound, Fingerprint, HelpCircle, ArrowRight } from 'lucide-react';

interface LoginViewProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onLoginSuccess: (user: { nameAr: string; nameEn: string; roleAr: string; roleEn: string }) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  language,
  setLanguage,
  onLoginSuccess,
}) => {
  const isAr = language === 'ar';

  const [username, setUsername] = useState('audit@capitalledger.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Simulate authenticating for 1.2 seconds, then trigger callback
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess({
        nameAr: 'كريم حرب المعتمد',
        nameEn: 'Karim Harb',
        roleAr: 'المدير المالي والمدقق الرئيسي',
        roleEn: 'Finance Director & Auditor',
      });
    }, 1200);
  };

  const handleBiometricClick = () => {
    setLoading(true);
    setError(null);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess({
        nameAr: 'كريم حرب المعتمد',
        nameEn: 'Karim Harb',
        roleAr: 'المدير المالي والمدقق الرئيسي',
        roleEn: 'Finance Director & Auditor',
      });
    }, 850);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 p-4 transition-colors duration-200">
      
      {/* Absolute top language quick switcher during login */}
      <div className={`absolute top-6 ${isAr ? 'left-6' : 'right-6'}`}>
        <button
          onClick={() => setLanguage(isAr ? 'en' : 'ar')}
          className="px-4 py-2 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-xl text-xs font-semibold uppercase tracking-wider transition"
        >
          {isAr ? 'English Console' : 'الواجهة العربية'}
        </button>
      </div>

      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800/80 rounded-3xl p-8 relative overflow-hidden shadow-2xl">
        
        {/* Subtle glowing sphere background accent */}
        <div className="absolute -top-12 -right-12 h-36 w-36 bg-indigo-600/10 rounded-full blur-2xl"></div>

        <div className="flex flex-col items-center text-center space-y-4 mb-8">
          {/* Logo element */}
          <div className="h-12 w-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white font-sans">
              {isAr ? 'الدفتر المالي المؤسساتي' : 'Capital Ledger Portal'}
            </h1>
            <p className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest leading-none mt-1">
              {isAr ? 'نظام المصادقة والتسجيل الآمن' : 'Secure Accounting Authority'}
            </p>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={`block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5 ${isAr ? 'text-right' : ''}`}>
              {isAr ? 'بريد تسجيل الدخول أو الكود المعرف' : 'Log In Email Address'}
            </label>
            <div className="relative">
              <span className={`absolute ${isAr ? 'right-3' : 'left-3'} top-2.5 text-zinc-500`}>
                <Mail className="h-4.5 w-4.5" />
              </span>
              <input
                type="email"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. auditor@capital.com"
                className={`w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2.5 ${isAr ? 'pr-10 pl-3 text-right' : 'pl-10 pr-3'} text-xs outline-none focus:border-indigo-605 focus:border-indigo-600 text-white font-mono transition`}
                dir="ltr"
              />
            </div>
          </div>

          <div>
            <label className={`block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5 ${isAr ? 'text-right' : ''}`}>
              {isAr ? 'كلمة السر المشفرة' : 'Encrypted Password'}
            </label>
            <div className="relative">
              <span className={`absolute ${isAr ? 'right-3' : 'left-3'} top-2.5 text-zinc-500`}>
                <Lock className="h-4.5 w-4.5" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2.5 ${isAr ? 'pr-10 pl-3 text-right' : 'pl-10 pr-3'} text-xs outline-none focus:border-indigo-650 focus:border-indigo-600 text-white font-mono transition`}
                dir="ltr"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full text-center py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 disabled:bg-zinc-800 text-white text-xs font-extrabold transition shadow-lg shadow-indigo-600/15 flex items-center justify-center gap-2"
          >
            {loading ? (
              <RefreshCw className="h-4 w-4 animate-spin text-white" />
            ) : (
              <>
                <span>{isAr ? 'دخول آمن لمنظومة الحسابات' : 'Secure Log In'}</span>
                <ArrowRight className={`h-4.5 w-4.5 ${isAr ? 'rotate-180' : ''}`} />
              </>
            )}
          </button>
        </form>

        {/* Separator for Biometrics */}
        <div className="relative flex py-5 items-center">
          <div className="flex-grow border-t border-zinc-800/80"></div>
          <span className="flex-shrink mx-4 text-[10px] text-zinc-500 font-mono font-bold uppercase">
            {isAr ? 'المصادقة بمفتاح الأمان' : 'Hardware Access Keys'}
          </span>
          <div className="flex-grow border-t border-zinc-800/80"></div>
        </div>

        {/* Biometrics button */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleBiometricClick}
            disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:bg-zinc-900 text-zinc-300 font-bold text-xs transition"
          >
            <Fingerprint className="h-4 w-4 text-indigo-400" />
            <span>{isAr ? 'بصمة الإصبع' : 'Passkey Bio'}</span>
          </button>

          <button
            type="button"
            onClick={handleBiometricClick}
            disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:bg-zinc-900 text-zinc-300 font-bold text-xs transition"
          >
            <KeyRound className="h-4 w-4 text-indigo-400" />
            <span>{isAr ? 'مفتاح USB' : 'USB Security Fob'}</span>
          </button>
        </div>

        {/* Terms of Service & Privacy disclaimer */}
        <div className="text-center mt-8 text-[9px] text-zinc-500 leading-relaxed max-w-xs mx-auto">
          {isAr 
            ? 'منظومة كابيتال ليدجر مشفرة بشهادات أمان عالية. بمتابعة دخولك توافق على سياسات العملات المزدوجة المعترف بها قانونياً.' 
            : 'All transactions session are secure. Continued access implies conformance to MOF corporate legal disclosure standard laws.'}
        </div>

      </div>
    </div>
  );
};
