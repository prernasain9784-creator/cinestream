import { Heart } from "lucide-react";

import MovieGrid from "../components/MovieGrid";

export default function Favorites({
  favorites,
  onToggleFavorite
}) {

  return (

    <main className="page-container favorites-page">

      <section className="favorites-heading">

        <span className="small-label">

          <Heart size={14} />

          YOUR PERSONAL COLLECTION

        </span>

        <h1>
          My <span>Favorites</span>
        </h1>

        <p>
          Your saved movies are stored in this browser.
        </p>

      </section>

      <MovieGrid

        movies={favorites}

        favorites={favorites}

        onToggleFavorite={onToggleFavorite}

      />

    </main>

  );

}