import { useState } from "react";

import { Sparkles } from "lucide-react";

import {
  getMoodSuggestion,
  searchMovieTitle
} from "../services/api";

export default function MoodMatcher({ onMovieFound }) {

  const [mood, setMood] = useState("");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  async function handleSubmit(event) {

    event.preventDefault();

    if (!mood.trim()) {

      setMessage("Please describe your mood.");

      return;

    }

    setLoading(true);
    setMessage("");

    try {

      const suggestion = await getMoodSuggestion(mood);

      const searchResult = await searchMovieTitle(
        suggestion.title
      );

      const movie = searchResult.results?.[0];

      if (!movie) {

        setMessage(
          `We could not find "${suggestion.title}" in TMDB.`
        );

        return;

      }

      onMovieFound(movie);

      setMessage(
        `Your mood match is ${movie.title}.`
      );

    } catch (error) {

      setMessage(error.message);

    } finally {

      setLoading(false);

    }

  }

  return (

    <section className="mood-section">

      <div>

        <span className="small-label">

          <Sparkles size={14} />

          AI MOOD MATCHER

        </span>

        <h2>
          What are you in the mood for?
        </h2>

        <p>
          Describe your mood and get a movie recommendation.
        </p>

      </div>

      <form onSubmit={handleSubmit}>

        <input
          value={mood}

          onChange={(event) =>
            setMood(event.target.value)
          }

          placeholder="Example: I want a funny and uplifting movie..."

          maxLength={300}
        />

        <button disabled={loading}>

          <Sparkles size={16} />

          {loading ? "Finding..." : "Find a movie"}

        </button>

      </form>

      {message && (

        <p className="mood-message">
          {message}
        </p>

      )}

    </section>

  );

}