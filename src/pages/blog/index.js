import { getAllPosts } from "../../lib/posts";
import Link from "next/link";

export default function Blog({ posts }) {
  return (
    <div style={{ padding: "40px" }}>
      <h1>All Blog Posts</h1>

      <div data-testid="post-list">
        {posts.map((post) => (
          <div key={post.slug} data-testid={`post-card-${post.slug}`}>
            <h2>{post.title}</h2>

            <p>{post.excerpt}</p>

            <Link
              href={`/posts/${post.slug}`}
              data-testid={`read-more-${post.slug}`}
            >
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const posts = getAllPosts();

  return {
    props: {
      posts,
    },
  };
}