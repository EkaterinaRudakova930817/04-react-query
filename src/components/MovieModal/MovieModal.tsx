import { useEffect } from "react";
import { createPortal } from "react-dom";
import type { Movie } from "../../types/movie";
import css from "./MovieModal.module.css";

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

export default function MovieModal({ movie, onClose }: MovieModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <div className={css.backdrop} role="presentation" onClick={onClose}>
      <div
        className={css.modal}
        role="dialog"
        aria-modal="true"
        aria-label={movie.title}
        onClick={(event) => event.stopPropagation()}
      >
        <button className={css.closeButton} type="button" onClick={onClose}>
          Close
        </button>

        <h2 className={css.title}>{movie.title}</h2>

        {movie.backdrop_path && (
          <img
            className={css.poster}
            src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
            alt={movie.title}
          />
        )}

        <p className={css.description}>
          {movie.overview || "No description available."}
        </p>

        <p className={css.info}>Release date: {movie.release_date}</p>

        <p className={css.info}>Rating: {movie.vote_average.toFixed(1)}</p>
      </div>
    </div>
  , document.body);
}
