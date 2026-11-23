import type { Movie } from "../../services/movieService";
import css from "./MovieGrid.module.css";

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={css.grid}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <button
            type="button"
            className={css.card}
            onClick={() => onSelect(movie)}
          >
            <img
              className={css.poster}
              src={
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : "https://placehold.co/500x750?text=No+Image"
              }
              alt={movie.title}
            />
            <h2 className={css.title}>{movie.title}</h2>
          </button>
        </li>
      ))}
    </ul>
  );
}
