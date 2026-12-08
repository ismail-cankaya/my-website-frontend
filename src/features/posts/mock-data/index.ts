import type { Post } from "../types";
import { MOCK_BLOG_POSTS } from "./blog-posts";
import { MORE_MOCK_BLOG_POSTS } from "./more-blog-posts";
import { MOCK_NEWS_POSTS } from "./news-posts";

// Every sample post in one list. Only api.ts reads this.
export const MOCK_POSTS: Post[] = [...MOCK_BLOG_POSTS, ...MORE_MOCK_BLOG_POSTS, ...MOCK_NEWS_POSTS];
