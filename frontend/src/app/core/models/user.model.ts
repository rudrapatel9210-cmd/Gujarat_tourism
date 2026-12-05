export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  phone?: string;
  isVerified?: boolean;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    pincode?: string;
    country?: string;
  };
  avatar?: string;
  createdAt?: string;
  bookingsCount?: number;
  totalSpent?: number;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: User;
  message?: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  email?: string;
  rawEmail?: string;
  pendingVerification?: boolean;
  expiresInMinutes?: number;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface ResendOtpResponse {
  success: boolean;
  message: string;
  email?: string;
  rawEmail?: string;
  expiresInMinutes?: number;
  retryAfterSeconds?: number;
}

export interface VerificationStatusResponse {
  success: boolean;
  hasPending: boolean;
  isExpired?: boolean;
  remainingSeconds?: number;
  resendCooldownSeconds?: number;
  maskedEmail?: string;
  failedAttempts?: number;
  maxAttempts?: number;
}
