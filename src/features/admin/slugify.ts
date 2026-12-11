const MAX_SLUG_LENGTH = 200;

// Turkish letters have no plain-ASCII form the browser can guess, so they are
// replaced by hand first ("ı" → "i", "İ" → "i", "ş" → "s", ...).
const TURKISH_LETTERS: Record<string, string> = {
  ç: "c",
  Ç: "c",
  ğ: "g",
  Ğ: "g",
  ı: "i",
  İ: "i",
  ö: "o",
  Ö: "o",
  ş: "s",
  Ş: "s",
  ü: "u",
  Ü: "u",
};

function replaceTurkishLetters(text: string): string {
  return text.replace(/[çÇğĞıİöÖşŞüÜ]/g, (letter) => TURKISH_LETTERS[letter]);
}

/**
 * A web address part from a title: "Görev Takibi" → "gorev-takibi".
 * The result matches the API's slug pattern (^[a-z0-9]+(-[a-z0-9]+)*$) or is empty.
 */
export function slugify(text: string): string {
  const words = replaceTurkishLetters(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return words.slice(0, MAX_SLUG_LENGTH).replace(/-+$/, "");
}
