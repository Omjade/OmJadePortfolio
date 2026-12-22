import { live } from "@/lib/sections";
// The blog is reachable while it's being built locally or in previews, and on the live site once switched on.
export const blogOpen = () => live.blog || process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";
