import { getAllPosts, getPostBySlug } from "../../lib/posts";
import { MDXRemote } from "next-mdx-remote";
import readingTime from "reading-time";
import Image from "next/image";
import Head from "next/head";
const components = {
  pre: (props) => <pre data-testid="code-block" {...props} />,

  img: (props) => (
    <Image
      src={props.src}
      alt={props.alt}
      width={800}
      height={400}
      data-testid="optimized-image"
    />
  ),
};

export default function Post({ post }) {
  const stats = readingTime(post.content);

  return (
    <>
<Head>
  <title>{post.frontmatter.title}</title>

  <meta
    name="description"
    content={post.frontmatter.excerpt}
  />

  <meta
    property="og:title"
    content={post.frontmatter.title}
  />

  <meta
    property="og:description"
    content={post.frontmatter.excerpt}
  />

  <meta
    name="twitter:card"
    content="summary_large_image"
  />
</Head>
    <article style={{ padding: "40px" }} data-testid="blog-post">
      <h1 data-testid="post-title">{post.frontmatter.title}</h1>

      <p data-testid="reading-time">{stats.text}</p>

      <div data-testid="post-content">
        <MDXRemote {...post.mdxSource} components={components} />
      </div>
    </article>
    </>
  );
}

export async function getStaticPaths() {
  const posts = getAllPosts();

  const paths = posts.map((post) => ({
    params: { slug: post.slug },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = await getPostBySlug(params.slug);

  return {
    props: { post },
  };
}