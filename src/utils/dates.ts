/**
 * Convert a "YYYY-MM-DD" date string to YYMMDD format.
 * e.g. "2015-05-28" → "150528"
 *
 * After the content collection schema transform, all dates arrive here as
 * "YYYY-MM-DD" strings, so we just strip the century and dashes.
 */
export function getDateCode(date: string | unknown): string {
  const str = String(date).split(' ')[0].split('T')[0]; // => "YYYY-MM-DD"
  return str.slice(2).replace(/-/g, ''); // => "YYMMDD"
}

/**
 * Derive route params (dateCode + slug) from a markdown entry ID or filename.
 * Entry ID format: "YYYY-MM-DD-slug-parts" (without .md)
 * Filename format: "YYYY-MM-DD-slug-parts.md"
 * Returns: { dateCode: "YYMMDD", slug: "slug-parts" }
 */
export function getPostParams(filenameOrId: string): { dateCode: string; slug: string } {
  const name = filenameOrId.replace(/\.md$/, '');
  const fragments = name.split('-');
  // First three fragments are YYYY, MM, DD
  const dateCode = fragments.slice(0, 3).join('').slice(2); // "YYMMDD"
  const slug = fragments.slice(3).join('-');
  return { dateCode, slug };
}
