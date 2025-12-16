import { useState, useEffect, useCallback } from 'react'
import './App.css'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import Filters from './components/Filters'
import MovieGrid from './components/MovieGrid'
import Pager from './components/Pager'
import Modal from './components/Modal'
import { fetchMovies, fetchMovieDetails, TOP_MOVIES } from './utils/api'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  const [type, setType] = useState('')
  const [yearFrom, setYearFrom] = useState('')
  const [yearTo, setYearTo] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [isSearchMode, setIsSearchMode] = useState(false)
  const [topMoviesCache, setTopMoviesCache] = useState([])
  const [error, setError] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [modalLoading, setModalLoading] = useState(false)

  const extractYear = (yearStr) => {
    if (!yearStr) return null
    const match = yearStr.match(/\d{4}/)
    return match ? Number(match[0]) : null
  }

  const filterAndSortMovies = (moviesList) => {
    let filtered = [...moviesList]

    if (yearFrom || yearTo) {
      filtered = filtered.filter((movie) => {
        const year = extractYear(movie.Year)
        if (!year) return false
        if (yearFrom && year < Number(yearFrom)) return false
        if (yearTo && year > Number(yearTo)) return false
        return true
      })
    }

    if (sortBy === 'rating') {
      filtered.sort((a, b) => {
        const ratingA = parseFloat(a.imdbRating) || 0
        const ratingB = parseFloat(b.imdbRating) || 0
        return ratingB - ratingA
      })
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => (extractYear(b.Year) || 0) - (extractYear(a.Year) || 0))
    } else if (sortBy === 'oldest') {
      filtered.sort((a, b) => (extractYear(a.Year) || 0) - (extractYear(b.Year) || 0))
    } else if (sortBy === 'title-asc') {
      filtered.sort((a, b) => a.Title.localeCompare(b.Title))
    } else if (sortBy === 'title-desc') {
      filtered.sort((a, b) => b.Title.localeCompare(a.Title))
    }

    return filtered
  }

  const fetchTopMovies = async () => {
    if (topMoviesCache.length > 0) return topMoviesCache

    try {
      const promises = TOP_MOVIES.map((id) => fetchMovieDetails(id))
      const results = await Promise.all(promises)
      const validMovies = results.filter((movie) => movie.Response === 'True')
      setTopMoviesCache(validMovies)
      return validMovies
    } catch (err) {
      console.error('Error fetching top movies:', err)
      throw err
    }
  }

  const loadMovies = useCallback(async () => {
    setError(null)
    try {
      let results = []

      if (isSearchMode && searchQuery) {
        const data = await fetchMovies(searchQuery, page, type)
        if (data.Response === 'False') {
          setTotalResults(0)
          setMovies([])
          return
        }
        setTotalResults(data.totalResults || 0)
        results = data.Search || []
      } else {
        results = await fetchTopMovies()
        setTotalResults(results.length)
      }

      const filtered = filterAndSortMovies(results)
      setMovies(filtered)
    } catch (err) {
      setError(err.message)
      console.error(err)
    }
  }, [searchQuery, page, type, yearFrom, yearTo, sortBy, isSearchMode, topMoviesCache])

  useEffect(() => {
    loadMovies()
  }, [loadMovies])

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setIsSearchMode(true)
      setPage(1)
    } else {
      setSearchQuery('')
      setIsSearchMode(false)
      setPage(1)
    }
  }

  const handleFilterChange = (filterName, value) => {
    setPage(1)
    switch (filterName) {
      case 'type':
        setType(value)
        break
      case 'yearFrom':
        setYearFrom(value)
        break
      case 'yearTo':
        setYearTo(value)
        break
      case 'sortBy':
        setSortBy(value)
        break
      default:
        break
    }
  }

  const handleMovieClick = async (imdbID) => {
    setModalOpen(true)
    setModalLoading(true)
    try {
      const details = await fetchMovieDetails(imdbID)
      setSelectedMovie(details)
    } catch (err) {
      console.error('Error fetching movie details:', err)
      setSelectedMovie(null)
    } finally {
      setModalLoading(false)
    }
  }

  return (
    <div className="app-container">
      <Header />
      
      <main className="main">
        <section className="controls">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={handleSearch}
          />
          <Filters
            type={type}
            yearFrom={yearFrom}
            yearTo={yearTo}
            sortBy={sortBy}
            onChange={handleFilterChange}
          />
        </section>

        <MovieGrid
          movies={movies}
          onMovieClick={handleMovieClick}
          error={error}
        />

        <Pager
          page={page}
          totalResults={totalResults}
          isSearchMode={isSearchMode}
          onPrev={() => setPage((p) => Math.max(1, p - 1))}
          onNext={() => setPage((p) => p + 1)}
        />
      </main>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        movie={selectedMovie}
        loading={modalLoading}
      />

      <footer className="footer">
        <small>Copyright © Mohamed Ibrahim</small>
      </footer>
    </div>
  )
}

export default App