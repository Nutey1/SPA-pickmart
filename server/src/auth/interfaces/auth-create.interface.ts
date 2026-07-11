export interface AuthCreateToken {
  refreshToken?: string | null;
  expiresAt: Date | null;
  user_id: number;
  ip_address: string;
  browser: string;
}
