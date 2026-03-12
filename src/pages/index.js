import { getAllPosts } from "../lib/posts";
import ThemeToggle from "../components/ThemeToggle";
export default function Home({ posts }) {
  return (
    <div style={{ padding: "40px" }}>
      <h1>My Blog</h1>
      <ThemeToggle />
      <div data-testid="post-list">
        {posts.map((post) => (
          <div
            key={post.slug}
            data-testid={`post-card-${post.slug}`}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              marginBottom: "20px",
            }}
          >
            <h2>{post.title}</h2>

            <p>{post.excerpt}</p>

            <a
              href={`/posts/${post.slug}`}
              data-testid={`read-more-${post.slug}`}
            >
              Read More
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const posts = getAllPosts();

  return {
    props: { posts },
  };
}