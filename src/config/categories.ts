/**
 * Display labels for API category values. The API value is still used for
 * filtering and in the URL; this only changes what the user sees.
 * Categories without an override are title-cased automatically.
 */
const CATEGORY_LABEL_OVERRIDES: Record<string, string> = {
  jewelery: "Jewelry", // the API misspells it
};

function toTitleCase(value: string): string {
  return value.replace(/(^|\s)\S/g, (char) => char.toUpperCase());
}

export function getCategoryLabel(category: string): string {
  return CATEGORY_LABEL_OVERRIDES[category] ?? toTitleCase(category);
}
