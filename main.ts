// Boost X entry 20261228: validate four quote posts and copy POSTS.json to output.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
const data = JSON.parse(readFileSync("POSTS.json", "utf8"));
if (!Array.isArray(data.posts) || data.posts.length !== 4) throw new Error("POSTS.json must list exactly four posts");
for (const p of data.posts) {
  if (typeof p !== "string" || !p.startsWith("https://x.com/yyxzzhope/status/")) throw new Error("post entry must be an X post address");
}
mkdirSync("/output", { recursive: true });
copyFileSync("POSTS.json", "/output/POSTS.json");
console.log("Boost X entry 20261228:", data.posts.join(" "));
