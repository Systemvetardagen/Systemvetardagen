import { useTranslation } from "react-i18next";
import { Link, useParams, Navigate } from "react-router-dom";
import { FadeInSection } from "../components/layout";
import { Partners } from "@/components";
import { cn } from "@/lib/utils";

export interface BlogListItem {
  title: string;
  content: string;
}

export interface BlogParagraph {
  type: "text" | "link" | "list" | "heading";
  content?: string;
  bold?: boolean;
  italic?: boolean;
  href?: string;
  external?: boolean;
  ordered?: boolean;
  items?: BlogListItem[];
}

export interface BlogPostData {
  title: string;
  date: string;
  image?: string;
  imageCaption?: string;
  paragraphs: BlogParagraph[][];
}

interface BlogPosts {
  [key: string]: BlogPostData;
}

const BlogPage = () => {
  const { postId } = useParams<{ postId: string }>();
  const [t] = useTranslation("blog");
  const allPosts = t("posts", { returnObjects: true }) as BlogPosts;

  // Check if postId exists in the posts
  if (!postId || !allPosts[postId]) {
    return <Navigate to="/blog" replace />;
  }

  const post = allPosts[postId];

  if (!post || typeof post === "string" || !post.paragraphs) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto py-20">
          <div className="max-w-4xl mx-auto py-8 px-4">
            <div className="bg-red-100 dark:bg-red-900 rounded-lg p-6 text-red-800 dark:text-red-200">
              <p className="font-semibold">Error loading blog post</p>
              <p className="text-sm mt-2">
                Post ID:{" "}
                <code className="bg-red-200 dark:bg-red-800 px-2 py-1 rounded">
                  {postId}
                </code>
              </p>
              <p className="text-sm mt-1">
                Make sure the translation file is loaded and the post exists.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderParagraphContent = (paragraph: BlogParagraph[]) => {
    return paragraph.map((segment, index) => {
      if (segment.type === "heading") {
        return (
          <h3
            key={index}
            className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4"
          >
            {segment.content}
          </h3>
        );
      }

      if (segment.type === "list") {
        const ListTag = segment.ordered ? "ol" : "ul";
        return (
          <ListTag
            key={index}
            className={`space-y-3 my-4 ${
              segment.ordered
                ? "list-decimal list-inside"
                : "list-disc list-inside"
            }`}
          >
            {segment.items?.map((item, itemIndex) => (
              <li
                key={itemIndex}
                className="text-gray-700 dark:text-gray-300 leading-relaxed"
              >
                <strong className="font-semibold text-gray-900 dark:text-white">
                  {item.title}
                </strong>{" "}
                {item.content}
              </li>
            ))}
          </ListTag>
        );
      }

      if (segment.type === "link") {
        if (segment.external) {
          return (
            <a
              key={index}
              href={segment.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
            >
              {segment.content}
            </a>
          );
        }
        return (
          <a
            key={index}
            href={segment.href}
            className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            {segment.content}
          </a>
        );
      }
      return (
        <span
          key={index}
          className={cn(
            "whitespace-pre-line",
            segment.bold && "font-bold",
            segment.italic && "italic"
          )}
        >
          {segment.content}
        </span>
      );
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto py-20">
        <FadeInSection direction="fadeUp" immediate className="max-w-4xl mx-auto py-8">
          <article className="overflow-hidden p-8">
            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                className="rounded-lg w-full h-64 md:h-96 object-cover"
              />
            )}
            {post.image && post.imageCaption && (
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-right">
                {post.imageCaption}
              </p>
            )}
            <div className="mt-4">
              <header className="mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">
                <Link
                  to="/blog"
                  className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-4 text-sm"
                >
                  ← Back to Blog
                </Link>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-gray-900 dark:text-white">
                  {post.title}
                </h2>
                <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400">
                  <time className="text-sm">{post.date}</time>
                </div>
              </header>
              <div className="prose prose-lg dark:prose-invert max-w-none">
                {post.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed"
                  >
                    {renderParagraphContent(paragraph)}
                  </p>
                ))}
              </div>
            </div>
          </article>
        </FadeInSection>
      <Partners useCards />
      </div>
    </div>
  );
};

export default BlogPage;
