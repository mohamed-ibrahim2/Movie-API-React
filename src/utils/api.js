const API_KEY = '891c39f0'
const API_BASE = 'https://www.omdbapi.com/'

export const TOP_MOVIES = [
  'tt0111161', // The Shawshank Redemption
  'tt0068646', // The Godfather
  'tt0468569', // The Dark Knight
  'tt0071562', // The Godfather Part II
  'tt0050083', // 12 Angry Men
  'tt0108052', // Schindler's List
  'tt0167260', // LOTR: Return of the King
  'tt0110912', // Pulp Fiction
  'tt0060196', // The Good, the Bad and the Ugly
  'tt0137523', // Fight Club
  'tt0120737', // LOTR: Fellowship of the Ring
  'tt0167261', // LOTR: The Two Towers
  'tt0109830', // Forrest Gump
  'tt1375666', // Inception
  'tt0080684', // Star Wars V
  'tt0099685', // Goodfellas
  'tt0073486', // One Flew Over the Cuckoo's Nest
  'tt0047478', // Seven Samurai
  'tt0114369', // Se7en
  'tt0317248', // City of God
  'tt0102926', // The Silence of the Lambs
]

export const buildSearchUrl = (search, page = 1, type = '') => {
  const url = new URL(API_BASE)
  url.searchParams.set('apikey', API_KEY)
  url.searchParams.set('s', search)
  url.searchParams.set('page', page)
  if (type) url.searchParams.set('type', type)
  return url.toString()
}

export const buildDetailUrl = (imdbID) => {
  const url = new URL(API_BASE)
  url.searchParams.set('apikey', API_KEY)
  url.searchParams.set('i', imdbID)
  url.searchParams.set('plot', 'full')
  return url.toString()
}

export const fetchMovies = async (search, page = 1, type = '') => {
  const url = buildSearchUrl(search, page, type)
  const res = await fetch(url)
  if (!res.ok) throw new Error('Network error while fetching movies')
  return await res.json()
}

export const fetchMovieDetails = async (imdbID) => {
  const url = buildDetailUrl(imdbID)
  const res = await fetch(url)
  if (!res.ok) throw new Error('Network error while fetching movie details')
  return await res.json()
}