// Controlled search input with a leading icon and a clear ("×") button.
export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <svg
        className="search-bar__icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>

      <input
        type="text"
        className="search-bar__input"
        placeholder="Search articles by title, author, or content…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoFocus
        aria-label="Search articles"
      />

      {value && (
        <button
          type="button"
          className="search-bar__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  )
}
