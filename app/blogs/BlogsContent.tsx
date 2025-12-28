"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { blogs } from "@/assets/data/blog/blogs";

const BlogsContent = () => {
  const router = useRouter();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  // Search and tag state
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("");

  // Fixed tags list (provided)
  const allTags = useMemo(
    () => [
      "Customer Insights",
      "Engagement",
      "Expert Insights",
      "Memberships",
      "Product – MRP",
      "Restaurant Marketing",
      "Restaurant Tech",
      "Retention / Loyalty",
    ],
    []
  );

  // Filter blogs by search query and active tag (tag comes from blog.tags)
  const filteredBlogs = useMemo(() => {
    return blogs.filter(b => {
      const text = `${b.title} ${b.description}`.toLowerCase();
      const matchesQuery = query.trim() === "" ? true : text.includes(query.toLowerCase());
      const matchesTag =
        activeTag.trim() === ""
          ? true
          : (b.tags || []).some(t => t.toLowerCase() === activeTag.toLowerCase());
      return matchesQuery && matchesTag;
    });
  }, [query, activeTag]);

  // Build SEO-friendly title and description
  const truncate = (s: string, n: number) =>
    s.length > n ? s.slice(0, n - 1) + "…" : s;
  const brand = "MRP Shop";
  const baseTitle = "Restaurant Marketing, Loyalty & WhatsApp Tips Blog";

  let seoTitle = `${baseTitle} | ${brand}`; // default
  if (activeTag.trim() || query.trim()) {
    const parts = [];
    if (activeTag.trim()) parts.push(`${activeTag} Articles`);
    if (query.trim()) parts.push(`Results for "${query}"`);
    const dynamic = parts.join(" – ");
    seoTitle = `${dynamic} | ${brand} Blog`;
  }
  // Keep title around 60–65 chars
  seoTitle = truncate(seoTitle, 64);

  let seoDescription =
    "Read expert articles on restaurant marketing, loyalty programs, WhatsApp promotions, and small business growth from MRP Shop.";
  if (activeTag.trim() || query.trim()) {
    const tagPart = activeTag.trim() ? `${activeTag} ` : "";
    const queryPart = query.trim() ? ` for \"${query}\"` : "";
    seoDescription = `Discover ${filteredBlogs.length} ${tagPart}blog post(s)${queryPart}. Learn restaurant marketing, loyalty, and WhatsApp growth with MRP Shop.`;
  }
  // Keep meta description <= ~160 chars
  seoDescription = truncate(seoDescription, 158);

  useEffect(() => {
    document.title = seoTitle;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", seoDescription);
  }, [seoTitle, seoDescription]);

  return (
    <div className="px-4 py-6">
      {/* SEO-Optimized H1 for Blog Page */}
      <h1 className="sr-only">Restaurant Marketing, Loyalty & WhatsApp Tips Blog | MRP Shop</h1>

      {/* Page Header - Restaurant Marketing Tips & Strategies */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Restaurant Marketing Tips & Strategies
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Read expert articles on restaurant marketing, loyalty programs, WhatsApp promotions, and small business growth from MRP Shop. Learn proven strategies to boost your business.
        </p>
      </div>

      <div className="flex mb-2">
        <div className="w-full sm:w-2/3 lg:w-1/2">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search restaurant marketing tips..."
              className="w-full rounded-full border border-gray-300 pl-4 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#dd8e27]/40"
            />
          </div>
        </div>
      </div>

      <div className="mb-4 w-full">
        <div className="flex flex-wrap gap-2 w-full">
          <button
            type="button"
            onClick={() => setActiveTag("")}
            className={`px-3 py-1 rounded-full text-sm border transition ${
              activeTag.trim() === ""
                ? "bg-[#dd8e27] text-white border-[#dd8e27]"
                : "bg-white text-gray-700 border-gray-300 hover:border-[#dd8e27] hover:text-[#dd8e27]"
            }`}
          >
            All Topics
          </button>
          {allTags.map((tag) => {
            const selected = activeTag.toLowerCase() === tag.toLowerCase();
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(selected ? "" : tag)}
                className={`px-3 py-1 rounded-full text-sm border transition ${
                  selected
                    ? "bg-[#dd8e27] text-white border-[#dd8e27]"
                    : "bg-white text-gray-700 border-gray-300 hover:border-[#dd8e27] hover:text-[#dd8e27]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Blog Grid - Restaurant Marketing Articles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredBlogs.map((blog) => (
          <div
            key={blog.id}
            onClick={() =>
              router.push(`/blogs/${blog.id}`)
            }
            className="bg-white max-w-sm cursor-pointer w-full rounded-xl shadow-md overflow-hidden hover:shadow-lg transition border border-[#dd8e27]/20"
          >
            <div className="relative w-full aspect-3/2">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 text-[#dd8e27]">
                {blog.title}
              </h3>
              <p className="text-gray-700 text-sm line-clamp-2">
                {blog.description}
              </p>
              <button
                className="mt-3 text-[#dd8e27] font-medium hover:underline"
              >
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No Results Message */}
      {filteredBlogs.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
          <p className="text-gray-600">Try adjusting your search or browse all restaurant marketing topics.</p>
        </div>
      )}
    </div>
  );
};

export default BlogsContent;
