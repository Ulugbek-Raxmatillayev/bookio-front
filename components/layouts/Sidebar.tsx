'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import {
  BookOpen,
  LayoutDashboard,
  CalendarCheck,
  Heart,
  Settings,
  Bell,
  LogOut,
  Building2,
  Users,
  BarChart2,
  ChevronDown,
  ChevronRight,
  X,
  Menu,
  type LucideIcon,
} from 'lucide-react'
import { useCurrentUser } from '@/components/providers/CurrentUserProvider'
import { CurrentUser, getCurrentUser } from '@/services/user.service'

// type Page = 'user-dashboard' | 'business-dashboard' | 'staffmanagement' | 'login'

// type NavItem = {
//   id: string
//   icon: LucideIcon
//   labelKey: string
//   page: Page
//   accordion?: boolean
// }

interface Props {
  navigate?: (p: any) => void
  activePage: string
  type: 'user' | 'business'
  businessName?: string
  expanded?: boolean
  onExpandChange?: (v: boolean) => void
}

const USER_NAV: any[] = [
  { id: 'dashboard', icon: LayoutDashboard, labelKey: 'dashboard', page: 'user-dashboard' },
  { id: 'bookings', icon: CalendarCheck, labelKey: 'myBookings', page: 'user-dashboard' },
  { id: 'favorites', icon: Heart, labelKey: 'favorites', page: 'user-dashboard' },
  { id: 'profile', icon: Settings, labelKey: 'profileSettings', page: 'user-dashboard' },
  { id: 'notifications', icon: Bell, labelKey: 'notifications', page: 'user-dashboard' },
]

const BUSINESS_NAV: any = [
  { id: 'dashboard', icon: LayoutDashboard, labelKey: 'dashboard', page: 'business-dashboard' },
  { id: 'organizations', icon: Building2, labelKey: 'organizations', page: 'business-organizations', accordion: true },
  { id: 'bookings', icon: CalendarCheck, labelKey: 'bookings', page: 'business-bookings' },
  { id: 'staff', icon: Users, labelKey: 'staffManagement', page: 'staffmanagement' },
  { id: 'analytics', icon: BarChart2, labelKey: 'revenueAnalytics', page: 'business-analytics' },
  { id: 'settings', icon: Settings, labelKey: 'settings', page: 'business-settings' },
]

const ORGS = ['Bunyodkor Stadium', 'Sushi House', 'Dental Pro']

type SidebarContentProps = {
  activePage: string
  type: 'user' | 'business'
  businessName?: string
  navItems: any
  goTo: (page: any) => void
  orgOpen: boolean
  setOrgOpen: React.Dispatch<React.SetStateAction<boolean>>
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>
}

function SidebarContent({ activePage, type, businessName, navItems, goTo, orgOpen, setOrgOpen, setMobileOpen }: SidebarContentProps) {
  const t = useTranslations('Dashboard.sidebar')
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
 
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b px-5 pb-5 pt-6" style={{ borderColor: '#E2E8F0' }}>
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl" style={{ background: 'linear-gradient(135deg, #1A3A6B, #2B7AEC)' }}>
            <BookOpen size={18} color="white" />
          </div>
          <span className="text-xl font-bold" style={{ color: '#1A3A6B' }}>Omnibook</span>
        </div>
        <button className="lg:hidden" onClick={() => setMobileOpen(false)}>
          <X size={20} style={{ color: '#64748B' }} />
        </button>
      </div>

      <div className="border-b px-5 py-4" style={{ borderColor: '#E2E8F0' }}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white" style={{ background: type === 'business' ? '#1A3A6B' : '#2B7AEC' }}>
            {profileImage ? <img src={profileImage} alt="" className="h-full w-full rounded-full object-cover" /> : initials || (type === 'business' ? 'BZ' : 'AU')}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold" style={{ color: '#1A3A6B' }}>
              {displayName || (type === 'business' ? (businessName || t('businessOwner')) : '—')}
            </div>
            <div className="truncate text-xs" style={{ color: '#64748B' }}>
              {account?.phone_number || '—'}
            </div>
            {type === 'business' && (
              <span className="mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium text-white" style={{ background: '#2B7AEC' }}>
                {t('business')}
              </span>
            )}
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item: any) => {
          const Icon = item.icon
          const isActive = activePage === item.id
          const hasAccordion = Boolean(item.accordion)

          return (
            <div key={item.id}>
              <button
                onClick={() => {
                  if (hasAccordion) {
                    setOrgOpen((v) => !v)
                    return
                  }
                  goTo(item.page)
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all hover:scale-[1.01]"
                style={{
                  background: isActive ? '#EEF2FF' : 'transparent',
                  color: isActive ? '#2B7AEC' : '#64748B',
                  borderLeft: isActive ? '3px solid #2B7AEC' : '3px solid transparent',
                }}
              >
                <Icon size={18} />
                <span className="flex-1 text-left">{t(item.labelKey)}</span>
                {hasAccordion ? (orgOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />) : null}
              </button>

              {hasAccordion && orgOpen ? (
                <div className="ml-8 mt-1 space-y-1 animate-fade-in">
                  {ORGS.map((org) => (
                    <button key={org} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-gray-50" style={{ color: '#64748B' }}>
                      <span className="truncate">{org}</span>
                      <span className="ml-2 rounded-full px-1.5 py-0.5 text-xs font-medium" style={{ background: '#F0FDF4', color: '#27AE60' }}>
                        {t('active')}
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          )
        })}
      </nav>

      <div className="px-3 pb-6">
        <button onClick={() => goTo('login')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all hover:bg-red-50" style={{ color: '#EF4444' }}>
          <LogOut size={18} />
          {t('logout')}
        </button>
      </div>
    </div>
  )
}

export default function Sidebar({ navigate, activePage, type, businessName }: Props) {
  const [orgOpen, setOrgOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navItems = type === 'user' ? USER_NAV : BUSINESS_NAV
  const router = useRouter()

  const goTo = (page: any) => {
    if (navigate) {
      navigate(page)
      return
    }

    if (page === 'login') {
      router.push('/login')
    } else if (page === 'business-dashboard') {
      router.push('/bussiness/dashboard')
    } else if (page === 'user-dashboard') {
      router.push('/dashboard')
    } else if (page === 'staffmanagement') {
      router.push('/bussiness/staffmanagement')
    } else if (page === 'bussiness-bookings') {
      router.push('/bussiness/bookings')
    } else if (page === 'bussiness-organizations') {
      const id = page.split('/')[2]
      router.push(`/bussiness/organizations/${id}`)
    } else if (page === 'bussiness-analytics') {
      router.push('/bussiness/analytics')
    } else if (page === 'bussiness-settings') {
      router.push('/bussiness/settings')
    }  else {
      router.push('/')
    }
  }

  return (
    <>
      <button className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-md lg:hidden" onClick={() => setMobileOpen(true)}>
        <Menu size={20} style={{ color: '#1A3A6B' }} />
      </button>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-2xl animate-slide-up">
            <SidebarContent activePage={activePage} type={type} businessName={businessName} navItems={navItems} goTo={goTo} orgOpen={orgOpen} setOrgOpen={setOrgOpen} setMobileOpen={setMobileOpen} />
          </div>
        </div>
      )}

      <div className="fixed left-0 top-0 z-30 hidden h-screen w-72 flex-col overflow-hidden border-r bg-white lg:flex" style={{ borderColor: '#E2E8F0' }}>
        <SidebarContent activePage={activePage} type={type} businessName={businessName} navItems={navItems} goTo={goTo} orgOpen={orgOpen} setOrgOpen={setOrgOpen} setMobileOpen={setMobileOpen} />
      </div>
    </>
  )
}
