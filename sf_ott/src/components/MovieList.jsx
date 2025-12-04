import React from "react";

function MovieList({ movies, onAddToWishlist, onPlay }) {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <div key={movie.id} className="movie-card">
          <img src={movie.image} alt={movie.title} />
          <h3>{movie.title}</h3>
          <p>{movie.genre}</p>
          <div className="buttons">
            <button onClick={() => onPlay(movie)}>▶️ Play</button>
            <button onClick={() => onAddToWishlist(movie)}>❤️ Wishlist</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MovieList;
