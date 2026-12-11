import { slugify } from "./slugify";

// Form rules shared by every draft editor (projects, posts).

type SlugInput = { previousTitle: string; title: string; slug: string };

/**
 * The address follows the title until the admin writes their own:
 * an empty address, or one made from the old title, is replaced.
 */
export function suggestSlug({ previousTitle, title, slug }: SlugInput): string {
  const followsTitle = slug === "" || slug === slugify(previousTitle);
  return followsTitle ? slugify(title) : slug;
}

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

function isSameValue(first: Json, second: Json): boolean {
  if (first === second) return true;
  if (typeof first !== "object" || typeof second !== "object" || !first || !second) return false;

  if (Array.isArray(first) || Array.isArray(second)) {
    if (!Array.isArray(first) || !Array.isArray(second) || first.length !== second.length) {
      return false;
    }
    return first.every((item, index) => isSameValue(item, second[index]));
  }

  const keys = Object.keys(first);
  if (keys.length !== Object.keys(second).length) return false;
  return keys.every((key) => key in second && isSameValue(first[key], second[key]));
}

/**
 * True when two contents hold the same values, whatever order their keys are in
 * (the API's answer may list them differently from the form). Tells whether
 * the form has unsaved changes.
 */
export function isSameContent<Content extends object>(first: Content, second: Content): boolean {
  return isSameValue(first as Json, second as Json);
}
