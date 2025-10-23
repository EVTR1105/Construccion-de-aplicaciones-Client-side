import { useEffect, useState } from "react";
import { GetSearch } from "./TvShows-Search";
import { GetMostPopular } from "./TvShows-MostPopular";

export const TvShowsData = (Search?: string, page: number = 1) => {
  const [TvShows, setTvShows] = useState([]);
  const [Status, setStatus] = useState("LOADING...");
  const [TotalItems, SettotalItems] = useState(1);

  const fetchData = async () => {
    try {
      const response = Search
        ? await GetSearch(Search, page)
        : await GetMostPopular(page);
      setTvShows(response.tv_shows);
      SettotalItems(response.total);
      setStatus("DONE");
    } catch (error) {
      setStatus("ERROR");
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [Search, page]);

  return { TvShows, Status, TotalItems };
};
