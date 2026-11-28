import { getCollection } from 'astro:content';

/** Published posts, newest first. Queried once per build; Writing stays hidden while this is empty. */
export const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
  (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
);
