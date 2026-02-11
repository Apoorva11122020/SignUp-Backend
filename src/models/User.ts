export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
  created_at: string;
  updated_at?: string;
  reset_token?: string | null;
  reset_token_expires?: string | null;
}

export interface UserResponse {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface CreateUserDTO {
  email: string;
  name: string;
  password: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface ForgotPasswordDTO {
  email: string;
}

export interface ResetPasswordDTO {
  token: string;
  password: string;
}

// Transform database user to response format
export const toUserResponse = (user: User): UserResponse => {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    createdAt: user.created_at,
  };
};
