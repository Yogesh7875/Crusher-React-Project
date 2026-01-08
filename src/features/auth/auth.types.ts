export interface LoginRequest {
  Email: string;
  PasswordHash: string;
}

export interface LoginResponse {
  token: string;
  userId: number;
  expiresIn: number;
}
