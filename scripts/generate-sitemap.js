const fs = require("fs");
const path = require("path");

const BASE_URL = "http://localhost:3000";

const postsDirectory = path.join(process.cwd(), "content");
const files = fs.readdirSync(postsDirectory);

const postUrls = files.map((file) => {
  const slug = file.replace(".mdx", "");
  return `<url><loc>${BASE_URL}/posts/${slug}</loc></url>`;
});

const pages = [
  `<url><loc>${BASE_URL}/</loc></url>`,
  `<url><loc>${BASE_URL}/blog</loc></url>`,
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.join("\n")}
${postUrls.join("\n")}
</urlset>`;

fs.writeFileSync(path.join(process.cwd(), "public/sitemap.xml"), sitemap);

console.log("Sitemap generated!");