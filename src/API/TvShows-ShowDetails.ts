import { client } from "./TvShows-Client";

export const GetDetails = async (id: string) => {
  const response = await client.get("show-details", {
    params: {
      q: id,
    },
  });

  return response.data;
};
