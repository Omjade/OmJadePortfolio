import Link from "next/link";
import Thumb, { type ThumbKind } from "./Thumb";
import { categories, type CategoryKey } from "@/content/taxonomy";
import type { Post } from "@/content/blog";

export const thumbOf: Record<CategoryKey, ThumbKind> = {
  "learn-ai": "learn",
  "ai-for-business": "biz",
  tools: "tools",
  tutorials: "tut",
  careers: "career",
  "build-in-public": "bip",
};
export const dotOf: Record<CategoryKey, string> = {
  "learn-ai": "#C8F542",
  "ai-for-business": "#0B2A20",
  tools: "#0E0E0E",
  tutorials: "#0E0E0E",
  careers: "#C8F542",
  "build-in-public": "#0E0E0E",
};

// One post card, as designed (design 23/24 .pc). Needs the page's design CSS (blog or post).
export default function PostCard({ post, feat }: { post: Pick<Post, "slug" | "url" | "title" | "description" | "category" | "readMinutes">; feat?: boolean }) {
  return (
    <Link href={post.url} className={`pc${feat ? " feat" : ""}`}>
      <Thumb kind={thumbOf[post.category]} slug={post.slug} />
      <div className="pc-b">
        <span className="pc-c">
          <i style={{ background: dotOf[post.category] }} />
          {categories[post.category].name}
        </span>
        <h3>{post.title}</h3>
        <p>{post.description}</p>
        <span className="pc-m">{post.readMinutes} min read</span>
      </div>
    </Link>
  );
}
