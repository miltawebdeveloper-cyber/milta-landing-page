/**
 * Prints a string from the content document as-is. [Bracketed placeholders] show as
 * plain text, in the same style as the words around them.
 */
export default function Text({ children }) {
  return <>{children}</>;
}
