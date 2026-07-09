'use client'
import { Phone, Timer } from 'lucide-react'
import { useState } from 'react'
import { GiPriceTag } from 'react-icons/gi'
import { RiSecurePaymentFill } from 'react-icons/ri'

// WhyChooseUs section
const features = [
  {
    icon: RiSecurePaymentFill,
    title: 'Secure Payments',
    desc: 'All transactions are encrypted with bank-grade SSL security. Pay with confidence using cards, wallets, or cash on arrival.',
    bg: '#EEF2FF',
    accent: '#2B7AEC',
  },
  {
    icon: Timer,
    title: 'Instant Confirmation',
    desc: 'No waiting around. Get an instant booking confirmation via SMS and email the moment your reservation is complete.',
    bg: '#ECFDF5',
    accent: '#27AE60',
  },
  {
    icon: Phone,
    title: '24/7 Support',
    desc: 'Our dedicated support team is available around the clock to help with any questions, changes, or cancellations.',
    bg: '#FEF3C7',
    accent: '#D97706',
  },
  {
    icon: GiPriceTag,
    title: 'Best Price Guarantee',
    desc: "Find a lower price elsewhere? We'll match it. Our platform ensures you always get the fairest deal available.",
    bg: '#FCE7F3',
    accent: '#DB2777',
  },
]

export default function WhyChooseUs() {
  return (
    <section data-aos="fade-up" style={{ backgroundColor: '#FFFFFF', padding: '80px 0' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 40px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <h2 data-aos="fade-up" data-aos-delay="100" className="text-[24px] md:text-[32px] font-semibold text-[#1A3A6B] m-0 tracking-[-0.8px]">
            Why choose Book.io?
          </h2>
          <p data-aos="fade-up" data-aos-delay="200" className="md:text-[17px] text-[15px   ] text-[#64748B] m-0 mt-2">
            We built the platform venue owners and customers actually love to use.
          </p>
        </div>

        {/* 2×2 grid */}
        <div data-aos="fade-up" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 xl:gap-7">
          {features.map(f => (
            <div data-aos="zoom-in" data-aos-delay={features.indexOf(f) * 100 + 300} key={f.title}>
              <FeatureCard {...f} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ icon, title, desc, bg, accent }: any) {
  const [hov, setHov] = useState(false)

  return (
    <div
  onMouseEnter={() => setHov(true)}
  onMouseLeave={() => setHov(false)}
  className={`
    flex flex-col items-start gap-6 rounded-[24px] border p-9 
    transition-all duration-300 ease-in-out
    md:flex-row md:flex-wrap md:items-center
    ${hov 
      ? 'border-[#2B7AEC]/25 bg-[#FAFBFF] shadow-[0_12px_40px_rgba(0,0,0,0.07),0_0_0_3px_rgba(43,122,236,0.1)] -translate-y-1' 
      : 'border-[#E2E8F0] bg-[#F8FAFC] shadow-[0_2px_8px_rgba(0,0,0,0.03)] translate-y-0'
    }
  `}
>
      {/* Icon */}
      <div style={{
        width: '64px', height: '64px', borderRadius: '18px',
        backgroundColor: bg, display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: '28px', flexShrink: 0,
        transition: 'transform 0.22s',
        transform: hov ? 'scale(1.08)' : 'scale(1)',
      }}>
        {(() => {
          const Icon = icon as any
          return <Icon size={28} color={accent} aria-hidden />
        })()}
      </div>

      <div>
        <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A', margin: '0 0 10px', letterSpacing: '-0.3px' }}>
          {title}
        </h3>
        <p style={{ fontSize: '15px', color: '#64748B', margin: 0, lineHeight: 1.7 }}>
          {desc}
        </p>
      </div>
    </div>
  )
}
