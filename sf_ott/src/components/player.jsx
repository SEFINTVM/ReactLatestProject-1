function Player({ movie }) {
  if (!movie) return null;
  return (
    <div className="player">
      <h2>Now Playing: {movie.title}</h2>
      <p>Genre: {movie.genre}</p>
      <video
        controls
        width="600"
        src="https://www.w3schools.com/html/mov_bbb.mp4"
      />
    </div>
  );
}

export default Player;
