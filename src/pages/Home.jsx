// src/pages/Home.jsx
import React, { useState } from "react";
import MovieCard from "../components/MovieCard";
import  fetchMovies  from "../services/api.js"; // import your API function
import '../css/Home.css';

const Home = () => {
  const [movies, setMovies] = useState([]); // Movies from API
  const [query, setQuery] = useState("");   // Search query
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const results = await fetchMovies(query);
      setMovies(results);
    } catch (err) {
      console.error(err);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="home-form">
        <input
          value={query}
          type="text"
          placeholder="Search for movies..."
          onChange={(e) => setQuery(e.target.value)}
          className="home-input"
        />
        <button
          type="submit"
          className="home-btn"
        >
          Search
        </button>
      </form>

      {loading && <p className="home-loading">Loading...</p>}

      <div className="home-movies">
        {movies.length > 0
          ? movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
          : !loading && <p className="home-para">No movies yet. Try searching!</p>}
      </div>
    </div>
  );
};

export default Home;
