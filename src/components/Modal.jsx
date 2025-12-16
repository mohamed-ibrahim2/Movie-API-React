function Modal({ isOpen, onClose, movie, loading }) {
  if (!isOpen) return null

  return (
    <div className="modal">
      <div className="modal__backdrop" onClick={onClose}></div>
      <div className="modal__content" role="dialog" aria-modal="true">
        <button className="modal__close" onClick={onClose}>×</button>
        <div>
          {loading ? (
            <p className="modal__text">Loading details...</p>
          ) : movie ? (
            <div className="modal__info">
              <img
                className="modal__poster"
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                alt={movie.Title}
              />
              <div>
                <h2 className="modal__title">
                  {movie.Title} <small style={{ color: 'var(--muted)' }}>({movie.Year})</small>
                </h2>
                <p className="modal__text">
                  <strong>Type:</strong> {movie.Type} • <strong>Runtime:</strong> {movie.Runtime}
                </p>
                <p className="modal__text"><strong>Genre:</strong> {movie.Genre}</p>
                <p className="modal__text"><strong>Director:</strong> {movie.Director}</p>
                <p className="modal__text"><strong>Actors:</strong> {movie.Actors}</p>
                <p className="modal__text">
                  <strong>IMDB Rating:</strong> {movie.imdbRating} • <strong>Votes:</strong> {movie.imdbVotes}
                </p>
                <p className="modal__text" style={{ marginTop: '10px' }}>
                  <strong>Plot:</strong> {movie.Plot}
                </p>
              </div>
            </div>
          ) : (
            <p className="modal__text">Error loading movie details</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Modal