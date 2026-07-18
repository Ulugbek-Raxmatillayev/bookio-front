// 
import api from "@/libs/axios";

// DTO for registration
export interface RegisterDto {
   name?: string;
    recentQueries?: [string] | [] | string | null;
    liked?: [string] | [number] | [] | string | null;
    profile_image?: string | null;
    phone_number: string | null;
}

export interface RequestToCreateOrganizationDto {
    name: string;
    description: string;
    description_ru: string;
    phone_number: string;
    manager_full_name: string;
    ceo_code: string;
    login: string;
    password: string;
    organization_type: string;
}
export interface PhoneCheckDto { 
    phone_number: string;
    role: string | null;
}
export interface RequestToCreateDto {
    purpose: string;
    type: string;
    json_list: RequestToCreateJsonDto[];
  }
  
  export interface RequestToCreateJsonDto {
    first_name?: string;
    last_name?: string;
     
    phone_number: string;
    organizations?: RequestToCreateOrganizationDto[];
  }

export type OverallLoginDto =
    | { role: 'user' | 'partner'; phone_number: string }
    | { role: 'staff'; login: string; password: string };

export const overallLogin = (data: OverallLoginDto) => {
    return api.post('/overall-login/', data);
};

export const register = (apiUrl: string, data: RegisterDto) => {
    return api.post(apiUrl, data);
};

export const requestToCreateOrganization = (data: RequestToCreateDto) => {
    return api.post('/request-to-create/', data);
};

export const requestToCheckPhone = (data:PhoneCheckDto) => {
    return api.post('/partner/check-phone/', data)
}

