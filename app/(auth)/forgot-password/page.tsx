'use client'
import { useState } from 'react'
import { BookOpen, Mail, ArrowLeft, ArrowRight, Lock, Eye, EyeOff, Check, KeyRound } from 'lucide-react'
import { useRouter } from 'next/navigation'
// Local Page type to avoid cross-file type import
type Page = 'login' | 'signup' | 'home' | 'dashboard' | string

interface Props { navigate: (p: Page) => void }

type Step = 'email' | 'otp' | 'reset' | 'success'

export default function ForgotPasswordPage() {
    const [step, setStep] = useState<Step>('email')
    const [emailError, setEmailError] = useState("");
    const [email, setEmail] = useState('')
    const [otp, setOtp] = useState(['', '', '', '', '', ''])
    const [newPass, setNewPass] = useState('')
    const [confirmPass, setConfirmPass] = useState('')
    const [showNew, setShowNew] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [loading, setLoading] = useState(false)
    const [emailFocused, setEmailFocused] = useState(false)
    const router = useRouter()
    const handleSendCode = () => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

        if (!emailRegex.test(email.trim())) {
            setEmailError("Please enter a valid Gmail address.");
            return;
        }

        setEmailError("");

        setLoading(true);

        setTimeout(() => {
            setLoading(false);
            setStep("otp");
        }, 1200);
    };

    const handleVerifyOtp = () => {
        if (otp.join('').length < 6) return
        setLoading(true)
        setTimeout(() => { setLoading(false); setStep('reset') }, 1000)
    }

    const handleReset = () => {
        if (!newPass || newPass !== confirmPass) return
        setLoading(true)
        setTimeout(() => { setLoading(false); setStep('success') }, 1200)
    }

    const handleOtpChange = (idx: number, val: string) => {
        if (!/^\d*$/.test(val)) return
        const next = [...otp]
        next[idx] = val.slice(-1)
        setOtp(next)
        if (val && idx < 5) {
            document.getElementById(`otp-${idx + 1}`)?.focus()
        }
    }

    const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
            document.getElementById(`otp-${idx - 1}`)?.focus()
        }
    }

    const strength = (() => {
        if (!newPass) return 0
        let s = 0
        if (newPass.length >= 8) s++
        if (/[A-Z]/.test(newPass)) s++
        if (/[0-9]/.test(newPass)) s++
        if (/[^A-Za-z0-9]/.test(newPass)) s++
        return s
    })()

    const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength]
    const strengthColor = ['', '#EF4444', '#F59E0B', '#2B7AEC', '#27AE60'][strength]

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #1A3A6B 0%, #2B7AEC 50%, #1A3A6B 100%)' }}>
            {/* Background blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10" style={{ background: '#27AE60' }} />
                <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10" style={{ background: '#2B7AEC' }} />
            </div>

            <div className="animate-fade-in relative z-10 w-full max-w-[420px] mx-4">
                <div className="bg-white rounded-3xl shadow-2xl p-10">
                    {/* Logo */}
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, #1A3A6B, #2B7AEC)' }}>
                            <BookOpen size={20} color="white" />
                        </div>
                        <span className="text-2xl font-bold" style={{ color: '#1A3A6B' }}>Omnibook</span>
                    </div>

                    {/* Step: Email */}
                    {step === 'email' && (
                        <div className="animate-fade-in">
                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                                style={{ background: '#EFF6FF' }}>
                                <KeyRound size={26} style={{ color: '#2B7AEC' }} />
                            </div>
                            <h2 className="text-2xl font-bold mb-2" style={{ color: '#1A3A6B' }}>Forgot password?</h2>
                            <p className="text-sm mb-8 leading-relaxed" style={{ color: '#64748B' }}>
                                No worries! Enter your email address and we'll send you a 6-digit code to reset your password.
                            </p>

                            <div className="mb-6">
                                <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1A3A6B' }}>Email address</label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors"
                                        style={{ color: emailFocused ? '#2B7AEC' : '#64748B' }}>
                                        <Mail size={18} />
                                    </div>
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => {setEmail(e.target.value), setEmailError("");}}
                                        pattern="[a-zA-Z0-9._%+-]+@gmail\.com"
                                        onFocus={() => setEmailFocused(true)}
                                        onBlur={() => setEmailFocused(false)}
                                        onKeyDown={e => e.key === 'Enter' && handleSendCode()}
                                        className="w-full h-12 pl-11 pr-4 rounded-xl text-sm outline-none transition-all duration-200"
                                        style={{
                                            border: `2px solid ${emailFocused ? '#2B7AEC' : '#E2E8F0'}`,
                                            boxShadow: emailFocused ? '0 0 0 4px rgba(43,122,236,0.1)' : 'none',
                                            color: '#1A3A6B',
                                        }}
                                        required
                                    />
                                    {emailError && (
                                        <p className="mt-2 text-sm text-red-500">
                                            {emailError}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <button
                                onClick={handleSendCode}
                                disabled={!email || loading}
                                className="w-full h-12 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.95] disabled:opacity-60 disabled:cursor-not-allowed"
                                style={{ background: '#27AE60', boxShadow: '0 4px 15px rgba(39,174,96,0.35)' }}>
                                {loading
                                    ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full spinner" />
                                    : <><span>Send Reset Code</span><ArrowRight size={18} /></>}
                            </button>
                        </div>
                    )}

                    {/* Step: OTP */}
                    {step === 'otp' && (
                        <div className="animate-fade-in">
                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                                style={{ background: '#F0FDF4' }}>
                                <Mail size={26} style={{ color: '#27AE60' }} />
                            </div>
                            <h2 className="text-2xl font-bold mb-2" style={{ color: '#1A3A6B' }}>Check your email</h2>
                            <p className="text-sm mb-2 leading-relaxed" style={{ color: '#64748B' }}>
                                We sent a 6-digit code to
                            </p>
                            <p className="text-sm font-semibold mb-8" style={{ color: '#1A3A6B' }}>{email}</p>

                            <div className="flex gap-2 justify-between mb-6">
                                {otp.map((digit, i) => (
                                    <input
                                        key={i}
                                        id={`otp-${i}`}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        onChange={e => handleOtpChange(i, e.target.value)}
                                        onKeyDown={e => handleOtpKeyDown(i, e)}
                                        className="w-12 h-14 rounded-xl text-center text-xl font-bold outline-none transition-all duration-200"
                                        style={{
                                            border: `2px solid ${digit ? '#2B7AEC' : '#E2E8F0'}`,
                                            boxShadow: digit ? '0 0 0 3px rgba(43,122,236,0.12)' : 'none',
                                            color: '#1A3A6B',
                                            background: digit ? '#F0F7FF' : '#FFFFFF',
                                        }}
                                    />
                                ))}
                            </div>

                            <button
                                onClick={handleVerifyOtp}
                                disabled={otp.join('').length < 6 || loading}
                                className="w-full h-12 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.95] disabled:opacity-60 disabled:cursor-not-allowed mb-4"
                                style={{ background: '#27AE60', boxShadow: '0 4px 15px rgba(39,174,96,0.35)' }}>
                                {loading
                                    ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full spinner" />
                                    : <><span>Verify Code</span><ArrowRight size={18} /></>}
                            </button>

                            <p className="text-center text-sm" style={{ color: '#64748B' }}>
                                Didn't receive it?{' '}
                                <button
                                    onClick={() => { setOtp(['', '', '', '', '', '']); setStep('email') }}
                                    className="font-semibold transition-colors hover:opacity-80"
                                    style={{ color: '#2B7AEC' }}>
                                    Resend code
                                </button>
                            </p>
                        </div>
                    )}

                    {/* Step: Reset */}
                    {step === 'reset' && (
                        <div className="animate-fade-in">
                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                                style={{ background: '#EFF6FF' }}>
                                <Lock size={26} style={{ color: '#2B7AEC' }} />
                            </div>
                            <h2 className="text-2xl font-bold mb-2" style={{ color: '#1A3A6B' }}>Set new password</h2>
                            <p className="text-sm mb-8 leading-relaxed" style={{ color: '#64748B' }}>
                                Create a strong password with at least 8 characters, including uppercase, numbers, and symbols.
                            </p>

                            <div className="space-y-4 mb-6">
                                {/* New password */}
                                <div>
                                    <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1A3A6B' }}>New Password</label>
                                    <PassField
                                        placeholder="Enter new password"
                                        value={newPass}
                                        onChange={setNewPass}
                                        show={showNew}
                                        onToggle={() => setShowNew(v => !v)}
                                    />
                                    {/* Strength bar */}
                                    {newPass && (
                                        <div className="mt-2">
                                            <div className="flex gap-1 mb-1">
                                                {[1, 2, 3, 4].map(i => (
                                                    <div key={i} className="flex-1 h-1 rounded-full transition-all duration-300"
                                                        style={{ background: i <= strength ? strengthColor : '#E2E8F0' }} />
                                                ))}
                                            </div>
                                            <p className="text-xs font-medium" style={{ color: strengthColor }}>{strengthLabel}</p>
                                        </div>
                                    )}
                                </div>

                                {/* Confirm password */}
                                <div>
                                    <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1A3A6B' }}>Confirm Password</label>
                                    <PassField
                                        placeholder="Confirm new password"
                                        value={confirmPass}
                                        onChange={setConfirmPass}
                                        show={showConfirm}
                                        onToggle={() => setShowConfirm(v => !v)}
                                        error={confirmPass.length > 0 && confirmPass !== newPass}
                                    />
                                    {confirmPass && confirmPass !== newPass && (
                                        <p className="mt-1 text-xs" style={{ color: '#EF4444' }}>Passwords do not match</p>
                                    )}
                                    {confirmPass && confirmPass === newPass && (
                                        <p className="mt-1 text-xs flex items-center gap-1" style={{ color: '#27AE60' }}>
                                            <Check size={12} /> Passwords match
                                        </p>
                                    )}
                                </div>

                                {/* Password rules */}
                                <div className="p-3 rounded-xl space-y-1.5" style={{ background: '#F8FAFC' }}>
                                    {[
                                        { label: 'At least 8 characters', ok: newPass.length >= 8 },
                                        { label: 'One uppercase letter', ok: /[A-Z]/.test(newPass) },
                                        { label: 'One number', ok: /[0-9]/.test(newPass) },
                                        { label: 'One special character', ok: /[^A-Za-z0-9]/.test(newPass) },
                                    ].map(r => (
                                        <div key={r.label} className="flex items-center gap-2">
                                            <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
                                                style={{ background: r.ok ? '#27AE60' : '#E2E8F0' }}>
                                                {r.ok && <Check size={10} color="white" strokeWidth={3} />}
                                            </div>
                                            <span className="text-xs transition-colors"
                                                style={{ color: r.ok ? '#27AE60' : '#64748B' }}>{r.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={handleReset}
                                disabled={!newPass || newPass !== confirmPass || loading}
                                className="w-full h-12 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.95] disabled:opacity-60 disabled:cursor-not-allowed"
                                style={{ background: '#27AE60', boxShadow: '0 4px 15px rgba(39,174,96,0.35)' }}>
                                {loading
                                    ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full spinner" />
                                    : <><span>Reset Password</span><ArrowRight size={18} /></>}
                            </button>
                        </div>
                    )}

                    {/* Step: Success */}
                    {step === 'success' && (
                        <div className="animate-fade-in text-center">
                            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                                style={{ background: '#F0FDF4' }}>
                                <div className="w-14 h-14 rounded-full flex items-center justify-center"
                                    style={{ background: '#27AE60' }}>
                                    <Check size={30} color="white" strokeWidth={3} />
                                </div>
                            </div>
                            <h2 className="text-2xl font-bold mb-3" style={{ color: '#1A3A6B' }}>Password reset!</h2>
                            <p className="text-sm mb-8 leading-relaxed" style={{ color: '#64748B' }}>
                                Your password has been successfully reset. You can now log in with your new password.
                            </p>
                            <button
                                onClick={() => router.push('/login')}
                                className="w-full h-12 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.95]"
                                style={{ background: '#27AE60', boxShadow: '0 4px 15px rgba(39,174,96,0.35)' }}>
                                Back to Login <ArrowRight size={18} />
                            </button>
                        </div>
                    )}

                    {/* Back link (not on success) */}
                    {step !== 'success' && (
                        <button
                            onClick={() => step === 'email' ? router.push('/login') : setStep(step === 'otp' ? 'email' : 'otp')}
                            className="flex items-center justify-center gap-2 w-full mt-6 text-sm font-medium transition-colors hover:opacity-70"
                            style={{ color: '#64748B' }}>
                            <ArrowLeft size={16} />
                            {step === 'email' ? 'Back to login' : 'Go back'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

function PassField({ placeholder, value, onChange, show, onToggle, error }: {
    placeholder: string
    value: string
    onChange: (v: string) => void
    show: boolean
    onToggle: () => void
    error?: boolean
}) {
    const [focused, setFocused] = useState(false)
    return (
        <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors"
                style={{ color: focused ? '#2B7AEC' : '#64748B' }}>
                <Lock size={18} />
            </div>
            <input
                type={show ? 'text' : 'password'}
                placeholder={placeholder}
                value={value}
                onChange={e => onChange(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                className="w-full h-12 pl-11 pr-11 rounded-xl text-sm outline-none transition-all duration-200"
                style={{
                    border: `2px solid ${error ? '#EF4444' : focused ? '#2B7AEC' : '#E2E8F0'}`,
                    boxShadow: focused ? `0 0 0 4px ${error ? 'rgba(239,68,68,0.1)' : 'rgba(43,122,236,0.1)'}` : 'none',
                    color: '#1A3A6B',
                }}
            />
            <button
                type="button"
                onClick={onToggle}
                className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors hover:text-gray-600"
                style={{ color: '#64748B' }}>
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
        </div>
    )
}
