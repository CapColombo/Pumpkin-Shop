import { User } from "../types";
import { api, unwrap } from "./client";
import { UpdateUserRequest } from "./types";

export const usersApi = {
  update: (data: UpdateUserRequest): Promise<User> =>
    unwrap(api.put<User>("/user", data)),
};
