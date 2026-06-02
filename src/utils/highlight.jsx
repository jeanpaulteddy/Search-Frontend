// Escapes characters that have special meaning in a regular expression so that
// user input (e.g. "node.js" or "c++") is matched literally.
function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Splits `text` around every (case-insensitive) occurrence of `query` and wraps
 * the matching parts in a <mark> element. Returns an array of React nodes so the
 * highlighting is rendered safely without dangerouslySetInnerHTML.
 */
export function highlightMatches(text, query) {
  const trimmed = query.trim()
  if (!trimmed) return text

  // The capturing group keeps the delimiters (the matches) in the split result.
  const regex = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi')
  const needle = trimmed.toLowerCase()
  const parts = text.split(regex)

  return parts.map((part, index) =>
    part.toLowerCase() === needle ? (
      <mark key={index} className="highlight">
        {part}
      </mark>
    ) : (
      part
    ),
  )
}
