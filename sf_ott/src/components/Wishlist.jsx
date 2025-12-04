function Wishlist({ wishlist }) {
  return (
    <div className="wishlist">
      <h2>My Wishlist ❤️</h2>
      {wishlist.length === 0 ? (
        <p>No movies yet.</p>
      ) : (
        wishlist.map((movie) => (
          <div key={movie.id} className="wishlist-item">
            <img src={movie.image} alt={movie.title} />
            <span>{movie.title}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;
