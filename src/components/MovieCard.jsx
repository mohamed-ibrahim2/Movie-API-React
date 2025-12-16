function MovieCard({ movie, onClick }) {
  return (
    <div className="card" onClick={() => onClick(movie.imdbID)}>
      <img
        className="card__poster"
        alt={movie.Title}
        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
      />
      <div className="card__meta">
        <h3 className="card__title">{movie.Title}</h3>
        <p className="card__sub">{movie.Year} • {movie.Type}</p>
        {movie.imdbRating && movie.imdbRating !== 'N/A' && (
          <p className="card__rating">⭐ {movie.imdbRating}</p>
        )}
      </div>
    </div>
  )
}

export default MovieCard