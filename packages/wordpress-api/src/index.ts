import { createPostsFetcher, Post, SiteConfig } from './api';

const theStandardConfig: SiteConfig = {
  apiRoot: 'https://thestandard.co/wp-json/wp/v2',
  electionTagId: 47793, // https://thestandard.co/wp-json/wp/v2/tags?slug=bkkelection2022,
  mediaTargetSize: 'newsthumb-small',
};

const WEVIS_ELECTION_TAG = 'เลือกตั้ง-กทม';

export { Post };

export const fetchTheStandardElectionPosts =
  createPostsFetcher(theStandardConfig);

export const fetchWeVisElectionPosts = async ({
  limit = 6,
} = {}): Promise<Post[]> => {
  const res = await fetch(
    `https://wevis.info/api/posts/?${new URLSearchParams({
      tag: WEVIS_ELECTION_TAG,
      limit: `${limit}`,
    })}`
  );
  if (!res.ok) throw new Error(`wevis.info posts: ${res.status}`);

  const posts: Post[] = await res.json();

  return posts.map(({ id, title, link, date, image }) => ({
    id,
    // ui-post-card renders title as HTML, so escape wevis.info's plain-text titles
    title: title
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;'),
    link,
    date: new Date(date).toLocaleDateString('th-TH', { dateStyle: 'long' }),
    image,
  }));
};
