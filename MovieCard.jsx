import { Heart, Star } from "lucide-react";

const POSTER_URL = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({
  movie,
  isFavorite,
  onToggleFavorite
}) {

  const poster = movie.poster_path
    ? `${POSTER_URL}${movie.poster_path}`
    : "";

  const year = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "Year unknown";

  const rating = Number(
    movie.vote_average || 0
  ).toFixed(1);

  return (

    <article className="movie-card">

      <div className="poster-box">

        {poster ? (

          <img
            src={poster}
            alt={`${movie.title} poster`}
            loading="lazy"
          />

        ) : (

          <div className="no-poster">
            Poster unavailable
          </div>

        )}

        <button
          className={`heart-button ${isFavorite ? "saved" : ""}`}
          onClick={() => onToggleFavorite(movie)}
          aria-label="Toggle favorite"
        >

          <Heart
            size={19}
            fill={isFavorite ? "currentColor" : "none"}
          />

        </button>

        <span className="rating">

          <Star size={13} fill="currentColor" />

          {rating}

        </span>

      </div>

      <div className="movie-details">

        <h3 title={movie.title}>
          {movie.title}
        </h3>

        <p>
          {year} <span>•</span> Movie
        </p>

      </div>

    </article>

  );

}