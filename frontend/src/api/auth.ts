import { User } from "../types";
import { api, unwrap } from "./client";
import { AuthResponse, LoginRequest, RegisterRequest } from "./types";

export const authApi = {
  login: (data: LoginRequest): Promise<AuthResponse> =>
    unwrap(api.post<AuthResponse>("/auth/login", data)),

  register: (data: RegisterRequest): Promise<AuthResponse> =>
    unwrap(api.post<AuthResponse>("/auth/register", data)),

  me: (): Promise<User> => unwrap(api.get<User>("/auth/me")),
};
