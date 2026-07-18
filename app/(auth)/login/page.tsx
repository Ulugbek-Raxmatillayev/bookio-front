'use client'
export const dynamic = 'force-dynamic';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BriefcaseBusiness, Eye, EyeOff, Lock, Phone, Store, UserRound } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {useTranslations} from 'next-intl';
import { getDashboardPath, saveAuthSession, type AccountRole } from '@/libs/authRoutes';
import { overallLogin, type OverallLoginDto } from '@/services/auth.service';
import { showToast } from 'nextjs-toast-notify';

type LoginRole = Exclude<AccountRole, 'organization' | null>;

const PHONE_PREFIX = '+998';

export default function LoginPage() {
  const t = useTranslations('Auth');
  const router = useRouter();
  const [role, setRole] = useState<LoginRole | null>(null);
  const [phone, setPhone] = useState(PHONE_PREFIX);
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const roles: Array<{id: LoginRole; title: string; description: string; icon: typeof UserRound; accent: string}> = [
    {id: 'user', title: t('user'), description: t('userDescription'), icon: UserRound, accent: '#2B7AEC'},
    {id: 'staff', title: t('staff'), description: t('staffDescription'), icon: BriefcaseBusiness, accent: '#8B5CF6'},
    {id: 'partner', title: t('partner'), description: t('partnerDescription'), icon: Store, accent: '#27AE60'}
  ];
  const isStaff = role === 'staff';
  const selectedRole = roles.find((item) => item.id === role);

  const handlePhoneChange = (value: string) => {
    const digits = value.replace(/\D/g, '');
    const suffix = digits.startsWith('998') ? digits.slice(3) : digits;
    setPhone(`${PHONE_PREFIX}${suffix.slice(0, 9)}`);
    setError('');
  };

  const getPhoneNumber = () => phone.replace(/\D/g, '').replace(/^998/, '');

  const selectRole = (nextRole: LoginRole) => {
    setRole(nextRole);
    setError('');
  };

  const handleLogin = async () => {
    if (!role) return;

    let payload: OverallLoginDto;

    if (isStaff) {
      if (!login.trim() || !password) {
        setError(t('credentialsRequired'));
        return;
      }
      payload = { role: 'staff', login: login.trim(), password };
    } else {
      const phoneNumber = getPhoneNumber();
      if (phoneNumber.length !== 9) {
        setError(t('phoneRequired'));
        return;
      }
      payload = { role, phone_number: phoneNumber };
    }

    setLoading(true);
    setError('');

    try {
      const response = await overallLogin(payload);
      const token = response.data?.access_token ?? response.data?.token;

      if (token) {
        localStorage.setItem('token', token);
      }

      saveAuthSession(role);
      router.push(getDashboardPath(role));
    } catch (requestError: unknown) {
      const message =
        typeof requestError === 'object' && requestError !== null && 'response' in requestError
          ? (requestError as { response?: { data?: { detail?: string; message?: string } } }).response?.data?.detail ??
            (requestError as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      setError(message || t('loginFailed'));
       showToast.error(t('loginFailed'), {
      duration: 4000, // 4 seconds
      position: "top-right",
      transition: "bounceIn",
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
      sound: true,
      progress: true
    });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8"
      style={{ background: 'linear-gradient(135deg, #1A3A6B 0%, #2B7AEC 50%, #1A3A6B 100%)' }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-400 opacity-15 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-sky-300 opacity-15 blur-3xl" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-[520px] rounded-3xl bg-white p-7 shadow-2xl sm:p-10"
      >
        <Link href="/" className="group mb-8 flex w-fit items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-sky-500 to-indigo-600 text-lg font-bold text-white shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">B</div>
          <div className="leading-tight">
            <p className="text-xl font-bold tracking-tight text-slate-900">Book.<span className="text-[#60A5FA]">io</span></p>
            <p className="text-xs text-slate-500">Universal Booking</p>
          </div>
        </Link>

        <AnimatePresence mode="wait">
          {!role ? (
            <motion.div key="roles" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }}>
              <h1 className="text-3xl font-bold text-[#1A3A6B]">{t('chooseRole')}</h1>
              <p className="mt-2 text-base text-slate-500">{t('chooseRoleDescription')}</p>
              <div className="mt-7 space-y-3">
                {roles.map(({ id, title, description, icon: Icon, accent }) => (
                  <motion.button
                    key={id}
                    type="button"
                    whileHover={{ x: 5, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => selectRole(id)}
                    className="group flex w-full items-center gap-4 rounded-2xl border-2 border-slate-100 p-4 text-left transition-colors hover:border-blue-200 hover:bg-blue-50/50"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md" style={{ background: accent }}><Icon size={23} /></span>
                    <span className="flex-1"><span className="block font-semibold text-slate-800">{title}</span><span className="mt-0.5 block text-sm text-slate-500">{description}</span></span>
                    <ArrowRight className="text-slate-300 transition-transform group-hover:translate-x-1" size={20} />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
              <button type="button" onClick={() => setRole(null)} className="mb-5 flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-[#2B7AEC]"><ArrowLeft size={17} /> {t('changeRole')}</button>
              <div className="mb-7 flex items-center gap-3">
                {selectedRole && <span className="flex h-11 w-11 items-center justify-center rounded-xl text-white" style={{ background: selectedRole.accent }}><selectedRole.icon size={21} /></span>}
                <div><h1 className="text-3xl font-bold text-[#1A3A6B]">{t('welcome')}</h1><p className="text-slate-500">{t('signInAs', {role: selectedRole?.title ?? ''})}</p></div>
              </div>

              <div className="space-y-5">
                {isStaff ? (
                  <>
                    <TextInput icon={<UserRound size={18} />} placeholder={t('login')} value={login} onChange={(value) => { setLogin(value); setError(''); }} autoComplete="username" />
                    <TextInput icon={<Lock size={18} />} type={showPassword ? 'text' : 'password'} placeholder={t('password')} value={password} onChange={(value) => { setPassword(value); setError(''); }} autoComplete="current-password" rightElement={<button type="button" onClick={() => setShowPassword((value) => !value)} className="text-slate-400 transition-colors hover:text-slate-600" aria-label={t('password')}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>} />
                  </>
                ) : (
                  <TextInput icon={<Phone size={18} />} type="tel" placeholder={t('phone')} value={phone} onChange={handlePhoneChange} maxLength={13} autoComplete="tel" />
                )}
                {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
              </div>

              <motion.button type="button" whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: loading ? 1 : 0.98 }} onClick={handleLogin} disabled={loading} className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl font-semibold text-white shadow-lg transition-opacity disabled:cursor-not-allowed disabled:opacity-70" style={{ background: selectedRole?.accent, boxShadow: `0 7px 20px ${selectedRole?.accent}55` }}>
                {loading ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" /> : <>{t('signIn')} <ArrowRight size={18} /></>}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-7 text-center text-sm text-slate-500">{t('registerPrompt')} <button type="button" onClick={() => router.push('/register')} className="font-semibold text-[#2B7AEC] transition-opacity hover:opacity-75">{t('register')}</button></p>
      </motion.section>
    </main>
  );
}

function TextInput({ icon, type = 'text', placeholder, value, onChange, rightElement, maxLength, autoComplete }: {
  icon: React.ReactNode;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  rightElement?: React.ReactNode;
  maxLength?: number;
  autoComplete?: string;
}) {
  return <div className="relative"><span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span><input type={type} placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} maxLength={maxLength} autoComplete={autoComplete} className="h-12 w-full rounded-xl border-2 border-slate-200 bg-white py-2 pl-11 pr-11 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#2B7AEC] focus:ring-4 focus:ring-blue-100" />{rightElement && <span className="absolute right-4 top-1/2 -translate-y-1/2">{rightElement}</span>}</div>;
}
