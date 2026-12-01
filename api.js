const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

async function apiRequest(path, options = {}) {

  const response = await fetch(
    `${API_BASE}${path}`,
    options
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Request failed. Please try again."
    );
  }

  return data;

}

export function getPopularMovies(page = 1) {

  return apiRequest(
    `/api/movies/popular?page=${page}`
  );

}

export function searchMovies(query, page = 1) {

  return apiRequest(
    `/api/movies/search?query=${encodeURIComponent(query)}&page=${page}`
  );

}

export function searchMovieTitle(title) {

  return apiRequest(
    `/api/movies/search-title?title=${encodeURIComponent(title)}`
  );

}

export function getMoodSuggestion(mood) {

  return apiRequest(
    "/api/ai/mood-match",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({ mood })

    }
  );

}