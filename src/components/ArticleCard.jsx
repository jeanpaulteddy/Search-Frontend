import { highlightMatches } from '../utils/highlight.jsx'

// Renders a single article with the active query highlighted across the
// title and body text.
export default function ArticleCard({ article, query }) {
  return (
    <article className="card">
      <div className="card__meta">
        <span className="card__category">{article.category}</span>
        <span className="card__date">{article.date}</span>
      </div>

      <h2 className="card__title">{highlightMatches(article.title, query)}</h2>

      <p className="card__author">
        by {highlightMatches(article.author, query)}
      </p>

      <p className="card__body">{highlightMatches(article.body, query)}</p>
    </article>
  )
}
