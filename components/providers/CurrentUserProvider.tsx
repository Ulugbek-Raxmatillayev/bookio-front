'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { getCurrentUser, type CurrentUser } from '@/services/user.service'

type CurrentUserContextValue = {
  currentUser: CurrentUser | null
  isLoading: boolean
}

const CurrentUserContext = createContext<CurrentUserContextValue>({
  currentUser: null,
  isLoading: false,
})

export function CurrentUserProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null)
  const [isLoading, setIsLoading] = useState(() =>
    typeof window !== 'undefined' && Boolean(localStorage.getItem('token')),
  )

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      return
    }

    getCurrentUser()
      .then(({ data }) => setCurrentUser(data))
      .catch(() => setCurrentUser(null))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <CurrentUserContext.Provider value={{ currentUser, isLoading }}>
      {children}
    </CurrentUserContext.Provider>
  )
}

export function useCurrentUser() {
  return useContext(CurrentUserContext)
}
