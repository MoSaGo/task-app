export interface UserCreateDTO{
    first_name: string;
    username: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export interface LoginDTO{
    email: string;
    username: string;
    password: string;
}

export interface UserLoginApiDTO{
    username: string;
    password: string;
}

export interface User{
    id: number;
    first_name: string;
    email: string;
}

export interface AuthTokens {
    access: string;
    refresh: string;
}

export interface AuthContextType {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;

  login: (data: LoginDTO) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}