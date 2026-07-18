'use client'
export const dynamic = 'force-dynamic';

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import Sidebar from '@/components/layouts/Sidebar'
import TopBar from '@/components/layouts/TopBar'
import { CalendarCheck, TrendingUp, Clock, DollarSign, Plus, Eye, X, ArrowUpRight, ArrowDownRight } from 'lucide-react'

type Page = string

interface Props { navigate: (p: Page) => void }

const BOOKINGS = [
  { id: 1, service: 'Tennis Court A', org: 'Bunyodkor Stadium', date: 'Jul 12, 2026', time: '10:00 AM', status: 'upcoming', price: '150,000', color: '#2B7AEC' },
  { id: 2, service: 'Deep Tissue Massage', org: 'Zen Spa Center', date: 'Jul 8, 2026', time: '2:00 PM', status: 'completed', price: '280,000', color: '#27AE60' },
  { id: 3, service: 'Sushi Combo for 2', org: 'Sushi House', date: 'Jul 5, 2026', time: '7:30 PM', status: 'completed', price: '320,000', color: '#27AE60' },
  { id: 4, service: 'Dental Checkup', org: 'Dental Pro', date: 'Jun 28, 2026', time: '11:00 AM', status: 'cancelled', price: '95,000', color: '#EF4444' },
  { id: 5, service: 'Gym Daily Pass', org: 'FitZone Gym', date: 'Jul 15, 2026', time: '6:00 AM', status: 'upcoming', price: '50,000', color: '#2B7AEC' },
]

export default function UserDashboard({ navigate }: Props) {
  const t = useTranslations('Dashboard.user')
  const [activePage] = useState('dashboard')

  const statusConfig = {
    upcoming: { label: t('upcoming'), bg: '#EFF6FF', color: '#2B7AEC' },
    completed: { label: t('completed'), bg: '#F0FDF4', color: '#27AE60' },
    cancelled: { label: t('cancelled'), bg: '#FEF2F2', color: '#EF4444' },
  }

  const stats = [
    { label: t('totalBookings'), value: '24', change: '+12%', up: true, icon: CalendarCheck, color: '#2B7AEC' },
    { label: t('activeBookings'), value: '3', change: '+2', up: true, icon: TrendingUp, color: '#27AE60' },
    { label: t('upcoming'), value: 'Jul 12', change: '10:00 AM', up: true, icon: Clock, color: '#F59E0B' },
    { label: t('totalSpent'), value: '1.2M', change: '-3%', up: false, icon: DollarSign, color: '#8B5CF6' },
  ]

  return (
    <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
      <Sidebar navigate={navigate} activePage={activePage} type="user" />

      <div className="flex-1 lg:ml-72 min-w-0">
        <TopBar
          title={t('title')}
          subtitle={t('welcome')}
          navigate={navigate}
          breadcrumbs={[t('home'), t('title')]}
        />

        <div className="p-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map(s => {
              const Icon = s.icon
              return (
                <div key={s.label}
                  className="bg-white rounded-2xl p-5 border transition-all hover:shadow-md hover:-translate-y-0.5"
                  style={{ borderColor: '#E2E8F0' }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${s.color}15` }}>
                      <Icon size={20} style={{ color: s.color }} />
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full`}
                      style={{
                        background: s.up ? '#F0FDF4' : '#FEF2F2',
                        color: s.up ? '#27AE60' : '#EF4444',
                      }}>
                      {s.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                      {s.change}
                    </div>
                  </div>
                  <div className="text-2xl font-bold mb-1" style={{ color: '#1A3A6B' }}>{s.value}</div>
                  <div className="text-xs font-medium" style={{ color: '#64748B' }}>{s.label}</div>
                </div>
              )
            })}
          </div>

          {/* Quick actions */}
          <div className="flex gap-3 flex-wrap">
            <button className="flex items-center gap-2 px-5 h-11 rounded-xl font-semibold text-sm text-white transition-all hover:scale-[1.02] active:scale-[0.95]"
              style={{ background: '#27AE60', boxShadow: '0 4px 12px rgba(39,174,96,0.3)' }}>
              <Plus size={18} /> {t('bookNow')}
            </button>
            <button className="flex items-center gap-2 px-5 h-11 rounded-xl font-semibold text-sm border transition-all hover:bg-gray-50"
              style={{ borderColor: '#E2E8F0', color: '#1A3A6B' }}>
              <Eye size={18} /> {t('viewAllBookings')}
            </button>
          </div>

          {/* Recent Bookings */}
          <div className="bg-white rounded-2xl border overflow-hidden" style={{ borderColor: '#E2E8F0' }}>
            <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: '#E2E8F0' }}>
              <div>
                <h3 className="font-semibold text-base" style={{ color: '#1A3A6B' }}>{t('recentBookings')}</h3>
                <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>{t('recentBookingsDescription')}</p>
              </div>
              <button className="text-sm font-medium transition-colors hover:opacity-80" style={{ color: '#2B7AEC' }}>
                {t('viewAll')} →
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: '#F8FAFC' }}>
                    {[t('service'), t('date'), t('time'), t('status'), t('price'), t('action')].map(h => (
                      <th key={h} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide"
                        style={{ color: '#64748B' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {BOOKINGS.map((b) => {
                    const st = statusConfig[b.status as keyof typeof statusConfig]
                    return (
                      <tr key={b.id} className="border-t hover:bg-gray-50 transition-colors"
                        style={{ borderColor: '#E2E8F0' }}>
                        <td className="px-6 py-4">
                          <div className="font-medium text-sm" style={{ color: '#1A3A6B' }}>{b.service}</div>
                          <div className="text-xs" style={{ color: '#64748B' }}>{b.org}</div>
                        </td>
                        <td className="px-6 py-4 text-sm" style={{ color: '#64748B' }}>{b.date}</td>
                        <td className="px-6 py-4 text-sm" style={{ color: '#64748B' }}>{b.time}</td>
                        <td className="px-6 py-4">
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                            style={{ background: st.bg, color: st.color }}>
                            {st.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium" style={{ color: '#1A3A6B' }}>
                          {b.price} UZS
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                              style={{ color: '#2B7AEC' }}><Eye size={15} /></button>
                            {b.status === 'upcoming' && (
                              <button className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                                style={{ color: '#EF4444' }}><X size={15} /></button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t flex justify-center" style={{ borderColor: '#E2E8F0' }}>
              <button className="text-sm font-medium" style={{ color: '#2B7AEC' }}>
                {t('viewAllBookings')} →
              </button>
            </div>
          </div>

          {/* Upcoming + Recommendations */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border p-5 col-span-1" style={{ borderColor: '#E2E8F0' }}>
              <h3 className="font-semibold text-sm mb-4" style={{ color: '#1A3A6B' }}>{t('nextBooking')}</h3>
              <div className="p-4 rounded-xl" style={{ background: 'linear-gradient(135deg, #EFF6FF, #DBEAFE)' }}>
                <div className="text-xs font-medium mb-1" style={{ color: '#2B7AEC' }}>{t('upcoming').toUpperCase()}</div>
                <div className="font-bold text-base mb-1" style={{ color: '#1A3A6B' }}>Tennis Court A</div>
                <div className="text-sm mb-3" style={{ color: '#64748B' }}>Bunyodkor Stadium</div>
                <div className="flex items-center gap-2 text-sm" style={{ color: '#1A3A6B' }}>
                  <CalendarCheck size={14} />
                  <span className="font-medium">Jul 12 · 10:00 AM</span>
                </div>
                <div className="mt-3 pt-3 border-t flex items-center justify-between" style={{ borderColor: '#BFDBFE' }}>
                  <span className="text-sm font-semibold" style={{ color: '#1A3A6B' }}>150,000 UZS</span>
                  <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                    style={{ background: '#2B7AEC' }}>{t('viewDetails')}</button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border p-5 col-span-2" style={{ borderColor: '#E2E8F0' }}>
              <h3 className="font-semibold text-sm mb-4" style={{ color: '#1A3A6B' }}>{t('recommendedServices')}</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: t('recommendations.yoga'), org: 'FitZone Gym', price: '80,000', badge: '⭐ 4.9' },
                  { name: t('recommendations.hair'), org: 'Beauty Lounge', price: '120,000', badge: `🔥 ${t('hot')}` },
                  { name: t('recommendations.pool'), org: 'Aqua Club', price: '60,000', badge: `✨ ${t('new')}` },
                  { name: t('recommendations.dental'), org: 'Dental Pro', price: '95,000', badge: '⭐ 4.8' },
                ].map(r => (
                  <div key={r.name} className="p-3 rounded-xl border transition-all hover:border-blue-200 hover:shadow-sm cursor-pointer"
                    style={{ borderColor: '#E2E8F0' }}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="font-medium text-sm" style={{ color: '#1A3A6B' }}>{r.name}</div>
                      <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: '#F0F7FF', color: '#2B7AEC' }}>{r.badge}</span>
                    </div>
                    <div className="text-xs mb-2" style={{ color: '#64748B' }}>{r.org}</div>
                    <div className="text-sm font-semibold" style={{ color: '#27AE60' }}>{r.price} UZS</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
