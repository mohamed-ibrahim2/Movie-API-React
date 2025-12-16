function Pager({ page, totalResults, isSearchMode, onPrev, onNext }) {
  const total = totalResults ? Number(totalResults) : 0
  const pages = Math.ceil(total / 10) || 1

  if (!isSearchMode) {
    return (
      <div className="pager">
        <button className="pager__btn" disabled>Prev</button>
        <span className="pager__info">Showing {totalResults} top-rated movies</span>
        <button className="pager__btn" disabled>Next</button>
      </div>
    )
  }

  return (
    <div className="pager">
      <button
        className="pager__btn"
        disabled={page <= 1}
        onClick={onPrev}
      >
        Prev
      </button>
      <span className="pager__info">
        Page {page} / {pages} ({total} results)
      </span>
      <button
        className="pager__btn"
        disabled={page >= pages}
        onClick={onNext}
      >
        Next
      </button>
    </div>
  )
}

export default Pager