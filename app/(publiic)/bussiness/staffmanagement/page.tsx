'use client'
export const dynamic = 'force-dynamic';

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import Sidebar from '@/components/layouts/Sidebar'
import TopBar from '@/components/layouts/TopBar'
import {
  Plus, Search, Edit2, Trash2, Mail, X, ChevronDown,
  Users, UserCheck, Clock, Grid, List
} from 'lucide-react'

interface Props { navigate: (p: string) => void }

const STAFF = [
  { id: 1, name: 'Amir Karimov', email: 'amir@omnibook.uz', role: 'Admin', org: 'Bunyodkor Stadium', status: 'active', joined: 'Jan 15, 2026', initials: 'AK' },
  { id: 2, name: 'Dilnoza Yusupova', email: 'dilnoza@omnibook.uz', role: 'Manager', org: 'Sushi House', status: 'active', joined: 'Feb 3, 2026', initials: 'DY' },
  { id: 3, name: 'Bobur Rakhimov', email: 'bobur@omnibook.uz', role: 'Staff', org: 'Dental Pro', status: 'active', joined: 'Mar 12, 2026', initials: 'BR' },
  { id: 4, name: 'Jasur Mirzaev', email: 'jasur@omnibook.uz', role: 'Manager', org: 'Bunyodkor Stadium', status: 'pending', joined: 'Jun 20, 2026', initials: 'JM' },
  { id: 5, name: 'Malika Ergasheva', email: 'malika@omnibook.uz', role: 'Staff', org: 'Sushi House', status: 'inactive', joined: 'Apr 8, 2026', initials: 'ME' },
  { id: 6, name: 'Sherzod Nazarov', email: 'sherzod@omnibook.uz', role: 'Staff', org: 'Dental Pro', status: 'pending', joined: 'Jul 1, 2026', initials: 'SN' },
]

export default function StaffManagement({ navigate }: Props) {
  const t = useTranslations('Dashboard.staff')
  const [showModal, setShowModal] = useState(false)
  const [view, setView] = useState<'table' | 'grid'>('table')
  const [search, setSearch] = useState('')
  const statusConfig = {
    active: { label: t('active'), bg: '#F0FDF4', color: '#27AE60', dot: '#27AE60' },
    inactive: { label: t('inactive'), bg: '#FEF2F2', color: '#EF4444', dot: '#EF4444' },
    pending: { label: t('pending'), bg: '#FFFBEB', color: '#F59E0B', dot: '#F59E0B' },
  }
  const roleColors = {
    Admin: { label: t('admin'), bg: '#EEF2FF', color: '#4F46E5' },
    Manager: { label: t('manager'), bg: '#F0F7FF', color: '#2B7AEC' },
    Staff: { label: t('staff'), bg: '#F8FAFC', color: '#64748B' },
  }

  const filtered = STAFF.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    s.org.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex min-h-screen" style={{ background: '#F8FAFC' }}>
      <Sidebar navigate={navigate} activePage="staff" type="business" businessName="Omnibook Business" />

      <div className="flex-1 lg:ml-72 min-w-0">
        <TopBar
          title={t('title')}
          navigate={navigate}
          breadcrumbs={[t('home'), t('business'), t('title')]}
        />

        <div className="p-6 space-y-6">
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: t('totalStaff'), value: '6', icon: Users, color: '#2B7AEC' },
              { label: t('active'), value: '3', icon: UserCheck, color: '#27AE60' },
              { label: t('pendingInvites'), value: '2', icon: Clock, color: '#F59E0B' },
            ].map(s => {
              const Icon = s.icon
              return (
                <div key={s.label} className="bg-white rounded-2xl border p-5 flex items-center gap-4"
                  style={{ borderColor: '#E2E8F0' }}>
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${s.color}15` }}>
                    <Icon size={22} style={{ color: s.color }} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold" style={{ color: '#1A3A6B' }}>{s.value}</div>
                    <div className="text-xs font-medium" style={{ color: '#64748B' }}>{s.label}</div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Toolbar */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="flex items-center gap-2 px-4 h-10 rounded-xl border flex-1 max-w-xs"
                style={{ borderColor: '#E2E8F0', background: '#FFFFFF' }}>
                <Search size={16} style={{ color: '#64748B' }} />
                <input placeholder={t('searchStaff')} value={search} onChange={e => setSearch(e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none" style={{ color: '#1A3A6B' }} />
              </div>
              <select className="h-10 px-3 rounded-xl border text-sm outline-none"
                style={{ borderColor: '#E2E8F0', color: '#64748B' }}>
                <option>{t('allRoles')}</option>
                <option>{t('admin')}</option>
                <option>{t('manager')}</option>
                <option>{t('staff')}</option>
              </select>
              <select className="h-10 px-3 rounded-xl border text-sm outline-none hidden sm:block"
                style={{ borderColor: '#E2E8F0', color: '#64748B' }}>
                <option>{t('allOrganizations')}</option>
                <option>Bunyodkor Stadium</option>
                <option>Sushi House</option>
                <option>Dental Pro</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              {/* View toggle */}
              <div className="flex items-center p-1 rounded-xl" style={{ background: '#F1F5F9' }}>
                {[
                  { v: 'table' as const, Icon: List },
                  { v: 'grid' as const, Icon: Grid },
                ].map(({ v, Icon }) => (
                  <button key={v} onClick={() => setView(v)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                    style={{
                      background: view === v ? '#FFFFFF' : 'transparent',
                      color: view === v ? '#1A3A6B' : '#64748B',
                    }}>
                    <Icon size={15} />
                  </button>
                ))}
              </div>
              <button onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-4 h-10 rounded-xl text-sm font-semibold text-white transition-all hover:scale-[1.02]"
                style={{ background: '#27AE60', boxShadow: '0 4px 12px rgba(39,174,96,0.3)' }}>
                <Plus size={16} /> {t('addStaff')}
              </button>
            </div>
          </div>

          {/* Table view */}
          {view === 'table' && (
            <div className="bg-white rounded-2xl border overflow-hidden" style={{ borderColor: '#E2E8F0' }}>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ background: '#F8FAFC' }}>
                      {[t('name'), t('email'), t('role'), t('organization'), t('status'), t('joined'), t('actions')].map(h => (
                        <th key={h} className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide"
                          style={{ color: '#64748B' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(s => {
                      const st = statusConfig[s.status as keyof typeof statusConfig]
                      const rc = roleColors[s.role as keyof typeof roleColors]
                      return (
                        <tr key={s.id} className="border-t hover:bg-gray-50 transition-colors"
                          style={{ borderColor: '#E2E8F0' }}>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
                                style={{ background: '#2B7AEC' }}>{s.initials}</div>
                              <span className="font-medium text-sm" style={{ color: '#1A3A6B' }}>{s.name}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm" style={{ color: '#64748B' }}>{s.email}</td>
                          <td className="px-5 py-4">
                            <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                              style={{ background: rc.bg, color: rc.color }}>{rc.label}</span>
                          </td>
                          <td className="px-5 py-4 text-sm" style={{ color: '#64748B' }}>{s.org}</td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5">
                              <div className="w-1.5 h-1.5 rounded-full" style={{ background: st.dot }} />
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                                style={{ background: st.bg, color: st.color }}>{st.label}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm" style={{ color: '#64748B' }}>{s.joined}</td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1">
                              <button className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                                style={{ color: '#2B7AEC' }}><Edit2 size={14} /></button>
                              {s.status === 'pending' && (
                                <button className="p-1.5 rounded-lg hover:bg-yellow-50 transition-colors"
                                  style={{ color: '#F59E0B' }}><Mail size={14} /></button>
                              )}
                              <button className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                                style={{ color: '#EF4444' }}><Trash2 size={14} /></button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Grid view */}
          {view === 'grid' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(s => {
                const st = statusConfig[s.status as keyof typeof statusConfig]
                const rc = roleColors[s.role as keyof typeof roleColors]
                return (
                  <div key={s.id} className="bg-white rounded-2xl border p-5 transition-all hover:shadow-md hover:-translate-y-0.5"
                    style={{ borderColor: '#E2E8F0' }}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold"
                          style={{ background: '#2B7AEC' }}>{s.initials}</div>
                        <div>
                          <div className="font-semibold text-sm" style={{ color: '#1A3A6B' }}>{s.name}</div>
                          <div className="text-xs" style={{ color: '#64748B' }}>{s.email}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: st.dot }} />
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                          style={{ background: st.bg, color: st.color }}>{st.label}</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm" style={{ color: '#64748B' }}>
                      <div className="flex items-center justify-between">
                        <span>{t('role')}</span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold"
                          style={{ background: rc.bg, color: rc.color }}>{rc.label}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>{t('organization')}</span>
                        <span className="font-medium text-xs" style={{ color: '#1A3A6B' }}>{s.org}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>{t('joined')}</span>
                        <span className="text-xs">{s.joined}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4 pt-4 border-t" style={{ borderColor: '#E2E8F0' }}>
                      <button className="flex-1 h-8 rounded-lg text-xs font-medium border transition-all hover:bg-gray-50"
                        style={{ borderColor: '#E2E8F0', color: '#1A3A6B' }}>{t('edit')}</button>
                      {s.status === 'pending' && (
                        <button className="flex-1 h-8 rounded-lg text-xs font-medium transition-all hover:opacity-90"
                          style={{ background: '#FFFBEB', color: '#F59E0B' }}>{t('resend')}</button>
                      )}
                      <button className="h-8 w-8 rounded-lg flex items-center justify-center transition-all hover:bg-red-50"
                        style={{ color: '#EF4444' }}><Trash2 size={13} /></button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Add Staff Modal */}
      {showModal && <AddStaffModal onClose={() => setShowModal(false)} />}
    </div>
  )
}

function AddStaffModal({ onClose }: { onClose: () => void }) {
  const t = useTranslations('Dashboard.staff')
  const [focused, setFocused] = useState<string | null>(null)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="animate-slide-up bg-white rounded-3xl shadow-2xl w-full max-w-[500px] overflow-hidden">
        <div className="flex items-center justify-between px-8 pt-8 pb-5 border-b" style={{ borderColor: '#E2E8F0' }}>
          <div>
            <h2 className="text-xl font-bold" style={{ color: '#1A3A6B' }}>{t('addTeamMember')}</h2>
            <p className="text-sm mt-0.5" style={{ color: '#64748B' }}>{t('inviteDescription')}</p>
          </div>
          <button onClick={onClose}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-gray-100">
            <X size={18} style={{ color: '#64748B' }} />
          </button>
        </div>

        <div className="px-8 py-6 space-y-4">
          <StaffField label={t('fullName')} icon={<Users size={16} />} placeholder={t('nameExample')} focused={focused} setFocused={setFocused} />
          <StaffField label={t('email')} icon={<Mail size={16} />} type="email" placeholder={t('emailExample')} focused={focused} setFocused={setFocused} />

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1A3A6B' }}>{t('role')}</label>
            <div className="relative">
              <select className="w-full h-11 pl-4 pr-8 rounded-xl text-sm outline-none appearance-none"
                style={{ border: '2px solid #E2E8F0', color: '#1A3A6B' }}>
                <option>{t('admin')}</option>
                <option>{t('manager')}</option>
                <option>{t('staff')}</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: '#64748B' }} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1A3A6B' }}>{t('assignedOrganization')}</label>
            <div className="relative">
              <select className="w-full h-11 pl-4 pr-8 rounded-xl text-sm outline-none appearance-none"
                style={{ border: '2px solid #E2E8F0', color: '#1A3A6B' }}>
                <option>Bunyodkor Stadium</option>
                <option>Sushi House</option>
                <option>Dental Pro</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: '#64748B' }} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1A3A6B' }}>{t('password')}</label>
            <div className="flex gap-2">
              <input type="text" placeholder={t('passwordHint')}
                className="flex-1 h-11 px-4 rounded-xl text-sm outline-none"
                style={{ border: '2px solid #E2E8F0', color: '#1A3A6B' }} />
              <button className="h-11 px-4 rounded-xl text-sm font-medium border transition-all hover:bg-gray-50"
                style={{ borderColor: '#E2E8F0', color: '#64748B' }}>{t('generate')}</button>
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-8 pb-8">
          <button onClick={onClose}
            className="flex-1 h-12 rounded-xl font-semibold text-sm border transition-all hover:bg-gray-50"
            style={{ borderColor: '#E2E8F0', color: '#64748B' }}>
            {t('cancel')}
          </button>
          <button onClick={onClose}
            className="flex-1 h-12 rounded-xl font-semibold text-sm text-white transition-all hover:scale-[1.02]"
            style={{ background: '#27AE60', boxShadow: '0 4px 12px rgba(39,174,96,0.3)' }}>
            {t('sendInvite')}
          </button>
        </div>
      </div>
    </div>
  )
}

function StaffField({ label, icon, type = 'text', placeholder, focused, setFocused }: {
  label: string; icon: React.ReactNode; type?: string; placeholder: string; focused: string | null; setFocused: (value: string | null) => void
}) {
  return <div>
    <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1A3A6B' }}>{label}</label>
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: focused === label ? '#2B7AEC' : '#64748B' }}>{icon}</div>
      <input type={type} placeholder={placeholder} onFocus={() => setFocused(label)} onBlur={() => setFocused(null)} className="w-full h-11 pl-9 pr-3 rounded-xl text-sm outline-none transition-all" style={{ border: `2px solid ${focused === label ? '#2B7AEC' : '#E2E8F0'}`, boxShadow: focused === label ? '0 0 0 3px rgba(43,122,236,0.1)' : 'none', color: '#1A3A6B' }} />
    </div>
  </div>
}
