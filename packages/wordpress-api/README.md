# WordPress API Package

Provide function to get posts from [The Standard](https://thestandard.co) WordPress and the [Wevis](https://wevis.info) posts API (`https://wevis.info/api/posts/`)

## Setup

Add `wordpress-api` in app's package.json dependecies

```json
"dependencies": {
  "wordpress-api": "*",
},
```

## Usage

Import and call the function

```ts
import {
  fetchTheStandardElectionPosts,
  fetchWeVisElectionPosts,
} from 'wordpress-api';

const theStandardPosts = await fetchTheStandardElectionPosts();
const weVisPosts = await fetchWeVisElectionPosts();
```

`fetchTheStandardElectionPosts` and `fetchWeVisElectionPosts` functions receive optional options object which can specify

- `limit` amount of latest posts
- `tag` additional tag to filter posts (The Standard only)

The function return `Promise<Post[]>`

```ts
export interface Post {
  id: number | string;
  title: string;
  image: string | null;
  date: string;
  link: string;
}

export async function fetchTheStandardElectionPosts({
  limit = 6,
  tag = '',
} = {}): Promise<Post[]>;

export async function fetchWeVisElectionPosts({ limit = 6 } = {}): Promise<
  Post[]
>;
```
