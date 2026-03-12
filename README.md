# Next.js Blog Platform

## Overview

This project is a high-performance, SEO-optimized blog platform built using **Next.js**.
It demonstrates **Static Site Generation (SSG)**, **dynamic routing with MDX**, **SEO optimization**, and **containerization with Docker**.

The blog content is stored as **local MDX files**, allowing Markdown with embedded JSX for flexible content creation.

---

# Features

* Static Site Generation (SSG) using Next.js
* Blog posts written in **MDX**
* Dynamic routing for blog posts
* SEO optimization using **next-seo**
* **Reading time estimation**
* **Syntax highlighted code blocks**
* **Image optimization using next/image**
* **RSS feed generation**
* **Sitemap generation**
* **Dark / Light theme toggle**
* **Custom 404 page**
* Fully **Docker containerized**

---

# Project Structure

```
nextjs-blog-platform
│
├── content/              # MDX blog posts
│
├── public/
│   ├── images/
│   ├── rss.xml
│   └── sitemap.xml
│
├── scripts/
│   ├── generate-rss.js
│   └── generate-sitemap.js
│
├── src/
│   ├── components/
│   │   └── ThemeToggle.js
│   │
│   ├── lib/
│   │   ├── posts.js
│   │   └── seo.js
│   │
│   ├── pages/
│   │   ├── index.js
│   │   ├── 404.js
│   │   ├── blog/
│   │   │   └── index.js
│   │   └── posts/
│   │       └── [slug].js
│   │
│   └── styles/
│       └── globals.css
│
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── package.json
└── README.md
```

---

# Installation (Local Development)

```bash
git clone <repository-url>

cd nextjs-blog-platform

npm install

npm run dev
```

Open:

```
http://localhost:3000
```

---

# Running with Docker

Build and run the container:

```bash
docker-compose up --build
```

Open the application in your browser:

http://localhost:8080

Note:
The Next.js application runs on port 3000 inside the container,
but Docker maps it to port 8080 on the host machine.

---

# Environment Variables

Example file:

`.env.example`

```
PORT=3000
BASE_URL=http://localhost:3000
NODE_ENV=production
```

---

# Application Routes

Homepage  
http://localhost:8080/

Blog Listing Page  
http://localhost:8080/blog

Individual Blog Post  
http://localhost:8080/posts/post1

Sitemap  
http://localhost:8080/sitemap.xml

RSS Feed  
http://localhost:8080/rss.xml

---

# SEO Features

Each blog post includes:

* Meta title
* Meta description
* OpenGraph tags
* Twitter card tags

---

# Generated Files

During build:

```
public/sitemap.xml
public/rss.xml
```

are automatically generated.

---

# Theme Toggle

The application includes a **light/dark mode toggle**.

The toggle modifies the theme by updating:

```
data-theme="dark"
```

on the HTML element.

---

# Testing Attributes

To support automated testing, key UI elements include
`data-testid` attributes such as:

data-testid="post-list"  
data-testid="post-card-<slug>"  
data-testid="read-more-<slug>"  
data-testid="blog-post"  
data-testid="post-title"  
data-testid="post-content"  
data-testid="reading-time"  
data-testid="theme-toggle"  
data-testid="not-found-message"

---

# Custom 404 Page

The application includes a custom **404 Not Found page**.

If a user navigates to a route that does not exist, the application displays
a friendly message with the element:

data-testid="not-found-message"

Example test URL:

http://localhost:8080/random-page

---

# Conclusion

This project demonstrates how to build a modern **SEO-optimized blog platform** using Next.js.  
By combining **Static Site Generation (SSG)**, **MDX-based content**, and **Docker containerization**, the application achieves fast performance, scalability, and easy deployment.

The project implements essential features for a production-style blog, including dynamic routing, optimized images, sitemap and RSS feed generation, SEO meta tags, and a dark/light theme toggle.  
Overall, this platform showcases modern web development practices for building high-performance, content-driven websites.