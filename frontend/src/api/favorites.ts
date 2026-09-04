import { Favorite } from "@/types/Favourite";
import { api, unwrap } from "./client";
import { FavoriteResponse } from "./types";

export const favoritesApi = {
  list: (): Promise<Favorite[]> =>
    unwrap(api.get<Favorite[]>("/users/favorites")),

  toggle: (productId: number): Promise<FavoriteResponse> =>
    unwrap(api.post<FavoriteResponse>(`/users/favorites/${productId}`)),

  check: (productId: number): Promise<boolean> =>
    unwrap(api.get<boolean>(`/users/favorites/check/${productId}`)),
};
