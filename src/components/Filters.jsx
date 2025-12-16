function Filters({ type, yearFrom, yearTo, sortBy, onChange }) {
  return (
    <div className="controls__filters">
      <label className="controls__label">
        Type
        <select
          className="controls__select"
          value={type}
          onChange={(e) => onChange('type', e.target.value)}
        >
          <option value="">All</option>
          <option value="movie">Movie</option>
          <option value="series">Series</option>
          <option value="episode">Episode</option>
        </select>
      </label>

      <label className="controls__label">
        Year From
        <input
          className="controls__input--small"
          type="number"
          min="1900"
          max="2100"
          placeholder="1990"
          value={yearFrom}
          onChange={(e) => onChange('yearFrom', e.target.value)}
        />
      </label>

      <label className="controls__label">
        Year To
        <input
          className="controls__input--small"
          type="number"
          min="1900"
          max="2100"
          placeholder="2025"
          value={yearTo}
          onChange={(e) => onChange('yearTo', e.target.value)}
        />
      </label>

      <label className="controls__label">
        Sort
        <select
          className="controls__select"
          value={sortBy}
          onChange={(e) => onChange('sortBy', e.target.value)}
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="title-asc">Title A→Z</option>
          <option value="title-desc">Title Z→A</option>
        </select>
      </label>
    </div>
  )
}

export default Filters