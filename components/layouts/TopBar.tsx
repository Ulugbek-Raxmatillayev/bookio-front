'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Search, Bell, ChevronDown, Settings, LogOut, User, X } from 'lucide-react'
import LanguageSwitcher from '@/components/layouts/LanguageSwitcher'
import { useCurrentUser } from '@/components/providers/CurrentUserProvider'
import { CurrentUser, getCurrentUser } from '@/services/user.service'
interface Props {
  title: string
  subtitle?: string
  navigate?: (p: string) => void
  breadcrumbs?: string[]
}

export default function TopBar({ title, subtitle, navigate, breadcrumbs }: Props) {
  const t = useTranslations('Dashboard.topbar')
  const [showNotifs, setShowNotifs] = useState(false)
  const [showUser, setShowUser] = useState(false)
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    getCurrentUser()
      .then(({ data }) => {
        setCurrentUser(data);
      })
      .catch(console.error);
  }, []);
  const account = currentUser?.account;
  let displayName: string | null = "";
  let profileImage: string | null = null;
  let phoneNumber: string | null = "";

  if (currentUser) {
    phoneNumber = currentUser.account.phone_number!;

    switch (currentUser.role) {
      case "user":
        displayName = currentUser.account.name!;
        profileImage = currentUser.account.profile_image!;
        break;

      case "partner":
      case "staff":
        displayName = `${currentUser.account.first_name} ${currentUser.account.last_name}`.trim();
        break;
    }
  }

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .map((name: string) => name.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const notifications = [
    { id: 1, text: t('newBooking'), time: t('twoMinutesAgo'), unread: true },
    { id: 2, text: t('paymentReceived'), time: t('fifteenMinutesAgo'), unread: true },
    { id: 3, text: t('staffInviteAccepted'), time: t('oneHourAgo'), unread: false },
    { id: 4, text: t('bookingCancelled'), time: t('threeHoursAgo'), unread: false },
  ]
  const unreadCount = notifications.filter(n => n.unread).length

  const goTo = (path: string) => {
    if (navigate) {
      navigate(path)
      return
    }

    router.push(path)
  }

  return (
    <div className="sticky top-0 z-20 bg-white border-b px-6 py-4 flex items-center gap-4"
      style={{ borderColor: '#E2E8F0' }}>
      {/* Title section */}
      <div className="flex-1 min-w-0 pl-10 lg:pl-0">
        {breadcrumbs && (
          <div className="flex items-center gap-1 text-xs mb-0.5" style={{ color: '#64748B' }}>
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-1">
                {i > 0 && <span>/</span>}
                <span className={i === breadcrumbs.length - 1 ? 'font-medium' : ''}
                  style={{ color: i === breadcrumbs.length - 1 ? '#1A3A6B' : '#64748B' }}>{b}</span>
              </span>
            ))}
          </div>
        )}
        <h1 className="text-xl font-bold truncate" style={{ color: '#1A3A6B' }}>{title}</h1>
        {subtitle && <p className="text-sm" style={{ color: '#64748B' }}>{subtitle}</p>}
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 px-4 h-10 rounded-xl w-64"
        style={{ background: '#F8FAFC', border: '1.5px solid #E2E8F0' }}>
        <Search size={16} style={{ color: '#64748B' }} />
        <input placeholder={t('search')} className="flex-1 bg-transparent text-sm outline-none"
          style={{ color: '#1A3A6B' }} />
      </div>

      {/* Bell */}
      <div className="relative">
        <button onClick={() => { setShowNotifs(v => !v); setShowUser(false) }}
          className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:bg-gray-50">
          <Bell size={20} style={{ color: '#64748B' }} />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
              style={{ background: '#EF4444' }}>{unreadCount}</span>
          )}
        </button>

        {/* LanguageSwitcher */}
        {showNotifs && (
          <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-2xl border overflow-hidden animate-slide-up z-50"
            style={{ borderColor: '#E2E8F0' }}>
            <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: '#E2E8F0' }}>
              <span className="font-semibold text-sm" style={{ color: '#1A3A6B' }}>{t('notifications')}</span>
              <button onClick={() => setShowNotifs(false)}><X size={16} style={{ color: '#64748B' }} /></button>
            </div>
            {notifications.map(n => (
              <div key={n.id} className="px-4 py-3 border-b hover:bg-gray-50 transition-colors flex gap-3"
                style={{ borderColor: '#E2E8F0', background: n.unread ? '#F0F7FF' : '#FFFFFF' }}>
                <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                  style={{ background: n.unread ? '#2B7AEC' : '#E2E8F0' }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium" style={{ color: '#1A3A6B' }}>{n.text}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>{n.time}</p>
                </div>
              </div>
            ))}
            <button className="w-full py-3 text-sm font-medium text-center transition-colors hover:bg-gray-50"
              style={{ color: '#2B7AEC' }}>{t('viewAllNotifications')}</button>
          </div>
        )}
      </div>

      <LanguageSwitcher />


      {/* User avatar */}
      <div className="relative">
        <button onClick={() => { setShowUser(v => !v); setShowNotifs(false) }}
          className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all hover:bg-gray-50">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
            style={{ background: '#2B7AEC' }}>
            {profileImage ? <img src={profileImage} alt="" className="h-full w-full rounded-full object-cover" /> : initials || 'AU'}
          </div>
          <ChevronDown size={14} style={{ color: '#64748B' }} />
        </button>
        {showUser && (
          <div className="absolute right-0 top-12 w-52 bg-white rounded-2xl shadow-2xl border overflow-hidden animate-slide-up z-50"
            style={{ borderColor: '#E2E8F0' }}>
            <div className="px-4 py-3 border-b" style={{ borderColor: '#E2E8F0' }}>
              <p className="font-semibold text-sm" style={{ color: '#1A3A6B' }}>{displayName || '—'}</p>
              <p className="text-xs" style={{ color: '#64748B' }}>{account?.phone_number || '—'}</p>
            </div>
            {[
              { icon: User, label: t('profile') },
              { icon: Settings, label: t('settings') },
            ].map(({ icon: Icon, label }) => (
              <button key={label} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors"
                style={{ color: '#1A3A6B' }}>
                <Icon size={16} style={{ color: '#64748B' }} /> {label}
              </button>
            ))}
            <div className="border-t" style={{ borderColor: '#E2E8F0' }}>
              <button onClick={() => goTo('/login')}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-red-50 transition-colors"
                style={{ color: '#EF4444' }}>
                <LogOut size={16} /> {t('logout')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
