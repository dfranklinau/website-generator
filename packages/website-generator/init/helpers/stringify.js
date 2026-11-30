/**
 * This helper is used in `partials/debug.hbs`. Common HTML characters are
 * converted to entities.
 *
 * @example 
 * // returns "{ \"a\": \"b\" }"
 * {{stringify { a: "b" }}}
 */
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

module.exports = function(value) {
  if (typeof value !== "object") {
    return value;
  }

  return JSON.stringify(value, null, 2).replace(/[&<>"']/g, char => entities[char]);
}
