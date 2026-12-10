import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import {
  getAllArticleSlugs,
  getArticleBySlug,
  getArticlesByCluster,
} from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = true;

export async function generateStaticParams() {
  // Pre-render up to 200 at build time or all when <= 1600; Next 16 handles 1600 JSONs fast,
  // and dynamicParams=true guarantees any new slug works seamlessly.
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/${article.slug}/`,
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/${article.slug}/`,
      title: article.title,
      description: article.metaDescription,
      ...(article.type === "transactional" && article.imagePath
        ? { images: [{ url: `${SITE_URL}${article.imagePath}` }] }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const clusterArticles = getArticlesByCluster(article.cluster).filter(
    (a) => a.slug !== article.slug
  );
  const targetParent = article.targetTransactionalSlug
    ? getArticleBySlug(article.targetTransactionalSlug)
    : null;

  const related = [
    ...(targetParent && targetParent.slug !== article.slug ? [targetParent] : []),
    ...clusterArticles.filter((a) => a.slug !== targetParent?.slug).slice(0, 3),
  ];

  return <ArticleLayout article={article} relatedArticles={related} />;
}
