'use client'
import { Calendar, Search } from 'lucide-react'
import { useState } from 'react'
import { GiConfirmed } from 'react-icons/gi'
import { useTranslations } from 'next-intl'
import { IconType } from 'react-icons'

export interface StepType {
    num: string | number
    emoji: IconType
    title: string
    sub: string
    desc: string
    color: string
    accent: string
    iconColor: string
}

export default function HowItWorks() {
    const t = useTranslations("HowItWorks");
    const steps = [
        {
            num: t("steps.search.number"),
            emoji: Search,
            title: t("steps.search.title"),
            sub: t("steps.search.subtitle"),
            desc: t("steps.search.description"),
            color: "#DBEAFE",
            accent: "#2B7AEC",
            iconColor: "#2882ff",
        },
        {
            num: t("steps.time.number"),
            emoji: Calendar,
            title: t("steps.time.title"),
            sub: t("steps.time.subtitle"),
            desc: t("steps.time.description"),
            color: "#D1FAE5",
            accent: "#27AE60",
            iconColor: "#F59E0B",
        },
        {
            num: t("steps.confirm.number"),
            emoji: GiConfirmed,
            title: t("steps.confirm.title"),
            sub: t("steps.confirm.subtitle"),
            desc: t("steps.confirm.description"),
            color: "#EDE9FE",
            accent: "#7C3AED",
            iconColor: "#00df13",
        },
    ];
    return (
        <section style={{ backgroundColor: '#F8FAFC', padding: '80px 0' }}>
            <div data-aos="fade-up" data-aos-delay="100" style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 40px' }}>
                {/* Header */}
                <div data-aos="fade-up" data-aos-delay="200" style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <div data-aos="fade-up" data-aos-delay="300" style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        backgroundColor: '#EEF2FF', borderRadius: '30px', padding: '6px 16px', marginBottom: '20px',
                    }}>
                        <span data-aos="fade-up" data-aos-delay="400" style={{ fontSize: '13px', fontWeight: 600, color: '#2B7AEC' }}>{t("badge")}</span>
                    </div>
                    <h2 data-aos="fade-up" data-aos-delay="500" className="text-[24px] md:text-[32px] font-semibold text-[#1A3A6B] m-0 tracking-[-0.8px]">
                        {t("title")}
                    </h2>
                    <p data-aos="fade-up" data-aos-delay="600" style={{ fontSize: '18px', color: '#64748B', margin: 0 }}>
                        {t("description")}
                    </p>
                </div>

                {/* Steps */}
                <div data-aos="fade-up" data-aos-delay="700" className="relative">
                    {/* Desktop connector */}
                    <div data-aos="fade-up" data-aos-delay="800" className="absolute left-[16.66%] right-[16.66%] top-[60px] z-0 hidden h-[2px] bg-gradient-to-r from-blue-500 via-green-500 to-violet-500 lg:block" />

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {steps.map((step, index) => (
                            <div key={step.num} className="relative">
                                <StepCard data-aos="zoom-in"
                                    data-aos-delay={index * 100}
                                    {...step} />

                                {/* Mobile connector */}
                                {index !== steps.length - 1 && (
                                    <div data-aos="fade-up" data-aos-delay={index * 100 + 100} className="absolute left-1/2 top-full z-0 h-8 w-[2px] -translate-x-1/2 bg-gradient-to-b from-blue-500 via-green-500 to-violet-500 lg:hidden" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

function StepCard({ num, emoji, title, sub, desc, color, accent, iconColor }: StepType) {
    const [hov, setHov] = useState(false)

    return (
        <div
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                padding: '40px 32px',
                border: hov ? `1px solid ${accent}30` : '1px solid #E2E8F0',
                boxShadow: hov
                    ? `0 16px 48px rgba(0,0,0,0.08), 0 0 0 3px ${accent}12`
                    : '0 4px 16px rgba(0,0,0,0.04)',
                transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                transform: hov ? 'translateY(-8px)' : 'translateY(0)',
                position: 'relative',
                zIndex: 1,
                cursor: 'default',
            }}
        >
            {/* Number badge */}
            <div style={{
                position: 'absolute', top: '-16px', left: '32px',
                backgroundColor: accent, color: '#FFFFFF',
                fontSize: '13px', fontWeight: 700, padding: '4px 14px',
                borderRadius: '20px', letterSpacing: '0.3px',
            }}>
                Step {num}
            </div>

            {/* Emoji container */}
            <div style={{
                width: '72px', height: '72px', borderRadius: '20px',
                backgroundColor: color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '32px', marginBottom: '24px',
                transition: 'transform 0.25s',
                transform: hov ? 'scale(1.08) rotate(-4deg)' : 'scale(1)',
            }}>
                {/* render the icon component as an element */}
                {(() => {
                    const Icon = emoji as any
                    return <Icon color={iconColor} size={28} />
                })()}
            </div>

            <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#0F172A', margin: '0 0 6px', letterSpacing: '-0.3px' }}>
                {title}
            </h3>
            <p style={{ fontSize: '14px', fontWeight: 600, color: accent, margin: '0 0 14px' }}>{sub}</p>
            <p style={{ fontSize: '15px', color: '#64748B', margin: 0, lineHeight: 1.65 }}>{desc}</p>
        </div>
    )
}
