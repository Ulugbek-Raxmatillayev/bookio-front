'use client';

import { useState } from 'react'
import {
    BookOpen, User, Building2, Check, ArrowRight, ArrowLeft,
    Mail, Lock, Eye, EyeOff, Phone, UserCircle, ChevronRight
} from 'lucide-react'
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getDashboardPath, saveAuthSession } from '@/libs/authRoutes';

type Page = 'login' | 'register' | 'user-dashboard'


type Role = 'user' | 'organization' | null
type OrgType = string

const ORG_TYPES = [
    { id: 'stadium', icon: '⚽', label: 'Stadium' },
    { id: 'restaurant', icon: '🍽️', label: 'Restaurant' },
    { id: 'hotel', icon: '🏨', label: 'Hotel' },
    { id: 'dental', icon: '🦷', label: 'Dental' },
    { id: 'beauty', icon: '💄', label: 'Beauty' },
    { id: 'entertainment', icon: '🎤', label: 'Entertainment' },
]

const STEPS_USER = ['Role', 'Details', 'Verify']
const STEPS_ORG = ['Role', 'Type', 'Details', 'Verify']

export default function RegisterPage() {
    const [step, setStep] = useState(1)
    const [role, setRole] = useState<Role>(null)
    const [selectedOrgTypes, setSelectedOrgTypes] = useState<OrgType[]>([])
    const [showPass, setShowPass] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [success, setSuccess] = useState(false)
    const steps = role === 'organization' ? STEPS_ORG : STEPS_USER
    const totalSteps = steps.length
    const router = useRouter()

    const handleNext = () => {
        if (step < totalSteps) setStep(s => s + 1)
        else {
            setSuccess(true)
        }
    }

    const handleBack = () => {
        if (step > 1) setStep(s => s - 1)
        else router.push('login')
    }

    const toggleOrgType = (id: string) => {
        setSelectedOrgTypes(prev =>
            prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
        )
    }

    if (success) {
  return <SuccessScreen role={role} />

    }

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-10"
            style={{ background: 'linear-gradient(135deg, #1A3A6B 0%, #2B7AEC 50%, #1A3A6B 100%)' }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-10" style={{ background: '#27AE60' }} />
                <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-10" style={{ background: '#2B7AEC' }} />
            </div>

            <div className="animate-fade-in relative z-10 w-full max-w-[520px] mx-4">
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

                    {/* Progress */}
                    <ProgressBar current={step} total={totalSteps} steps={steps} />

                    {/* Step content */}
                    <div className="animate-fade-in">
                        {step === 1 && <StepRole role={role} setRole={setRole} />}
                        {step === 2 && role === 'user' && (
                            <StepUserDetails showPass={showPass} setShowPass={setShowPass}
                                showConfirm={showConfirm} setShowConfirm={setShowConfirm} />
                        )}
                        {step === 2 && role === 'organization' && (
                            <StepOrgType selected={selectedOrgTypes} toggle={toggleOrgType} />
                        )}
                        {step === 3 && role === 'organization' && (
                            <StepOrgDetails showPass={showPass} setShowPass={setShowPass}
                                showConfirm={showConfirm} setShowConfirm={setShowConfirm} />
                        )}
                    </div>

                    {/* Navigation */}
                    <div className="flex gap-3 mt-8">
                        <button onClick={handleBack}
                            className="flex-none h-12 px-6 rounded-xl font-semibold text-sm border transition-all hover:bg-gray-50"
                            style={{ borderColor: '#E2E8F0', color: '#64748B' }}>
                            <ArrowLeft size={16} className="inline mr-1" /> Back
                        </button>
                        <button
                            onClick={handleNext}
                            disabled={step === 1 && !role || (step === 2 && role === 'organization' && selectedOrgTypes.length === 0)}
                            className="flex-1 h-12 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.95] disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{ background: '#27AE60', boxShadow: '0 4px 15px rgba(39,174,96,0.3)' }}>
                            {step === totalSteps - 1 ? 'Register' : 'Continue'} <ArrowRight size={16} />
                        </button>
                    </div>

                    <p className="text-center text-sm mt-4" style={{ color: '#64748B' }}>
                        Already have an account?{' '}
                        <button onClick={() => router.push('login')}
                            className="font-semibold" style={{ color: '#2B7AEC' }}>
                            Log in
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}

function ProgressBar({ current, total, steps }: { current: number; total: number; steps: string[] }) {
    return (
        <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
                {steps.map((s, i) => (
                    <div key={s} className="flex items-center">
                        <div className="flex flex-col items-center gap-1">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all"
                                style={{
                                    background: i + 1 < current ? '#27AE60' : i + 1 === current ? '#2B7AEC' : '#E2E8F0',
                                    color: i + 1 <= current ? '#fff' : '#64748B',
                                }}>
                                {i + 1 < current ? <Check size={14} /> : i + 1}
                            </div>
                            <span className="text-xs font-medium hidden sm:block"
                                style={{ color: i + 1 === current ? '#1A3A6B' : '#64748B' }}>
                                {s}
                            </span>
                        </div>
                        {i < steps.length - 1 && (
                            <div className="flex-1 h-0.5 mx-2 mt-[-12px]"
                                style={{ background: i + 1 < current ? '#27AE60' : '#E2E8F0', width: '40px' }} />
                        )}
                    </div>
                ))}
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: '#E2E8F0' }}>
                <div className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${((current - 1) / (total - 1)) * 100}%`, background: '#27AE60' }} />
            </div>
        </div>
    )
}

function StepRole({ role, setRole }: { role: Role; setRole: (r: Role) => void }) {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-1" style={{ color: '#1A3A6B' }}>Choose your account type</h2>
            <p className="text-sm mb-6" style={{ color: '#64748B' }}>Are you a customer or a business?</p>
            <div className="grid grid-cols-2 gap-4">
                {[
                    { value: 'user' as Role, icon: <User size={32} />, title: 'User', desc: 'Book services as a customer' },
                    { value: 'organization' as Role, icon: <Building2 size={32} />, title: 'Organization', desc: 'List and manage your services' },
                ].map(({ value, icon, title, desc }) => {
                    const selected = role === value
                    return (
                        <button key={value} onClick={() => setRole(value)}
                            className="p-6 rounded-2xl border-2 text-left transition-all duration-200 hover:scale-[1.02]"
                            style={{
                                borderColor: selected ? '#27AE60' : '#E2E8F0',
                                boxShadow: selected ? '0 4px 20px rgba(39,174,96,0.2)' : '0 2px 8px rgba(0,0,0,0.04)',
                                background: selected ? '#F0FDF4' : '#FFFFFF',
                            }}>
                            <div className="mb-3 transition-colors" style={{ color: selected ? '#27AE60' : '#2B7AEC' }}>{icon}</div>
                            <div className="font-bold text-base mb-1" style={{ color: '#1A3A6B' }}>{title}</div>
                            <div className="text-sm" style={{ color: '#64748B' }}>{desc}</div>
                            {selected && (
                                <div className="mt-3 w-6 h-6 rounded-full flex items-center justify-center"
                                    style={{ background: '#27AE60' }}>
                                    <Check size={14} color="white" />
                                </div>
                            )}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

function StepUserDetails({ showPass, setShowPass, showConfirm, setShowConfirm }: {
    showPass: boolean; setShowPass: (v: boolean) => void
    showConfirm: boolean; setShowConfirm: (v: boolean) => void
}) {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-1" style={{ color: '#1A3A6B' }}>Create your account</h2>
            <p className="text-sm mb-6" style={{ color: '#64748B' }}>Fill in your personal details</p>
            <div className="grid grid-cols-2 gap-4">
                <SField icon={<UserCircle size={16} />} placeholder="First Name" />
                <SField icon={<UserCircle size={16} />} placeholder="Last Name" />
            </div>
            <div className="mt-4 space-y-4">
                <SField icon={<Phone size={16} />} placeholder="Phone Number" type="tel" />
                <SField icon={<Mail size={16} />} placeholder="Email address" type="email" />
                <SField icon={<Lock size={16} />} placeholder="Password" type={showPass ? 'text' : 'password'}
                    right={<button onClick={() => setShowPass(!showPass)} className="text-gray-400 hover:text-gray-600">
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>} />
                <SField icon={<Lock size={16} />} placeholder="Confirm Password" type={showConfirm ? 'text' : 'password'}
                    right={<button onClick={() => setShowConfirm(!showConfirm)} className="text-gray-400 hover:text-gray-600">
                        {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>} />
            </div>
        </div>
    )
}

function StepOrgType({ selected, toggle }: { selected: OrgType[]; toggle: (id: string) => void }) {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-1" style={{ color: '#1A3A6B' }}>What type of organization?</h2>
            <p className="text-sm mb-6" style={{ color: '#64748B' }}>Select all that apply</p>
            <div className="grid grid-cols-4 gap-3">
                {ORG_TYPES.map(({ id, icon, label }) => {
                    const active = selected.includes(id)
                    return (
                        <button key={id} onClick={() => toggle(id)}
                            className="p-3 rounded-xl border-2 flex flex-col items-center gap-1 transition-all hover:scale-[1.03]"
                            style={{
                                borderColor: active ? '#27AE60' : '#E2E8F0',
                                background: active ? '#F0FDF4' : '#FFFFFF',
                            }}>
                            <span className="text-2xl">{icon}</span>
                            <span className="text-xs font-medium" style={{ color: active ? '#27AE60' : '#1A3A6B' }}>{label}</span>
                            {active && <Check size={10} color="#27AE60" />}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

function StepOrgDetails({ showPass, setShowPass, showConfirm, setShowConfirm }: {
    showPass: boolean; setShowPass: (v: boolean) => void
    showConfirm: boolean; setShowConfirm: (v: boolean) => void
}) {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-1" style={{ color: '#1A3A6B' }}>Business details</h2>
            <p className="text-sm mb-6" style={{ color: '#64748B' }}>Tell us about your organization</p>
            <div className="space-y-4">
                <SField icon={<Building2 size={16} />} placeholder="Organization Name" />
                <SField icon={<Phone size={16} />} placeholder="Organization Phone" type="tel" />
                <SField icon={<Mail size={16} />} placeholder="Organization Email" type="email" />
                <SField icon={<Lock size={16} />} placeholder="Password" type={showPass ? 'text' : 'password'}
                    right={<button onClick={() => setShowPass(!showPass)} className="text-gray-400 hover:text-gray-600">
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>} />
                <SField icon={<Lock size={16} />} placeholder="Confirm Password" type={showConfirm ? 'text' : 'password'}
                    right={<button onClick={() => setShowConfirm(!showConfirm)} className="text-gray-400 hover:text-gray-600">
                        {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>} />
                <textarea placeholder="Organization description (optional)"
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                    style={{ border: '2px solid #E2E8F0', color: '#1A3A6B', background: '#FFFFFF' }} />
            </div>
        </div>
    )
}

function SField({ icon, placeholder, type = 'text', right }: {
    icon: React.ReactNode; placeholder: string; type?: string; right?: React.ReactNode
}) {
    const [focused, setFocused] = useState(false)
    return (
        <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: focused ? '#2B7AEC' : '#64748B' }}>
                {icon}
            </div>
            <input type={type} placeholder={placeholder}
                onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
                className="w-full h-11 pl-9 pr-9 rounded-xl text-sm outline-none transition-all"
                style={{
                    border: `2px solid ${focused ? '#2B7AEC' : '#E2E8F0'}`,
                    boxShadow: focused ? '0 0 0 3px rgba(43,122,236,0.1)' : 'none',
                    color: '#1A3A6B',
                    background: '#FFFFFF',
                }} />
            {right && <div className="absolute right-3 top-1/2 -translate-y-1/2">{right}</div>}
        </div>
    )
}

function SuccessScreen({ role }: { role: Role }) {
    const router = useRouter()

    const handleContinue = () => {
        saveAuthSession(role)
        router.push(getDashboardPath(role))
    }

    return (
        <div className="min-h-screen flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #1A3A6B 0%, #2B7AEC 100%)' }}>
            <div className="animate-slide-up bg-white rounded-3xl shadow-2xl p-12 max-w-md mx-4 text-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ background: '#F0FDF4' }}>
                    <div className="w-14 h-14 rounded-full flex items-center justify-center"
                        style={{ background: '#27AE60' }}>
                        <Check size={32} color="white" strokeWidth={3} />
                    </div>
                </div>
                <h2 className="text-2xl font-bold mb-3" style={{ color: '#1A3A6B' }}>Account created successfully!</h2>
                <p className="mb-8 text-sm" style={{ color: '#64748B' }}>
                    Please check your email to verify your account. We&apos;ve sent you a confirmation link.
                </p>
                <button onClick={handleContinue}
                    className="w-full h-12 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                    style={{ background: '#27AE60', boxShadow: '0 4px 15px rgba(39,174,96,0.35)' }}>
                    Go to Dashboard <ChevronRight size={18} />
                </button>
            </div>
        </div>
    )
}
