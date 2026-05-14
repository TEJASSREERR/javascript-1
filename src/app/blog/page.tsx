import PageHeader from "@/components/PageHeader";
import Link from "next/link";

export const metadata = {
  title: "Blog — NextApp TS",
  description: "Insights, tutorials, and news from our team",
};

const posts = [
  {
    slug: "nextjs-app-router-guide",
    title: "Complete Guide to Next.js App Router",
    excerpt: "Everything you need to know about App Router, layouts, server components, and data fetching patterns.",
    category: "Tutorial",
    date: "May 10, 2025",
    readTime: "8 min read",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    slug: "typescript-best-practices",
    title: "TypeScript Best Practices in 2025",
    excerpt: "How to write clean, maintainable TypeScript with modern patterns including satisfies, const assertions, and more.",
    category: "TypeScript",
    date: "May 5, 2025",
    readTime: "6 min read",
    color: "bg-blue-100 text-blue-700",
  },
  {
    slug: "tailwind-v4-features",
    title: "What's New in Tailwind CSS v4",
    excerpt: "A deep dive into Tailwind v4's new features including CSS-first configuration, design tokens, and performance.",
    category: "CSS",
    date: "April 28, 2025",
    readTime: "5 min read",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    slug: "react-server-components",
    title: "React Server Components Explained",
    excerpt: "Understanding when and how to use React Server Components for better performance and DX.",
    category: "React",
    date: "April 20, 2025",
    readTime: "7 min read",
    color: "bg-purple-100 text-purple-700",
  },
  {
    slug: "src-directory-nextjs",
    title: "Using the src/ Directory in Next.js",
    excerpt: "Why organizing your Next.js project with a src/ directory leads to cleaner, more scalable codebases.",
    category: "Architecture",
    date: "April 15, 2025",
    readTime: "4 min read",
    color: "bg-green-100 text-green-700",
  },
  {
    slug: "deploying-nextjs-vercel",
    title: "Deploying Next.js Apps to Vercel",
    excerpt: "A step-by-step guide to deploying, configuring environment variables, and setting up preview deployments.",
    category: "DevOps",
    date: "April 8, 2025",
    readTime: "5 min read",
    color: "bg-orange-100 text-orange-700",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Our Blog"
        subtitle="Insights, tutorials, and updates from the team."
        breadcrumb="Articles & Guides"
      />

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              >
                {/* Card top color bar */}
                <div className={`h-2 ${post.color.split(" ")[0].replace("100", "500")}`} />
                <div className="p-7">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${post.color}`}>
                      {post.category}
                    </span>
                    <span className="text-gray-400 text-xs">{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{post.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-xs">{post.date}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-indigo-600 text-sm font-medium hover:underline"
                    >
                      Read more →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
