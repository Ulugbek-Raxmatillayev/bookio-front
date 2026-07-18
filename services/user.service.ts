
import api from '@/libs/axios'

export type CurrentUserRole = 'user' | 'partner' | 'staff'

export interface UserAccount {
  id: number
  name?: string
  phone_number?: string
  profile_image?: string | null
  recentQueries?: string[]
  liked?: string[]
}

export interface PartnerAccount {
  id: number
  first_name?: string
  last_name?: string,
  phone_number?: string
}

export interface StaffAccount extends PartnerAccount {
  login?: string
  password?: string
  organization_id?: number
}

export type CurrentUser =
  | { role: 'user'; account: UserAccount }
  | { role: 'partner'; account: PartnerAccount }
  | { role: 'staff'; account: StaffAccount }

export function getCurrentUser() {
  return api.get<CurrentUser>('/users/get-me/')
}
