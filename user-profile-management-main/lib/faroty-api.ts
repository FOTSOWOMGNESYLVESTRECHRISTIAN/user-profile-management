// Base URL for Faroty API
const BASE_URL = process.env.NEXT_PUBLIC_AUTH_URL || 'https://api-prod.faroty.me/auth/api';

// Service key for authenticated endpoints
const SERVICE_KEY = '040801f1bd80e051ea437ff0b993e0e2afb851c92a4085a4a4965006c0b8311c';

// Device info for authentication
const getDeviceInfo = () => ({
  deviceId: `device-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
  deviceType: 'DESKTOP' as const,
  deviceModel: 'Windows PC',
  osName: 'Windows'
});

// API response type
interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  error: any;
  timestamp: number[];
}

// User types
export interface User {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  profilePictureUrl?: string;
  languageCode: string;
  countryCode: string;
  guest: boolean;
  hasPinCode?: boolean;
  bio?: string;
  city?: string;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  role?: string;
  createdAt?: string;
}

export interface DeviceInfo {
  deviceId: string;
  deviceType: 'DESKTOP' | 'MOBILE' | 'TABLET';
  deviceModel: string;
  osName: string;
  osVersion?: string;
  manufacturer?: string;
  pushNotificationToken?: string;
  userAgent?: string;
  ipAddress?: string;
  location?: any;
  isPhysicalDevice: boolean;
}

export interface Session {
  id: string;
  sessionToken: string;
  status: 'ACTIVE' | 'INACTIVE';
  loginTime: number;
  logoutTime?: number;
  lastActivityTime: number;
  ipAddress?: string;
  location?: any;
  userAgent?: string;
  current: boolean;
  active: boolean;
  lastUsedAt: number[];
  userId: string;
  userEmail: string;
  userFullName: string;
  deviceId: string;
  deviceType: string;
  deviceModel: string;
  osName: string;
}

export interface KYC {
  id: string;
  fullName: string;
  profilePictureUrl?: string;
  identificationType: string;
  frontImageUrl?: string;
  backImageUrl?: string;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
  submittedAt: number;
  verifiedAt?: number;
  rejectedAt?: number;
  rejectionReason?: string;
  verifiedBy?: string;
  expiresAt?: number;
  createdAt: number;
  updatedAt: number;
}

// Helper function for API calls
const apiCall = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  const url = `${BASE_URL}${endpoint}`;
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-service-key',
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

// AUTHENTICATION ENDPOINTS
export const authApi = {
  // 1. POST /auth/api/auth/login - Send OTP for login
  login: async (contact: string) => {
    return apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        contact,
        deviceInfo: getDeviceInfo(),
      }),
    });
  },

  // 2. POST /auth/api/auth/verify-otp - Verify OTP for login
  verifyOtp: async (otpCode: string, tempToken: string) => {
    return apiCall('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({
        otpCode,
        tempToken,
        deviceInfo: getDeviceInfo(),
      }),
    });
  },

  // 3. POST /auth/api/auth/refresh - Refresh access token
  refreshToken: async (refreshToken: string) => {
    return apiCall('/auth/refresh', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${refreshToken}`,
      },
    });
  },
};

// PROFILE AND CONTACTS ENDPOINTS
export const profileApi = {
  // 4. GET /auth/api/auth/me - Get user profile
  getProfile: async (accessToken: string) => {
    return apiCall<User>('/auth/me', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });
  },

  // 5. POST /auth/api/contacts/add - Add contact
  addContact: async (contact: string, accessToken: string) => {
    return apiCall('/contacts/add', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'x-service-key': SERVICE_KEY,
      },
      body: JSON.stringify({ contact }),
    });
  },

  // 6. POST /auth/api/contacts/verify - Verify contact with OTP
  verifyContact: async (contact: string, otpCode: string, accessToken: string) => {
    return apiCall('/contacts/verify', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'x-service-key': SERVICE_KEY,
      },
      body: JSON.stringify({ contact, otpCode }),
    });
  },

  // 7. POST /auth/api/contact-update/initiate - Initiate contact update
  initiateContactUpdate: async (
    newEmail?: string,
    newPhoneNumber?: string,
    currentContact: string,
    contactType: 'EMAIL' | 'PHONE',
    accessToken: string
  ) => {
    return apiCall('/contact-update/initiate', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'x-service-key': SERVICE_KEY,
      },
      body: JSON.stringify({
        newEmail,
        newPhoneNumber,
        currentContact,
        contactType,
      }),
    });
  },

  // 8. POST /auth/api/contacts/verify-otp - Verify OTP for profile update
  verifyContactOtp: async (contact: string, otpCode: string, reason: string, accessToken: string) => {
    return apiCall('/contacts/verify-otp', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'x-service-key': SERVICE_KEY,
      },
      body: JSON.stringify({ contact, otpCode, reason }),
    });
  },

  // 9. PUT /auth/api/users/{userId} - Update user information
  updateUser: async (userId: string, userData: Partial<User>, accessToken: string) => {
    return apiCall<User>(`/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'x-service-key': SERVICE_KEY,
      },
      body: JSON.stringify(userData),
    });
  },
};

// SESSIONS ENDPOINTS
export const sessionsApi = {
  // 10. GET /auth/api/sessions/my-sessions - Get user sessions
  getMySessions: async (accessToken: string) => {
    return apiCall<Session[]>('/sessions/my-sessions', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });
  },

  // 11. DELETE /auth/api/sessions/{sessionId} - Delete specific session
  deleteSession: async (sessionId: string, accessToken: string) => {
    return apiCall(`/sessions/${sessionId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });
  },
};

// SECURITY AND KYC ENDPOINTS
export const securityApi = {
  // 12. GET /auth/api/kyc/has-verification - Check if user has KYC verification
  hasKycVerification: async (accessToken: string) => {
    return apiCall<{ hasVerification: boolean; kycId?: string; status: string }>('/kyc/has-verification', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });
  },

  // 13. GET /auth/api/kyc/is-verified - Check KYC verification status
  isKycVerified: async (accessToken: string) => {
    return apiCall<{ isVerified: boolean; verifiedAt?: number; status: string }>('/kyc/is-verified', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });
  },

  // 14. GET /auth/api/kyc - Get KYC information
  getKyc: async (accessToken: string) => {
    return apiCall<KYC>('/kyc', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });
  },

  // 15. POST /auth/api/users/{userId}/pin-code?pinCode={pinCode} - Create PIN code
  createPinCode: async (userId: string, pinCode: string, accessToken: string) => {
    return apiCall(`/users/${userId}/pin-code?pinCode=${pinCode}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
    });
  },

  // 16. POST /auth/api/users/{userId}/pin-code?pinCode={pinCode} - Update PIN code
  updatePinCode: async (userId: string, pinCode: string, accessToken: string) => {
    return apiCall(`/users/${userId}/pin-code?pinCode=${pinCode}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
    });
  },

  // 17. POST /auth/api/public/users/{userId}/pin-code/verify?pinCode={pinCode} - Verify PIN code
  verifyPinCode: async (userId: string, pinCode: string) => {
    return apiCall<boolean>(`/public/users/${userId}/pin-code/verify?pinCode=${pinCode}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-service-key': SERVICE_KEY,
      },
    });
  },

  // 18. PUT /auth/api/users/{userId}/pin-code - Change PIN code
  changePinCode: async (userId: string, oldPinCode: string, newPinCode: string, accessToken: string) => {
    return apiCall(`/users/${userId}/pin-code`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ oldPinCode, newPinCode }),
    });
  },

  // 19. POST /auth/api/kyc/{kycId}/verify - Verify KYC
  verifyKyc: async (kycId: string, accessToken: string) => {
    return apiCall(`/kyc/${kycId}/verify`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });
  },

  // 20. POST /auth/api/kyc/submit - Submit KYC documents
  submitKyc: async (
    kycData: {
      documentType: string;
      documentNumber: string;
      firstName: string;
      lastName: string;
      dateOfBirth: string;
      placeOfBirth: string;
      nationality: string;
      address: string;
      profession: string;
      documents: Array<{ type: string; url: string }>;
    },
    accessToken: string
  ) => {
    return apiCall<{ kycId: string; status: string; submittedAt: number; documentType: string; documentNumber: string }>('/kyc/submit', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(kycData),
    });
  },
};

// Export all APIs
export const farotyApi = {
  auth: authApi,
  profile: profileApi,
  sessions: sessionsApi,
  security: securityApi,
};

export default farotyApi;
