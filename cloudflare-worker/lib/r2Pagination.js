/**
 * @file cloudflare-worker/lib/r2Pagination.js
 * @description Paginação completa e fail-closed para listagens R2 usadas em reencrypt e inventários.
 * @exports listAllR2Objects
 */

export async function listAllR2Objects(bucket, { prefix = '', limit = 100 } = {}) {
  if (!bucket) return [];

  const objects = [];
  let cursor = '';
  let pages = 0;

  while (pages < 1000) {
    const listed = await bucket.list({
      prefix,
      limit,
      ...(cursor ? { cursor } : {}),
    });
    const pageObjects = Array.isArray(listed?.objects) ? listed.objects : [];
    objects.push(...pageObjects);
    pages += 1;

    if (!listed?.truncated) return objects;

    const nextCursor = typeof listed?.cursor === 'string' ? listed.cursor : '';
    if (!nextCursor) throw new Error('r2_pagination_cursor_missing');
    if (nextCursor === cursor) throw new Error('r2_pagination_cursor_stalled');
    cursor = nextCursor;
  }

  throw new Error('r2_pagination_limit_exceeded');
}
