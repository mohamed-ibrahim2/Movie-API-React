import MovieCard from './MovieCard'

function MovieGrid({ movies, onMovieClick, error }) {
  if (error) {
    return <p style={{ color: 'var(--muted)' }}>Error loading movies: {error}</p>
  }

  if (!movies || movies.length === 0) {
    return <p style={{ color: 'var(--muted)' }}>No results found.</p>
  }

  return (
    <div className="results">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} onClick={onMovieClick} />
      ))}
    </div>
  )
}

export default MovieGrid