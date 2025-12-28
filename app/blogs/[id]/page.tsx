import { blogs } from "@/assets/data/blog/blogs";
import Link from "next/link";

type PageProps = {
  params: {
    id: string;
  };
};

export default function BlogDetailPage({ params }: PageProps) {
  const id = Number(params.id);
  const blog = blogs.find((b) => b.id === id);

  if (!blog) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Blog not found</h1>
        <p className="mt-2 text-sm text-gray-600">We couldn't find the blog you're looking for.</p>
        <Link
          href="/blogs"
          className="mt-6 inline-block text-sm font-semibold text-[#dd8e27] hover:underline"
        >
          Back to Blogs
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link href="/blogs" className="text-sm font-semibold text-[#dd8e27] hover:underline">
          ← Back to Blogs
        </Link>
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{blog.title}</h1>
      <p className="mt-3 text-base text-gray-700">{blog.description}</p>

      {Array.isArray(blog.tags) && blog.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4 mb-8">
          {blog.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <article 
        className="prose prose-lg prose-zinc mt-8 max-w-none"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </main>
  );
}
