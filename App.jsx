import { useEffect, useState } from "react";

import {
  NavLink,
  Route,
  Routes
} from "react-router-dom";

import {
  Clapperboard,
  Film,
  Heart
} from "lucide-react";

import Home from "./pages/Home";
import Favorites from "./pages/Favorites";

export default function App() {

  const [favorites, setFavorites] = useState(() => {

    try {
      return JSON.parse(
        localStorage.getItem("cine-stream-favorites")
      ) || [];
    } catch {
      return [];
    }

  });

  useEffect(() => {

    localStorage.setItem(
      "cine-stream-favorites",
      JSON.stringify(favorites)
    );

  }, [favorites]);

  function toggleFavorite(movie) {

    setFavorites((oldFavorites) => {

      const exists = oldFavorites.some(
        (item) => item.id === movie.id
      );

      if (exists) {

        return oldFavorites.filter(
          (item) => item.id !== movie.id
        );

      }

      return [...oldFavorites, movie];

    });

  }

  return (

    <div className="app">

      <header className="navbar">

        <NavLink to="/" className="logo">

          <span className="logo-icon">
            <Clapperboard size={21} />
          </span>

          CINE<span>STREAM</span>

        </NavLink>

        <nav>

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >

            <Film size={17} />
            Discover

          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >

            <Heart size={17} />

            Favorites

            <span className="count">
              {favorites.length}
            </span>

          </NavLink>

        </nav>

      </header>

      <Routes>

        <Route
          path="/"
          element={
            <Home
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />

        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />

      </Routes>

      <footer>

        <span>
          CineStream — Find your next favourite story.
        </span>

        <span>
          Movie data provided by TMDB
        </span>

      </footer>

    </div>

  );

}