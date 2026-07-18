'use client'
export const dynamic = 'force-dynamic';
import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import Sidebar from '@/components/layouts/Sidebar'
import TopBar from '@/components/layouts/TopBar'
import {
  Building2, TrendingUp, CalendarCheck, List,
  ArrowUpRight, ArrowDownRight, Download
} from 'lucide-react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'
import { getStoredAuthSession } from '@/libs/authRoutes'
import { useRouter } from 'next/navigation'

const REVENUE_DATA = [
  { name: 'Mon', revenue: 2400000, bookings: 14 },
  { name: 'Tue', revenue: 1800000, bookings: 10 },
  { name: 'Wed', revenue: 3200000, bookings: 18 },
  { name: 'Thu', revenue: 2900000, bookings: 16 },
  { name: 'Fri', revenue: 4100000, bookings: 24 },
  { name: 'Sat', revenue: 5600000, bookings: 32 },
  { name: 'Sun', revenue: 4800000, bookings: 28 },
]

const BOOKINGS_DATA = [
  { time: '6am', count: 8 },
  { time: '9am', count: 22 },
  { time: '12pm', count: 35 },
  { time: '3pm', count: 28 },
  { time: '6pm', count: 42 },
  { time: '9pm', count: 18 },
]

const RECENT_BOOKINGS = [
  { org: 'Bunyodkor Stadium', service: 'Tennis Court A', customer: 'Amir Karimov', date: 'Jul 8', time: '10:00', status: 'upcoming', revenue: '150,000' },
  { org: 'Sushi House', service: 'Sushi Set for 2', customer: 'Dilnoza Yusupova', date: 'Jul 8', time: '19:30', status: 'completed', revenue: '320,000' },
  { org: 'Dental Pro', service: 'Dental Whitening', customer: 'Bobur Rakhimov', date: 'Jul 7', time: '11:00', status: 'completed', revenue: '450,000' },
  { org: 'Bunyodkor Stadium', service: 'Football Field B', customer: 'Jasur Mirzaev', date: 'Jul 7', time: '16:00', status: 'cancelled', revenue: '200,000' },
  { org: 'Sushi House', service: 'Private Dining', customer: 'Malika Ergasheva', date: 'Jul 9', time: '20:00', status: 'upcoming', revenue: '600,000' },
]

export default function BusinessDashboard() {
  const t = useTranslations('Dashboard.business')
  const dateFilters = [t('today'), t('thisWeek'), t('thisMonth'), t('thisYear')]
  const chartFilters = [t('daily'), t('weekly'), t('monthly'), t('yearly')]
  const [dateFilter, setDateFilter] = useState(t('thisWeek'))
  const [partnerStatus, setPartnerStatus] = useState<string | null>(null);
  const [authSession, setAuthSession] = useState(() => getStoredAuthSession());
  const [chartFilter, setChartFilter] = useState(t('daily'))
  const router = useRouter()
  const statusConfig = {
    upcoming: { label: t('upcoming'), bg: '#EFF6FF', color: '#2B7AEC' },
    completed: { label: t('completed'), bg: '#F0FDF4', color: '#27AE60' },
    cancelled: { label: t('cancelled'), bg: '#FEF2F2', color: '#EF4444' },
  }

  const stats = [
    { label: t('totalOrganizations'), value: '3', change: '+1', up: true, icon: Building2, color: '#2B7AEC' },
    { label: t('totalRevenue'), value: '24.6M', change: '+18%', up: true, icon: TrendingUp, color: '#27AE60' },
    { label: t('totalBookings'), value: '142', change: '+12%', up: true, icon: CalendarCheck, color: '#8B5CF6' },
    { label: t('activeListings'), value: '18', change: '-2%', up: false, icon: List, color: '#F59E0B' },
  ]

useEffect(() => {
    const status = localStorage.getItem('partnerStatus');
    setPartnerStatus(status);
    if (status === 'pending') {
        router.push('/bussiness/proccess');
    } else if (status === 'rejected') {
        // show rejected UI
    } else if (!status || status === '') {
        // not registered as partner, maybe redirect to login or home
        router.push('/login');
    }
}, [authSession, partnerStatus, router]);
  return (
    <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
      <Sidebar activePage="dashboard" type="business" businessName="Omnibook Business" />

      <div className="flex-1 lg:ml-72 min-w-0">
        <TopBar
          title={t('title')}
          breadcrumbs={[t('home'), t('business'), t('dashboard')]}
        />

        <div className="p-6 space-y-6">
          {/* Date filter + download */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 p-1 rounded-xl" style={{ background: '#E2E8F0' }}>
              {dateFilters.map(f => (
                <button key={f} onClick={() => setDateFilter(f)}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                  style={{
                    background: dateFilter === f ? '#FFFFFF' : 'transparent',
                    color: dateFilter === f ? '#1A3A6B' : '#64748B',
                    boxShadow: dateFilter === f ? '0 1px 4px rgba(0,0,0,0.1)' : 'none',
                  }}>
                  {f}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 px-4 h-10 rounded-xl text-sm font-medium border transition-all hover:bg-gray-50"
              style={{ borderColor: '#E2E8F0', color: '#1A3A6B' }}>
              <Download size={16} /> {t('exportReport')}
            </button>
          </div>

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
                    <div className="flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full"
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

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Revenue chart */}
            <div className="bg-white rounded-2xl border p-5" style={{ borderColor: '#E2E8F0' }}>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-semibold text-base" style={{ color: '#1A3A6B' }}>{t('revenueTrend')}</h3>
                  <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>{t('dailyRevenue')}</p>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: '#F8FAFC' }}>
                  {chartFilters.map(f => (
                    <button key={f} onClick={() => setChartFilter(f)}
                      className="px-2 py-1 rounded-lg text-xs font-medium transition-all"
                      style={{
                        background: chartFilter === f ? '#2B7AEC' : 'transparent',
                        color: chartFilter === f ? '#FFFFFF' : '#64748B',
                      }}>{f}</button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={REVENUE_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false}
                    tickFormatter={v => `${(v / 1000000).toFixed(1)}M`} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    formatter={(v) => [`${(Number(v) / 1000).toLocaleString()}K UZS`, t('revenue')]} />
                  <Line type="monotone" dataKey="revenue" stroke="#2B7AEC" strokeWidth={2.5}
                    dot={{ fill: '#2B7AEC', r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Bookings chart */}
            <div className="bg-white rounded-2xl border p-5" style={{ borderColor: '#E2E8F0' }}>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-semibold text-base" style={{ color: '#1A3A6B' }}>{t('bookingsByTime')}</h3>
                  <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>{t('peakHours')}</p>
                </div>
                <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium"
                  style={{ background: '#F0FDF4', color: '#27AE60' }}>
                  <ArrowUpRight size={12} /> {t('versusYesterday')}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={BOOKINGS_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0' }} />
                  <Bar dataKey="count" fill="#27AE60" radius={[6, 6, 0, 0]} name={t('bookings')} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bookings Table */}
          <div className="bg-white rounded-2xl border overflow-hidden" style={{ borderColor: '#E2E8F0' }}>
            <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: '#E2E8F0' }}>
              <div>
                <h3 className="font-semibold text-base" style={{ color: '#1A3A6B' }}>{t('recentBookings')}</h3>
                <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>{t('allOrganizationsDescription')}</p>
              </div>
              <div className="flex gap-2">
                <select className="px-3 h-9 rounded-xl text-sm border outline-none"
                  style={{ borderColor: '#E2E8F0', color: '#64748B' }}>
                  <option>{t('allOrganizations')}</option>
                  <option>Bunyodkor Stadium</option>
                  <option>Sushi House</option>
                  <option>Dental Pro</option>
                </select>
                <select className="px-3 h-9 rounded-xl text-sm border outline-none"
                  style={{ borderColor: '#E2E8F0', color: '#64748B' }}>
                  <option>{t('allStatuses')}</option>
                  <option>{t('upcoming')}</option>
                  <option>{t('completed')}</option>
                  <option>{t('cancelled')}</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: '#F8FAFC' }}>
                    {[t('organization'), t('service'), t('customer'), t('date'), t('time'), t('status'), t('revenue'), t('action')].map(h => (
                      <th key={h} className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide"
                        style={{ color: '#64748B' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {RECENT_BOOKINGS.map((b, i) => {
                    const st = statusConfig[b.status as keyof typeof statusConfig]
                    return (
                      <tr key={i} className="border-t hover:bg-gray-50 transition-colors"
                        style={{ borderColor: '#E2E8F0' }}>
                        <td className="px-5 py-4 text-sm font-medium" style={{ color: '#1A3A6B' }}>{b.org}</td>
                        <td className="px-5 py-4 text-sm" style={{ color: '#64748B' }}>{b.service}</td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-semibold"
                              style={{ background: '#2B7AEC' }}>
                              {b.customer.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="text-sm" style={{ color: '#1A3A6B' }}>{b.customer}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm" style={{ color: '#64748B' }}>{b.date}</td>
                        <td className="px-5 py-4 text-sm" style={{ color: '#64748B' }}>{b.time}</td>
                        <td className="px-5 py-4">
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                            style={{ background: st.bg, color: st.color }}>{st.label}</span>
                        </td>
                        <td className="px-5 py-4 text-sm font-semibold" style={{ color: '#27AE60' }}>
                          {b.revenue} UZS
                        </td>
                        <td className="px-5 py-4">
                          <button className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all hover:bg-gray-50"
                            style={{ borderColor: '#E2E8F0', color: '#1A3A6B' }}>
                            {t('manage')}
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: t('topOrganization'), value: 'Bunyodkor Stadium', sub: t('revenueShare'), icon: '⚽' },
              { label: t('mostBooked'), value: 'Tennis Court A', sub: t('bookingsThisWeek'), icon: '🎾' },
              { label: t('busiestTime'), value: '6:00 PM – 8:00 PM', sub: t('averageBookings'), icon: '🕕' },
              { label: t('averageRating'), value: '4.8 / 5.0', sub: t('reviews'), icon: '⭐' },
            ].map(q => (
              <div key={q.label} className="bg-white rounded-2xl border p-5 transition-all hover:shadow-sm"
                style={{ borderColor: '#E2E8F0' }}>
                <div className="text-2xl mb-3">{q.icon}</div>
                <div className="text-xs font-medium mb-1" style={{ color: '#64748B' }}>{q.label}</div>
                <div className="font-bold text-sm" style={{ color: '#1A3A6B' }}>{q.value}</div>
                <div className="text-xs mt-1" style={{ color: '#27AE60' }}>{q.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
