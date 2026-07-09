'use client';

import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getDashboardPath, saveAuthSession, type AccountRole } from '@/libs/authRoutes';
// Local Page type to avoid importing from a non-existing module
type Page = 'user-dashboard' | 'register' | 'business-dashboard' | 'staff'

interface Props { navigate: (p: Page) => void }

export default function LoginPage({ navigate }: Props) {
  void navigate;
  const [showPass, setShowPass] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const [emailError, setEmailError] = useState("");
  const [selectedRole, setSelectedRole] = useState<AccountRole>('user');
  const handleLogin = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setEmailError("");

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      saveAuthSession(selectedRole);
      router.push(getDashboardPath(selectedRole));
    }, 1200);
  };


  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1A3A6B 0%, #2B7AEC 50%, #1A3A6B 100%)' }}>
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10"
          style={{ background: '#27AE60' }} />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10"
          style={{ background: '#2B7AEC' }} />
        <div className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full opacity-5"
          style={{ background: '#FFFFFF' }} />
      </div>

      <div className="animate-fade-in relative z-10 w-full max-w-[420px] mx-4">
        <div className="bg-white rounded-3xl shadow-2xl p-10">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group mb-3"
          >
            <div
              className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-br
              from-blue-600
              via-sky-500
              to-indigo-600
              text-lg
              font-bold
              text-white
              shadow-lg
              transition-all
              duration-300
              group-hover:scale-110
              group-hover:rotate-6
              "
            >
              B
            </div>

            <div className="leading-tight">
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                Book.<span className="text-[#60A5FA]">io</span>
              </h1>

              <p className="text-xs text-slate-500">
                Universal Booking
              </p>
            </div>
          </Link>

          {/* Title */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2" style={{ color: '#1A3A6B' }}>Welcome back</h2>
            <p className="text-base" style={{ color: '#64748B' }}>Login to your account</p>
          </div>

          {/* Form */}
          <div className="space-y-5">
            <InputField
              icon={<Mail size={18} />}
              type="email"
              placeholder="Enter your email"
              pattern="[a-zA-Z0-9._%+-]+@gmail\.com"

              value={email}
              onChange={setEmail}
              required
            />
            <div className="relative">
              <InputField
                icon={<Lock size={18} />}
                type={showPass ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e); 
                  setEmailError("")}}
                rightElement={
                  <button onClick={() => setShowPass(!showPass)}
                    className="text-gray-400 hover:text-gray-600 transition-colors">
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />
                  {emailError && (
                    <p className="absolute mt-2 text-sm text-red-500">
                      {emailError}
                    </p>
                  )}
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input
                    type="radio"
                    name="auth-role"
                    checked={selectedRole === 'user'}
                    onChange={() => setSelectedRole('user')}
                    className="h-4 w-4"
                  />
                  User
                </label>
                <label className="flex items-center gap-2 text-slate-600">
                  <input
                    type="radio"
                    name="auth-role"
                    checked={selectedRole === 'organization'}
                    onChange={() => setSelectedRole('organization')}
                    className="h-4 w-4"
                  />
                  Organization
                </label>
              </div>
              <button onClick={() => router.push('/forgot-password')} className="text-sm font-medium transition-colors hover:opacity-80"
                style={{ color: '#2B7AEC' }}>
                Forgot password?
              </button>
            </div>
          </div>

          {/* Login button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="mt-6 w-full h-12 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.95] disabled:opacity-70"
            style={{ background: '#27AE60', boxShadow: '0 4px 15px rgba(39,174,96,0.35)' }}>
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full spinner" />
            ) : (
              <>Login <ArrowRight size={18} /></>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px" style={{ background: '#E2E8F0' }} />
            <span className="text-sm" style={{ color: '#64748B' }}>or continue with</span>
            <div className="flex-1 h-px" style={{ background: '#E2E8F0' }} />
          </div>

          {/* Social buttons */}
          <div className="grid grid-cols-1 gap-3">
            {[
              { label: 'Google', icon: GoogleIcon },
            ].map(({ label, icon: Icon }) => (
              <button key={label}
                className="h-11 rounded-xl border flex items-center justify-center gap-2 font-medium text-sm transition-all hover:bg-gray-200 hover:scale-[1.02] active:scale-[0.95]"
                style={{ borderColor: '#E2E8F0', color: '#1A3A6B' }}>
                <Icon />
              </button>
            ))}
          </div>

          {/* Footer */}
          <p className="text-center text-sm mt-6" style={{ color: '#64748B' }}>
            Don&apos;t have an account?{' '}
            <button onClick={() => router.push('/register')}
              className="font-semibold transition-colors hover:opacity-80"
              style={{ color: '#2B7AEC' }}>
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

function InputField({
  icon, type, placeholder, value, onChange, rightElement, pattern, required
}: {
  icon: React.ReactNode
  type: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  rightElement?: React.ReactNode
  pattern?: string
  required?: boolean
}) {
  const [focused, setFocused] = useState(false)
  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors"
        style={{ color: focused ? '#2B7AEC' : '#64748B' }}>
        {icon}
      </div>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        pattern={pattern}
        required={required}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full h-12 pl-11 pr-11 rounded-xl text-sm outline-none transition-all duration-200"
        style={{
          border: `2px solid ${focused ? '#2B7AEC' : '#E2E8F0'}`,
          boxShadow: focused ? '0 0 0 4px rgba(43,122,236,0.1)' : 'none',
          background: '#FFFFFF',
          color: '#1A3A6B',
        }}
      />
      {rightElement && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2">{rightElement}</div>
      )}
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function TelegramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#229ED9">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  )
}
