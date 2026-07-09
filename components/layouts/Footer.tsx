'use client'

import { useState } from 'react'

const links = {
  Company: ['About Us', 'Careers', 'Blog', 'Press'],
  Services: ['Stadiums', 'Restaurants', 'Dentistry', 'Gym', 'Beauty', 'Spa'],
  Support: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service'],
}

export default function Footer() {
  return (
    <footer className="bg-[#1A3A6B] px-4 py-8 text-white md:px-6 md:py-10 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-[1440px] px-4 py-8 md:px-6 md:py-10 lg:px-10 lg:py-[60px]">
        
        {/* Grid - responsive */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12 xl:gap-[48px]">
          
          {/* Brand column */}
          <div className="text-center sm:text-left">
            <div className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
              Book.<span className="text-[#60A5FA]">io</span>
            </div>
            <p className="mx-auto max-w-[280px] text-sm leading-relaxed text-[#94A3B8] sm:mx-0 md:text-[15px]">
              The all-in-one booking platform for stadiums, restaurants, clinics, gyms, salons, and 100+ services across Central Asia.
            </p>
            {/* Social icons */}
            <div className="mt-6 flex justify-center gap-3 sm:justify-start">
              {[
                { label: '𝕗', name: 'Facebook', color: '#3B82F6' },
                { label: '📸', name: 'Instagram', color: '#EC4899' },
                { label: '✈', name: 'Telegram', color: '#38BDF8' },
                { label: '𝕏', name: 'Twitter', color: '#000000' },
              ].map((s) => (
                <SocialBtn key={s.name} {...s} />
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="text-center sm:text-left">
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#94A3B8] md:mb-5 md:text-sm">
                {title}
              </h4>
              <ul className="flex flex-col gap-2 md:gap-2.5">
                {items.map((item) => (
                  <FooterLink key={item} label={item} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom strip */}
        <div className="mt-8 flex flex-col items-center gap-4 border-t border-white/10 pt-6 md:mt-10 md:flex-row md:justify-between md:gap-3 md:pt-6 lg:mt-12 lg:pt-8">
          <span className="text-center text-xs text-[#64748B] md:text-left md:text-sm">
            © 2026 Omnibook. All rights reserved.
          </span>
          <div className="flex flex-col items-center gap-2 text-center text-xs text-[#64748B] sm:flex-row sm:gap-4 md:text-sm">
            <span className="flex items-center gap-1.5">
              📞 +998 90 123 45 67
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5">
              ✉ hello@omnibook.uz
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ===== FooterLink komponenti =====
function FooterLink({ label }: { label: string }) {
  const [hov, setHov] = useState(false)
  return (
    <li className="list-none">
      <a
        href="#"
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        className={`text-sm transition-colors duration-200 hover:text-white md:text-[15px] ${
          hov ? 'text-white' : 'text-[#94A3B8]'
        }`}
      >
        {label}
      </a>
    </li>
  )
}

// ===== SocialBtn komponenti =====
function SocialBtn({
  label,
  name,
  color,
}: {
  label: string
  name: string
  color: string
}) {
  const [hov, setHov] = useState(false)
  return (
    <button
      title={name}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className={`flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-base transition-all duration-200 ${
        hov ? 'translate-y-[-2px] text-white' : 'text-[#94A3B8]'
      }`}
      style={{
        backgroundColor: hov ? color : 'rgba(255,255,255,0.08)',
        transform: hov ? 'translateY(-2px)' : 'translateY(0)',
      }}
    >
      {label}
    </button>
  )
}