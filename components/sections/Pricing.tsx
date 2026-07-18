"use client"
import { Settings } from 'lucide-react'
import { useState } from 'react'
import { useTranslations } from "next-intl";
// type

type Plans = {
   name: string
      price: string
      sub: string
      features: [string]
      cta: string
      featured: boolean
      ctaBg: string
      ctaColor: string
      ctaHoverBg: string
      priceSub?: string
}
export default function Pricing() {
  const t = useTranslations("Pricing");
  const plans: Plans[] = [
    {
      name: t("plans.basic.name"),
      price: t("plans.basic.price"),
      sub: t("plans.basic.subtitle"),
      features: t.raw("plans.basic.features"),
      cta: t("plans.basic.cta"),
      featured: false,
      ctaBg: '#F1F5F9',
      ctaColor: '#334155',
      ctaHoverBg: '#E2E8F0',
    },
    {
      name: t("plans.pro.name"),
      price: t("plans.pro.price"),
      priceSub: t("plans.pro.priceSub"),
      sub: t("plans.pro.subtitle"),
      features: t.raw("plans.pro.features"),
      cta: t("plans.pro.cta"),
      featured: true,
      ctaBg: '#27AE60',
      ctaColor: '#FFFFFF',
      ctaHoverBg: '#1E9A52',
    },
    {
      name: t("plans.enterprise.name"),
      price: t("plans.enterprise.price"),
      sub: t("plans.enterprise.subtitle"),
      features: t.raw("plans.enterprise.features"),
      cta: t("plans.enterprise.cta"),
      featured: false,
      ctaBg: '#1A3A6B',
      ctaColor: '#FFFFFF',
      ctaHoverBg: '#14306A',
    },
  ]
  return (
    <section
      className="relative overflow-hidden bg-slate-50 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Header */}
        <div className="mb-14 text-center">
          <h2 data-aos="fade-up" data-aos-delay="100" className="mb-3 text-4xl font-bold tracking-tight text-[#1A3A6B]">
            {t("title")}
          </h2>

          <p data-aos="fade-up" data-aos-delay="200" className="text-[17px] text-slate-500">
            {t("description")}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((p, index) => (
            <div key={p.name} data-aos="zoom-in" data-aos-delay={index * 150 + 300}>
              <PricingCard {...p} />
            </div>
          ))}
        </div>
      </div>

      {/* ================= Overlay ================= */}
      <div className="absolute inset-0 z-50 flex items-center justify-center overflow-hidden bg-white/45 backdrop-blur-md">

        {/* Background Glow */}
        <div className="absolute h-[700px] w-[700px] rounded-full bg-gradient-to-r from-blue-500/30 via-cyan-400/30 to-green-400/30 blur-[160px] animate-pulse" />

        {/* Floating Blobs */}
        <div className="absolute left-[8%] top-[15%] h-8 w-8 animate-pulse rounded-full bg-blue-400/70 blur-sm" />

        <div className="absolute right-[12%] top-[22%] h-5 w-5 animate-ping rounded-full bg-cyan-400" />

        <div className="absolute left-[18%] bottom-[18%] h-7 w-7 animate-bounce rounded-full bg-green-400/70 blur-sm" />

        <div className="absolute right-[20%] bottom-[15%] h-10 w-10 animate-pulse rounded-full bg-purple-400/50 blur-md" />

        <div className="absolute left-1/2 top-[10%] h-4 w-4 animate-ping rounded-full bg-sky-400" />

        <div className="absolute bottom-[10%] left-1/2 h-6 w-6 animate-bounce rounded-full bg-blue-500/50 blur-sm" />

        {/* Main Card */}
        <div className="relative">

          {/* Glow behind card */}
          <div className="absolute -inset-10 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400 opacity-40 blur-[90px] animate-pulse" />

          <div className="relative rounded-[36px] border border-white/50 bg-white/80 px-14 py-10 shadow-[0_30px_80px_rgba(0,0,0,.15)] backdrop-blur-xl">

            {/* Animated Badge */}
            <div className="mb-5 flex justify-center">
              <span className="rounded-full flex justify-center items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-2 text-xs font-bold uppercase tracking-[3px] text-white shadow-lg">
                <Settings /> {t("comingSoon.badge")}
              </span>
            </div>

            <h1 className="bg-gradient-to-r from-blue-700 via-cyan-500 to-green-500 bg-clip-text text-center text-6xl font-black tracking-[10px] text-transparent">
              {t("comingSoon.title")}
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-8 text-slate-600">
              {t("comingSoon.description")}
            </p>

            <div className="mt-8 flex justify-center gap-3">
              <span className="h-3 w-3 animate-bounce rounded-full bg-blue-500"></span>
              <span className="h-3 w-3 animate-bounce rounded-full bg-cyan-500 [animation-delay:200ms]"></span>
              <span className="h-3 w-3 animate-bounce rounded-full bg-green-500 [animation-delay:400ms]"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function PricingCard({ name, price, priceSub, sub, features, cta, featured, ctaBg, ctaColor, ctaHoverBg }: Plans) {
  const [btnHov, setBtnHov] = useState(false)

  return (
    <div style={{
      backgroundColor: featured ? '#1A3A6B' : '#FFFFFF',
      borderRadius: '24px',
      padding: featured ? '40px 32px' : '36px 28px',
      border: featured ? 'none' : '1px solid #E2E8F0',
      boxShadow: featured
        ? '0 24px 60px rgba(26,58,107,0.28), 0 8px 24px rgba(26,58,107,0.15)'
        : '0 4px 16px rgba(0,0,0,0.04)',
      position: 'relative',
      transform: featured ? 'scale(1.04)' : 'scale(1)',
      zIndex: featured ? 2 : 1,
    }}>
      {/* Popular badge */}
      {featured && (
        <div style={{
          position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
          backgroundColor: '#27AE60', color: '#FFFFFF',
          fontSize: '12px', fontWeight: 700, padding: '4px 20px',
          borderRadius: '20px', letterSpacing: '0.5px', whiteSpace: 'nowrap',
        }}>
          ⭐ Most Popular
        </div>
      )}

      {/* Plan name */}
      <div style={{
        fontSize: '13px', fontWeight: 700, letterSpacing: '1.5px',
        textTransform: 'uppercase', color: featured ? '#94A3B8' : '#64748B',
        marginBottom: '12px',
      }}>
        {name}
      </div>

      {/* Price */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '6px' }}>
        <span style={{ fontSize: '44px', fontWeight: 800, color: featured ? '#FFFFFF' : '#0F172A', letterSpacing: '-2px' }}>
          {price}
        </span>
        {priceSub && (
          <span style={{ fontSize: '16px', color: featured ? '#94A3B8' : '#64748B', fontWeight: 400 }}>{priceSub}</span>
        )}
      </div>

      <p style={{ fontSize: '14px', color: featured ? '#94A3B8' : '#64748B', margin: '0 0 28px' }}>{sub}</p>

      {/* Divider */}
      <div style={{ height: '1px', backgroundColor: featured ? 'rgba(255,255,255,0.1)' : '#E2E8F0', marginBottom: '24px' }} />

      {/* Features */}
      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {features.map((f: any) => (
          <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px', color: featured ? '#E2E8F0' : '#334155' }}>
            <span style={{ color: featured ? '#27AE60' : '#27AE60', fontSize: '16px', flexShrink: 0 }}>✓</span>
            {f}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onMouseEnter={() => setBtnHov(true)}
        onMouseLeave={() => setBtnHov(false)}
        style={{
          width: '100%',
          backgroundColor: btnHov ? ctaHoverBg : ctaBg,
          color: ctaColor,
          fontSize: '16px', fontWeight: 700,
          padding: '14px', borderRadius: '40px', border: 'none',
          cursor: 'pointer', fontFamily: 'inherit',
          transition: 'all 0.2s',
          transform: btnHov ? 'scale(1.02)' : 'scale(1)',
        }}
      >
        {cta}
      </button>
    </div>
  )
}
