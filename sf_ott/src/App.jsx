import React, { useState } from "react";
import Navbar from "./components/Navbar";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import Wishlist from "./components/Wishlist";
import Player from "./components/player";
import { movies as movieData } from "./data/movies";

function App() {
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [playingMovie, setPlayingMovie] = useState(null);

  const filteredMovies = movieData.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  const addToWishlist = (movie) => {
    if (!wishlist.find((m) => m.id === movie.id)) {
      setWishlist([...wishlist, movie]);
    }
  };

  return (
    <div className="app">
      <Navbar />
      <SearchBar search={search} setSearch={setSearch} />
      <MovieList
        movies={filteredMovies}
        onAddToWishlist={addToWishlist}
        onPlay={setPlayingMovie}
      />
      <Wishlist wishlist={wishlist} />
      <Player movie={playingMovie} />
    </div>
  );
}

export default App;
