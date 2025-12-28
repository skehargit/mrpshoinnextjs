import BlogsContent from "./BlogsContent";

export const revalidate = 3600; // ISR every hour

export default function BlogsPage() {
  return <BlogsContent />;
}
