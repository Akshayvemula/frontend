// src/components/MovieCard.jsx
import React from "react";

function MovieCard({ movie }) {
  function handleClick() {
    alert("clicked");
  }

  return (
    <div className="movie-card ">
      <div className="movie-poster">
        <img
          src={movie.poster}
          alt={movie.title}
          className="image"
        />
      </div>
      <div className="movie-overlay ">
        <button className="favorite-btn" onClick={handleClick}>
          &hearts;
        </button>
        <div className="movie-info ">
          <h3 className="title">{movie.title}</h3>
          <p className="year">{movie.year}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
