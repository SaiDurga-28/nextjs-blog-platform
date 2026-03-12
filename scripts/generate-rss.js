const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const BASE_URL = "http://localhost:3000";

const postsDirectory = path.join(process.cwd(), "content");
const files = fs.readdirSync(postsDirectory);

const items = files.map((file) => {
  const slug = file.replace(".mdx", "");

  const fullPath = path.join(postsDirectory, file);
  const fileContents = fs.readFileSync(fullPath, "utf8");

  const { data } = matter(fileContents);

  return `
    <item>
      <title>${data.title}</title>
      <link>${BASE_URL}/posts/${slug}</link>
      <description>${data.excerpt}</description>
      <pubDate>${new Date(data.date).toUTCString()}</pubDate>
    </item>
  `;
});

const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
<title>NextJS Blog</title>
<link>${BASE_URL}</link>
<description>Next.js Blog Platform</description>
${items.join("\n")}
</channel>
</rss>
`;

fs.writeFileSync(path.join(process.cwd(), "public/rss.xml"), rss);

console.log("RSS feed generated!");