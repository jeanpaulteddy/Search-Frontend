import { useMemo, useState } from 'react'
import { ARTICLES } from './data/articles.js'
import SearchBar from './components/SearchBar.jsx'
import ArticleCard from './components/ArticleCard.jsx'
import './App.css'

export default function App() {
  const [query, setQuery] = useState('')

  // Filter the articles to those that match the query in any text field.
  // Recomputed only when the query changes.
  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return ARTICLES

    return ARTICLES.filter((article) =>
      [article.title, article.author, article.category, article.body]
        .join(' ')
        .toLowerCase()
        .includes(needle),
    )
  }, [query])

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Article Search</h1>
        <p className="app__subtitle">
          Type a keyword or phrase to find articles — matches are highlighted.
        </p>
        <SearchBar value={query} onChange={setQuery} />
        <p className="app__count">
          {results.length} {results.length === 1 ? 'result' : 'results'}
          {query.trim() && (
            <>
              {' '}
              for “<strong>{query.trim()}</strong>”
            </>
          )}
        </p>
      </header>

      <main className="app__results">
        {results.length > 0 ? (
          results.map((article) => (
            <ArticleCard key={article.id} article={article} query={query} />
          ))
        ) : (
          <div className="app__empty">
            <p>No articles match your search.</p>
            <button className="app__reset" onClick={() => setQuery('')}>
              Clear search
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
