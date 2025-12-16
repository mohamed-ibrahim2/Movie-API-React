function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="controls__search">
      <input
        className="controls__input"
        type="search"
        placeholder="Search movies (e.g. fast, star, inception)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && onSearch()}
      />
      <button className="controls__button" onClick={onSearch}>
        Search
      </button>
    </div>
  )
}

export default SearchBar