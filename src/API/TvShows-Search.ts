import { client } from "./TvShows-Client";

export const GetSearch = async (search: string, page: number) => {
  const response = await client.get("search", {
    params: {
      page,
      q: search,
    },
  });

  return response.data;
};
