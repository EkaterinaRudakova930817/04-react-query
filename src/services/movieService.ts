import axios from "axios";

const API_URL = "https://api.themoviedb.org/3";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
}

interface MoviesResponse {
  results: Movie[];
  total_pages: number;
}

export async function fetchMovies(
  query: string
): Promise<Movie[]> {
  const response = await api.get<MoviesResponse>("/search/movie", {
    params: {
      query,
      language: "en-US",
      include_adult: false,
    },
  });

  return response.data.results;
}