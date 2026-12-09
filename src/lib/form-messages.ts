/**
 * The message zod 3 produced when a string was longer than its `.max()`. zod 4 words
 * its built-in messages differently, so the form schemas pass this one explicitly and
 * read exactly as they did before the upgrade. To reword it, change it here and every
 * form follows.
 */
export function tooLongMessage(max: number): string {
  return `String must contain at most ${max} character(s)`;
}
