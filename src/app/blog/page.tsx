import type { Metadata } from "next";
import NepaliDateBlogSection from "@/components/section/nepalidate-blog-section";

export const metadata: Metadata = {
  title: "NepaliDate.Today Blog | Puspa Shukla",
  description:
    "Three practical reviews of NepaliDate.Today covering today's Nepali date, BS–AD conversion, and calendar transparency.",
  alternates: { canonical: "https://www.puspashukla.com.np/blog" },
  authors: [{ name: "Puspa Shukla" }],
  openGraph: {
    type: "website",
    title: "NepaliDate.Today Blog | Puspa Shukla",
    description:
      "Thoughtful reviews of NepaliDate.Today's date, converter, and calendar experience.",
    url: "https://www.puspashukla.com.np/blog",
    siteName: "Puspa Shukla",
  },
};

export default function BlogPage() {
  return (
    <main className="story-page blog-page-shell mx-auto w-full max-w-none px-4 pb-24 pt-0 sm:px-8 lg:px-12">
      <NepaliDateBlogSection />
    </main>
  );
}
