import { client } from "./TvShows-Client";

export const GetMostPopular = async (page: number) => {
  const response = await client.get("most-popular", {
    params: {
      page,
    },
  });

  return response.data;
};
