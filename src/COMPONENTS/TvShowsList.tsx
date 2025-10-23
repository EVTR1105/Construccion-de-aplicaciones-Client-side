import { TvShowCard } from "./TvShowCard";
import { TvShowsData } from "../API/TvShowsData";
import "../CSS/TvShowsList.css";
import { SearchForm } from "./SearchForm";
import { useState } from "react";
import PaginationForm from "./Paginationform";

export const TvShowsList = () => {
  const [page, setpage] = useState(1);

  const [search, setSearch] = useState("");
  const { TvShows, Status, TotalItems } = TvShowsData(search, page);

  if (Status === "LOADING...") {
    return <h1>Cargando datos...</h1>;
  }
  if (Status === "ERROR") {
    return <h1>Error Al cargar los Datos</h1>;
  }

  return (
    <div className="tvshow-list-container">
      <div className="search-container">
        <SearchForm
          value={search}
          onSearch={(value) => {
            setSearch(value);
          }}
        />
      </div>
      <div className="tvshow-list">
        {TvShows.map((item) => (
          <TvShowCard key={item.id} show={item} />
        ))}
      </div>
      <div className="button-container">
        <PaginationForm
          currentPage={page}
          totalItems={TotalItems}
          onPageChange={(page) => setpage(page)}
          pageSize={TvShows.length}
        ></PaginationForm>
      </div>
    </div>
  );
};
