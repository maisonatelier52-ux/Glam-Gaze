import ArticlePage, { generateMetadata as generateArticleMetadata } from "@/app/[category]/[slug]/page";

async function weddingParams(params) {
  return { ...(await params), category: "celebrity-style/weddings" };
}

export async function generateMetadata({ params }) {
  return generateArticleMetadata({ params: await weddingParams(params) });
}

export default async function WeddingArticlePage({ params }) {
  return <ArticlePage params={await weddingParams(params)} />;
}
