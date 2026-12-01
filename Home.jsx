import {
  useCallback,
  useEffect,
  useRef,
  useState
} from "react";

import {
  Search,
  Clapperboard
} from "lucide-react";

import MovieGrid from "../components/MovieGrid";

import MoodMatcher from "../components/MoodMatcher";

import {
  getPopularMovies,
  searchMovies
} from "../services/api";

export default function Home({
  favorites,
  onToggleFavorite
}) {

  const [movies, setMovies] = useState([]);

  const [searchText, setSearchText] = useState("");

  const [activeSearch, setActiveSearch] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);

  const [loadingMore, setLoadingMore] = useState(false);

  const [error, setError] = useState("");

  const bottomRef = useRef(null);

  const requestId = useRef(0);

  const loadMovies = useCallback(
    async (pageNumber, searchTerm, replace) => {

      const thisRequest = ++requestId.current;

      if (replace) {

        setLoading(true);
        setError("");

      } else {

        setLoadingMore(true);

      }

      try {

        const data = searchTerm
          ? await searchMovies(searchTerm, pageNumber)
          : await getPopularMovies(pageNumber);

        if (thisRequest !== requestId.current) return;

        setMovies((oldMovies) => {

          if (replace) {
            return data.results || [];
          }

          const oldIds = new Set(
            oldMovies.map((movie) => movie.id)
          );

          const newMovies = (data.results || []).filter(
            (movie) => !oldIds.has(movie.id)
          );

          return [...oldMovies, ...newMovies];

        });

        setPage(data.page || pageNumber);

        setTotalPages(
          Math.min(data.total_pages || 1, 500)
        );

      } catch (requestError) {

        if (thisRequest === requestId.current) {
          setError(requestError.message);
        }

      } finally {

        if (thisRequest === requestId.current) {

          setLoading(false);
          setLoadingMore(false);

        }

      }

    },
    []
  );

  useEffect(() => {

    loadMovies(1, activeSearch, true);

  }, [activeSearch, loadMovies]);

  // Search API waits 500ms after typing stops.

  useEffect(() => {

    const timer = setTimeout(() => {

      setActiveSearch(searchText.trim());

    }, 500);

    return () => clearTimeout(timer);

  }, [searchText]);

  // Intersection Observer loads the next page.

  useEffect(() => {

    const marker = bottomRef.current;

    if (!marker) return;

    const observer = new IntersectionObserver(

      (entries) => {

        if (
          entries[0].isIntersecting &&
          !loading &&
          !loadingMore &&
          page < totalPages
        ) {

          loadMovies(
            page + 1,
            activeSearch,
            false
          );

        }

      },

      {
        rootMargin: "300px"
      }

    );

    observer.observe(marker);

    return () => observer.disconnect();

  }, [
    activeSearch,
    loadMovies,
    loading,
    loadingMore,
    page,
    totalPages
  ]);

  function showMoodMovie(movie) {

    setSearchText(movie.title);

    setActiveSearch(movie.title);

    setMovies([movie]);

    setPage(1);

    setTotalPages(1);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }

  return (

    <main className="page-container">

      <section className="hero">

        <div className="hero-text">

          <span className="small-label">

            <Clapperboard size={14} />

            YOUR MOVIE DESTINATION

          </span>

          <h1>
            Stories worth
            <br />

            <span>staying in for.</span>
          </h1>

          <p>
            Explore popular films, discover hidden gems,
            and save the movies you love.
          </p>

          <div className="search-box">

            <Search size={20} />

            <input

              type="search"

              value={searchText}

              onChange={(event) =>
                setSearchText(event.target.value)
              }

              placeholder="Search movies by title..."

            />

            {searchText && (

              <button
                onClick={() => setSearchText("")}
              >
                Clear
              </button>

            )}

          </div>

        </div>

        <div className="hero-decoration">

          <div className="glow-circle"></div>

          <div className="poster-shape shape-one">
            CINEMA
            <br />
            <b>MAGIC</b>
          </div>

          <div className="poster-shape shape-two">
            YOUR NEXT
            <br />
            <b>FAVOURITE</b>
          </div>

          <span className="sparkle">✦</span>

        </div>

      </section>

      <MoodMatcher
        onMovieFound={showMoodMovie}
      />

      <section className="catalog">

        <div className="section-heading">

          <div>

            <span className="small-label">

              {activeSearch
                ? "SEARCH RESULTS"
                : "CURATED FOR YOU"}

            </span>

            <h2>

              {activeSearch
                ? `Results for "${activeSearch}"`
                : "Popular right now"}

            </h2>

          </div>

          <span className="catalog-note">
            Powered by TMDB
          </span>

        </div>

        {error && (

          <div className="error-message">
            {error}
          </div>

        )}

        {loading ? (

          <div className="loading">
            Loading movies...
          </div>

        ) : (

          <MovieGrid
            movies={movies}
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
          />

        )}

        {loadingMore && (

          <p className="loading">
            Loading more movies...
          </p>

        )}

        {!loading &&
          page >= totalPages &&
          movies.length > 0 && (

            <p className="end-message">
              You have reached the end.
            </p>

          )}

        <div
          ref={bottomRef}
          className="bottom-marker"
        ></div>

      </section>

    </main>

  );

}