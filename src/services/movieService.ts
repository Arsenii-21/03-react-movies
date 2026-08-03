import axios, { type AxiosResponse } from 'axios';
import type { Movie } from '../types/movie';

interface MovieSearchResponse {
  results: Movie[];
}

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const token = import.meta.env.VITE_TMDB_TOKEN || 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1ODQxZWZkZmU0NjVkMzgxMzA5NDlhOGIwOGU3MTAwZSIsIm5iZiI6MTc4NTc1NzEyNC45ODQsInN1YiI6IjZhNzA3ZGM0ZDQ5MDdhY2VlZmUzZWEyYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7wUR2ZfSIYpDzmke0N1PjXUfhPgCSJ6S8HNQqYdBFXg';

  if (!token) {
    throw new Error('Missing TMDB token');
  }

  const response: AxiosResponse<MovieSearchResponse> = await axios.get(
    'https://api.themoviedb.org/3/search/movie',
    {
      params: {
        query,
        include_adult: false,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data.results;
};
