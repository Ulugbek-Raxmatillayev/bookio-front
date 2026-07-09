"use client"

import { AppleIcon, PhoneIcon } from 'lucide-react';
import { useState } from 'react'
import { BsApple, BsGooglePlay } from 'react-icons/bs';
import { IoIosPhonePortrait } from 'react-icons/io';
import { IoPhonePortrait } from 'react-icons/io5';

export default function AppCTA() {
  return (
    <section className={'px-4 pt-6 mb-[32px] md:px-8 md:pt-8'}>
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#1A3A6B] to-[#2B7AEC] p-8 flex flex-col items-center justify-between gap-6 md:flex-row md:p-16 lg:p-[60px_64px] lg:gap-12">
        <div style={{ position: 'absolute', top: '-60px', right: '20%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-80px', left: '30%', width: '240px', height: '240px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(39,174,96,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 1, flex: 1 }}>
          <div data-aos="fade-right" data-aos-delay="100" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '30px', padding: '6px 16px', marginBottom: '24px',
          }}>
            <span className='flex justify-center items-center gap-2' style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}><IoIosPhonePortrait/> Mobile app available</span>
          </div>
          <h2 data-aos="fade-right" data-aos-delay="200" className="text-[28px] md:text-[36px] font-semibold text-white m-0 tracking-[-0.6px]">
            Ready to book?<br />Download our mobile app
          </h2>
          <p data-aos="fade-right" data-aos-delay="300" className="text-[17px] text-[rgba(255,255,255,0.72)] margin-[0_0_36px] max-w-[460px] leading-[1.6]">
            Book any service, any time — directly from your phone. Available on iOS and Android with offline support.
          </p>
          <div data-aos="fade-right" data-aos-delay="400" className="flex gap-4 flex-col md:flex-wrap">
            <StoreBtn icon={<BsApple color='white' />} line1="Download on the" line2="App Store" />
            <StoreBtn icon={<BsGooglePlay color='white' />} line1="Get it on" line2="Google Play" />
          </div>
        </div>

        <div data-aos="fade-left" data-aos-delay="500" style={{ position: 'relative', zIndex: 1, flexShrink: 0 }}>
          <PhoneMockup />
        </div>
      </div>
    </section>
  )
}

function StoreBtn({ icon, line1, line2 }: { icon: React.ReactNode; line1: string; line2: string }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        backgroundColor: hov ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.12)',
        border: '1.5px solid rgba(255,255,255,0.3)',
        borderRadius: '14px', padding: '14px 24px',
        cursor: 'pointer', fontFamily: 'inherit',
        transition: 'all 0.2s',
        transform: hov ? 'scale(1.03)' : 'scale(1)',
      }}
    >
      <span style={{ fontSize: '28px' }}>{icon}</span>
      <div style={{ textAlign: 'left' }}>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', fontWeight: 400 }}>{line1}</div>
        <div style={{ fontSize: '18px', color: '#FFFFFF', fontWeight: 700, letterSpacing: '-0.3px' }}>{line2}</div>
      </div>
    </button>
  )
}

function PhoneMockup() {
  return (
    <div style={{
      width: '240px',
      backgroundColor: 'rgba(255,255,255,0.08)',
      borderRadius: '36px',
      border: '2px solid rgba(255,255,255,0.2)',
      backdropFilter: 'blur(10px)',
      padding: '20px 16px',
      display: 'flex', flexDirection: 'column', gap: '10px',
      boxShadow: '0 40px 80px rgba(0,0,0,0.3)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px' }}>
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>9:41</span>
        <div style={{ width: '60px', height: '10px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '5px' }} />
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)' }}>●●●</span>
      </div>
      <div style={{
        backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: '10px',
        padding: '10px 12px', fontSize: '12px', color: 'rgba(255,255,255,0.5)',
      }}>
        🔍  Search venues...
      </div>
      {[
        { g: 'linear-gradient(135deg,#DBEAFE,#BFDBFE)', emoji: '🏟️', name: 'Milliy Stadium' },
        { g: 'linear-gradient(135deg,#D1FAE5,#A7F3D0)', emoji: '🦷', name: 'SmilePro Dental' },
        { g: 'linear-gradient(135deg,#FEF3C7,#FDE68A)', emoji: '🍣', name: 'Sakura Garden' },
      ].map(c => (
        <div key={c.name} style={{
          background: 'rgba(255,255,255,0.1)', borderRadius: '10px', padding: '10px',
          display: 'flex', alignItems: 'center', gap: '10px',
        }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: c.g, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>{c.emoji}</div>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>{c.name}</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.45)', marginTop: '2px' }}>⭐ 4.8 · Tashkent</div>
          </div>
        </div>
      ))}
      <div style={{
        backgroundColor: '#27AE60', borderRadius: '24px',
        padding: '10px', textAlign: 'center',
        fontSize: '13px', fontWeight: 700, color: '#FFFFFF', marginTop: '4px',
      }}>
        Book Now
      </div>
    </div>
  )
}
