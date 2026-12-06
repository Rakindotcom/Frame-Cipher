import { Metadata } from "next";
import { BlogPageClient } from "@/components/blog/BlogPageClient";
import { getPublicBlogSummaries, getPublicCategories } from "@/lib/blog/publicBlogStorage";
import { isLegacyDemoPost, getMergedPostsFromStorage } from "@/lib/blog/getBlogPosts";
import { JsonLd } from "@/components/seo/JsonLd";
import { generatePageSchema } from "@/lib/seo/schema";
import { BASE_URL } from "@/lib/seo/site";

export const revalidate = 1800;

const description =
  "Proprietary frameworks, front-end architecture benchmarks, and conversion engineering from the FrameCipher senior strategy team.";

export const metadata: Metadata = {
  title: "Blog & Growth Playbooks | FrameCipher",
  description,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: "FrameCipher",
    title: "Blog & Growth Playbooks | FrameCipher",
    description,
    images: [
      {
        url: "/og-image.png",
        width: 512,
        height: 512,
        alt: "FrameCipher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Growth Playbooks | FrameCipher",
    description,
    images: ["/og-image.png"],
  },
};

export default async function BlogPage() {
  const [rawPosts, dbCategories] = await Promise.all([
    getPublicBlogSummaries().catch((error) => {
      console.error("Public Firestore blog summaries read failed:", error);
      return null;
    }),
    getPublicCategories().catch(() => []),
  ]);
  const detailedPosts = getMergedPostsFromStorage(rawPosts as any);
  const cleanPosts = detailedPosts
    .filter((p) => !isLegacyDemoPost(p))
    .map(({
      id, slug, title, excerpt, metaDescription, category, categories,
      author, authorRole, authorImage, featuredImage, publishDate,
      readTime, views, isFeatured, status, visibility, tags,
    }) => ({
      id, slug, title, excerpt, metaDescription, category, categories,
      author, authorRole, authorImage, featuredImage, publishDate,
      readTime, views, isFeatured, status, visibility, tags,
    }));

  const schema = generatePageSchema({
    pageType: "blog",
    data: {
      canonicalUrl: `${BASE_URL}/blog`,
      title: "Blog & Growth Playbooks | FrameCipher",
      description,
    },
  });

  return (
    <>
      <JsonLd data={schema} />
      <BlogPageClient
        initialPosts={cleanPosts}
        initialCategories={dbCategories}
        postsUnavailable={rawPosts === null}
      />
    </>
  );
}
