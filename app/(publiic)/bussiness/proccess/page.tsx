'use client';
export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2, Clock, UserCheck, Send, Mail, Lock,
  Sparkles, Loader2, ShieldCheck, Building2,
  Home
} from 'lucide-react';
import { useTranslations } from 'next-intl';

// ---- Process bosqichlari ----
const STEPS = [
  { id: 1, label: 'so‘rovYuborildi', icon: Send, color: '#27AE60' },
  { id: 2, label: 'adminTekshiryapti', icon: Clock, color: '#F59E0B' },
  { id: 3, label: 'qabulQilindi', icon: CheckCircle2, color: '#2B7AEC' },
];

// ---- ProcessView - faqat jarayonni ko‘rsatadi ----
function ProcessView({
  currentStep,
  login,
  password,
  onComplete,
}: {
  currentStep: number;
  login?: string;
  password?: string;
  onComplete?: () => void;
}) {
  const t = useTranslations('BussinessProcess');
  const [showCredentials, setShowCredentials] = useState(false);
  const router = useRouter();
  useEffect(() => {
    if (currentStep === 3) {
      const timer = setTimeout(() => setShowCredentials(true), 600);
      return () => clearTimeout(timer);
    } else {
      setShowCredentials(false);
    }
  }, [currentStep]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#1A3A6B] via-[#2B7AEC] to-[#1A3A6B] p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-2xl rounded-3xl bg-white/95 p-8 shadow-2xl backdrop-blur-sm sm:p-12"
      >
     <button
    onClick={() => router.push('/')}  
    className="flex items-center gap-2 rounded-xl bg-blue-400 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-blue-500 hover:scale-105"
  >
    <Home size={18} />
    <span className="hidden sm:inline">{t('btnText')}</span>
  </button>
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-400/20 blur-2xl" />
        <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-sky-400/20 blur-2xl" />

        <div className="relative">
          <div className="mb-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-500 text-white shadow-lg"
            >
              <Building2 size={32} />
            </motion.div>
            <h1 className="text-2xl font-bold text-[#1A3A6B] sm:text-3xl">
              {t('partnerRequestTitle') || 'Sheriklik so‘rovi'}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {t('partnerRequestDesc') || 'So‘rovingiz ko‘rib chiqilmoqda, iltimos kuting.'}
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 top-8 h-[calc(100%-4rem)] w-0.5 bg-slate-200 sm:left-6">
              <motion.div
                className="h-full w-full origin-top rounded-full"
                style={{ background: 'linear-gradient(to bottom, #27AE60, #F59E0B, #2B7AEC)' }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: (currentStep - 1) / 2 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              />
            </div>

            <div className="space-y-8">
              {STEPS.map((step, idx) => {
                const isActive = currentStep >= step.id;
                const isCurrent = currentStep === step.id;
                const isComplete = currentStep > step.id;
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.15 }}
                    className="relative flex items-start gap-4 pl-12 sm:pl-14"
                  >
                    <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 bg-white sm:h-10 sm:w-10"
                      style={{
                        borderColor: isActive ? step.color : '#E2E8F0',
                        boxShadow: isActive ? `0 0 0 4px ${step.color}30` : 'none',
                      }}
                    >
                      {isComplete ? (
                        <CheckCircle2 size={18} className="text-white" style={{ color: step.color }} />
                      ) : isCurrent ? (
                        <Loader2 size={18} className="animate-spin text-white" style={{ color: step.color }} />
                      ) : (
                        <Icon size={16} className="text-slate-400" />
                      )}
                    </div>

                    <div className="flex-1 pt-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold"
                          style={{ color: isActive ? step.color : '#94A3B8' }}>
                          {t(step.label) || step.label}
                        </span>
                        {isCurrent && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700"
                          >
                            {t('inProgress') || 'jarayonda'}
                          </motion.span>
                        )}
                        {isComplete && (
                          <CheckCircle2 size={14} className="text-emerald-500" />
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {isActive
                          ? step.id === 1
                            ? t('step1Desc') || 'So‘rovingiz muvaffaqiyatli yuborildi'
                            : step.id === 2
                            ? t('step2Desc') || 'Admin tomonidan tekshirilmoqda'
                            : t('step3Desc') || 'Sizga ruxsat berildi!'
                          : t('stepPending') || 'Kutilmoqda...'}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <AnimatePresence>
            {currentStep === 3 && showCredentials && login && password && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-inner"
              >
                <div className="flex items-center gap-2 text-emerald-800">
                  <ShieldCheck size={20} />
                  <span className="font-semibold">{t('credentialsTitle') || 'Sizning maʼlumotlaringiz'}</span>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 shadow-sm">
                    <Mail size={16} className="text-slate-400" />
                    <span className="text-sm font-medium text-slate-700">{login}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 shadow-sm">
                    <Lock size={16} className="text-slate-400" />
                    <span className="text-sm font-medium text-slate-700">{password}</span>
                  </div>
                </div>
                <p className="mt-2 text-xs text-emerald-700">
                  {t('saveCredentials') || 'Iltimos, ushbu maʼlumotlarni saqlab qo‘ying!'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex justify-center"
            >
              <button
                onClick={onComplete}
                className="flex items-center gap-2 rounded-xl bg-[#2B7AEC] px-8 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
              >
                <Sparkles size={18} />
                {t('goToDashboard') || 'Dashboardga o‘tish'}
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

// ---- Asosiy BusinessDashboard ----
export default function BusinessDashboard() {
  const t = useTranslations('BussinessProcess');
  const router = useRouter();
  const [status, setStatus] = useState<'pending' | 'approved' | 'rejected' | null>(null);
  const [currentStep, setCurrentStep] = useState(2);
  const [login, setLogin] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  useEffect(() => {
    const storedStatus = localStorage.getItem('partnerStatus') as 'pending' | 'approved' | 'rejected' | null;
    const storedLogin = localStorage.getItem('partnerLogin') || '';
    const storedPassword = localStorage.getItem('partnerPassword') || '';
    setLogin(storedLogin);
    setPassword(storedPassword);

    // Agar status mavjud bo'lmasa yoki 'pending' bo'lmasa, login sahifasiga yo'naltirish
    if (!storedStatus) {
      router.push('/login');
      return;
    }

    if (storedStatus === 'approved') {
      setStatus('approved');
      setCurrentStep(3);
    } else if (storedStatus === 'rejected') {
      setStatus('rejected');
    } else if (storedStatus === 'pending') {
      setStatus('pending');
      setCurrentStep(2);
    } else {
      // Boshqa holatlar (masalan, noto'g'ri qiymat) – login ga o'tkazish
      router.push('/login');
    }
  }, [router]);

  const handleComplete = () => {
    localStorage.setItem('partnerStatus', 'approved');
    setStatus('approved');
    setCurrentStep(3);
  };

  // Agar status hali aniqlanmagan bo‘lsa (lekin redirect bo‘lmagan bo‘lsa), loading
  if (status === null) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#2B7AEC]" />
      </div>
    );
  }

  // Pending holati – ProcessView
  if (status === 'pending') {
    return (
      <ProcessView
        currentStep={currentStep}
        login={login}
        password={password}
        onComplete={handleComplete}
      />
    );
  }

  // Rejected holati – xatolik sahifasi
  if (status === 'rejected') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-red-50 p-6">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
            <span className="text-3xl">⛔</span>
          </div>
          <h2 className="text-2xl font-bold text-red-700">
            {t('rejectedTitle') || 'So‘rov rad etildi'}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {t('rejectedDesc') || 'Afsuski, sizning sheriklik so‘rovingiz qabul qilinmadi. Qayta urinib ko‘ring.'}
          </p>
          <button
            onClick={() => router.push('/register')}
            className="mt-6 rounded-xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            {t('tryAgain') || 'Qayta ro‘yxatdan o‘tish'}
          </button>
        </div>
      </div>
    );
  }
}