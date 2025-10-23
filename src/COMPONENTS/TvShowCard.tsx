import "../CSS/TvShowCard.css";
import TvShowsDetail from "./TvShowsDetail";
export const TvShowCard = ({ show }) => {
  return (
    <form className="tvshowcards" key={show.id}>
      <div className="tvshow-card">
        <div className="tvshow-image">
          <img src={show.image_thumbnail_path} alt={show.name} />
        </div>
        <div className="tvshow-content">
          <h2 className="tvshow-title">{show.name}</h2>
          <p className="tvshow-permalink">
            <strong>Permalink:</strong>{" "}
            <a
              href={`https://www.episodate.com/tv-show/${show.id}`}
              target="_blank"
              rel="noreferrer"
            >
              {show.permalink}
            </a>
          </p>
          <p>
            <strong>Start Date:</strong> {show.start_date}
          </p>
          <p>
            <strong>End Date:</strong> {show.end_date || "N/A"}
          </p>
          <p>
            <strong>Country:</strong> {show.country}
          </p>
          <p>
            <strong>Network:</strong> {show.network}
          </p>
          <p>
            <strong>Status:</strong> {show.status}
          </p>
        </div>
        <div className="tvshow-detail-button">
          <TvShowsDetail det={show} />
        </div>
      </div>
    </form>
  );
};
