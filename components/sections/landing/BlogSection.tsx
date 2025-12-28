"use client";

import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { useEffect } from "react";

import { blogs } from "@/assets/data/blog/blogs";

type Blog = {
  id: string | number;
  title: string;
  description: string;
  image: string | StaticImageData;
  tags?: string[];
  content?: string;
};

const typedBlogs = blogs as unknown as Blog[];

const Blogs = () => {
  useEffect(() => {
    window.scrollTo(0, 0); // scroll to top when component mounts
  }, []);

  return (
    <section
      id="blogs"
      className="px-6 py-10 w-full mx-auto bg-[#fbebcd] rounded-xl"
    >
      <h2 className="text-2xl font-bold mb-6 text-center text-[#dd8e27]">
        Latest Blogs
      </h2>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {typedBlogs.slice(0, 8).map((blog) => (
          <Link
            key={blog.id}
            href={`/blogs/${encodeURIComponent(blog.title)}/${blog.id}`}
            className="bg-white w-full cursor-pointer  rounded-xl shadow-md overflow-hidden hover:shadow-lg transition border border-[#dd8e27]/20"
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
              <span className="mt-3 inline-block text-[#dd8e27] font-medium hover:underline">
                Read More →
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* View More Button */}
      <div className="text-center mt-8">
        <Link
          href="/blogs"
          className="inline-flex px-6 py-2 bg-[#dd8e27] text-white rounded-lg hover:bg-[#c9791d] transition"
        >
          View More Blogs
        </Link>
      </div>
    </section>
  );
};

export default Blogs;
