import fs from "node:fs";
import path from "node:path";

export type ArticleType = "informational" | "transactional";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ProductReviewItem {
  name: string;
  badge: string;
  throwRatio: string;
  lumens: string;
  resolution: string;
  bestFor: string;
  summary: string;
  pros: string[];
  cons: string[];
  amazonQueryUS: string;
  amazonQueryES: string;
}

export interface ArticleData {
  id: string;
  type: ArticleType;
  cluster: string;
  slug: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  directAnswer?: string;
  targetTransactionalSlug: string;
  relatedSlugs?: string[];
  amazonProductFocus: string;
  requiresImage: boolean;
  imagePath?: string | null;
  imageAlt?: string | null;
  imageWidth?: number;
  imageHeight?: number;
  publishedAt: string;
  updatedAt: string;
  wordCount: number;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    table?: {
      headers: string[];
      rows: string[][];
    };
  }>;
  products?: ProductReviewItem[];
  buyingGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

let cachedIndex: ArticleData[] | null = null;

export function getAllArticles(): ArticleData[] {
  if (cachedIndex && process.env.NODE_ENV === "production") {
    return cachedIndex;
  }
  if (!fs.existsSync(ARTICLES_DIR)) {
    return [];
  }
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  const list: ArticleData[] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
      const parsed = JSON.parse(raw) as ArticleData;
      list.push(parsed);
    } catch {
      // skip malformed
    }
  }
  list.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  if (process.env.NODE_ENV === "production") {
    cachedIndex = list;
  }
  return list;
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

export function getAllArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}

export function getArticlesByCluster(clusterId: string): ArticleData[] {
  return getAllArticles().filter((a) => a.cluster === clusterId);
}

export function getArticlesByType(type: ArticleType): ArticleData[] {
  return getAllArticles().filter((a) => a.type === type);
}
