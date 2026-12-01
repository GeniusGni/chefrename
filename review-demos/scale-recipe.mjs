/**
 * Isolated Code Review example; not imported by the application.
 * Scale ingredient quantities without changing the source recipe.
 * Example: 200 g for 4 servings becomes 100 g for 2 servings.
 */
export function scaleRecipe(recipe, targetServings) {
  if (!recipe || typeof recipe !== 'object') {
    throw new TypeError('A recipe object is required');
  }
  if (!Number.isFinite(recipe.servings) || recipe.servings <= 0) {
    throw new RangeError('Original servings must be positive and finite');
  }
  if (!Number.isFinite(targetServings) || targetServings <= 0) {
    throw new RangeError('Target servings must be positive and finite');
  }
  if (!Array.isArray(recipe.ingredients)) {
    throw new TypeError('Ingredients must be an array');
  }
  const ratio = targetServings / recipe.servings;
  const ingredients = recipe.ingredients.map((ingredient) => {
    if (!ingredient || !Number.isFinite(ingredient.quantity) || ingredient.quantity < 0) {
      throw new RangeError('Ingredient quantity must be nonnegative and finite');
    }
    const quantity = ingredient.quantity * ratio;
    if (!Number.isFinite(quantity)) {
      throw new RangeError('Scaled quantity exceeds the supported numeric range');
    }
    return { ...ingredient, quantity };
  });
  return { ...recipe, servings: targetServings, ingredients };
}
