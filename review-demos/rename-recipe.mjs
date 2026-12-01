/**
 * Isolated Code Review example; not imported by the application.
 * Rename only the recipe title. Preserve ingredients and the original object.
 */
export function renameRecipe(recipe, proposedTitle) {
  if (!recipe || typeof recipe !== 'object' || Array.isArray(recipe)) {
    throw new TypeError('A recipe object is required');
  }
  if (typeof proposedTitle !== 'string') {
    throw new TypeError('The title must be a string');
  }
  const title = proposedTitle.trim();
  if (!title) {
    throw new RangeError('The title must not be blank');
  }
  if (Array.from(title).length > 80) {
    throw new RangeError('The title must be at most 80 Unicode code points');
  }
  return { ...recipe, title };
}
