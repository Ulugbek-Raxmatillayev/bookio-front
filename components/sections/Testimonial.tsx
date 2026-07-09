'use client'
import { useState } from 'react'

// Testimonials section
const testimonials = [
  {
    name: 'Aziza Karimova',
    role: 'Fitness Coach, Tashkent',
    avatar: 'AK',
    avatarBg: '#DBEAFE',
    avatarColor: '#2B7AEC',
    rating: 5,
    quote: "Universal Booking transformed how I schedule client sessions. I went from spending 2 hours on calls daily to just 10 minutes managing everything online. Absolutely indispensable.",
  },
  {
    name: 'Jasur Toshmatov',
    role: 'Restaurant Owner, Samarkand',
    avatar: 'JT',
    avatarBg: '#D1FAE5',
    avatarColor: '#27AE60',
    rating: 5,
    quote: "Our reservation volume doubled within the first month. The platform is clean, fast, and our customers love being able to book a table at midnight without calling us.",
  },
  {
    name: 'Malika Yusupova',
    role: 'Beauty Salon Manager, Bukhara',
    avatar: 'MY',
    avatarBg: '#FCE7F3',
    avatarColor: '#DB2777',
    rating: 5,
    quote: "The instant confirmation feature is a game-changer. No more double bookings, no more missed appointments. Our salon runs like clockwork now.",
  },
]

export default function Testimonials() {
  return (
    <section data-aos="fade-up" className='px-4 pt-6 mb-[32px] md:px-8 md:pt-8' style={{ backgroundColor: '#F8FAFC', padding: '80px 0' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 40px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div data-aos="fade-up" data-aos-delay="100" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            backgroundColor: '#FEF3C7', borderRadius: '30px', padding: '6px 16px', marginBottom: '20px',
          }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#D97706' }}>⭐ Loved by thousands</span>
          </div>
          <h2 data-aos="fade-up" data-aos-delay="200" className="text-[24px] md:text-[32px] font-semibold text-[#1A3A6B] m-0 tracking-[-0.8px]">
            What our users say
          </h2>
          <p data-aos="fade-up" data-aos-delay="300" className="md:text-[17px] text-[15px] text-[#64748B] m-0 mt-2">
            Real reviews from venue owners and customers across Central Asia.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 xl:gap-7">
          {testimonials.map((t, index) => <div key={t.name} data-aos="fade-up" data-aos-delay={index * 150 + 400}><TestimonialCard {...t} /></div>)}
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ name, role, avatar, avatarBg, avatarColor, rating, quote }: typeof testimonials[0]) {
  const [hov, setHov] = useState(false)

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        padding: '32px 28px',
        border: hov ? '1px solid #E2E8F0' : '1px solid #F1F5F9',
        boxShadow: hov
          ? '0 16px 48px rgba(0,0,0,0.08)'
          : '0 4px 16px rgba(0,0,0,0.04)',
        transition: 'all 0.25s ease',
        transform: hov ? 'translateY(-4px)' : 'translateY(0)',
        cursor: 'default',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
      }}
    >
      {/* Stars */}
      <div style={{ color: '#F59E0B', fontSize: '16px', letterSpacing: '2px' }}>
        {'★'.repeat(rating)}
      </div>

      {/* Quote */}
      <p style={{
        fontSize: '15px', color: '#334155', lineHeight: 1.75, margin: 0,
        fontStyle: 'italic',
      }}>
        "{quote}"
      </p>

      {/* Author */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', borderTop: '1px solid #F1F5F9', paddingTop: '20px' }}>
        <div style={{
          width: '48px', height: '48px', borderRadius: '50%',
          backgroundColor: avatarBg, color: avatarColor,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '15px', fontWeight: 700, flexShrink: 0,
        }}>
          {avatar}
        </div>
        <div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#0F172A' }}>{name}</div>
          <div style={{ fontSize: '13px', color: '#64748B', marginTop: '2px' }}>{role}</div>
        </div>
      </div>
    </div>
  )
}
