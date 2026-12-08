import ArticlePage, { generateMetadata as generateArticleMetadata } from "@/app/[category]/[slug]/page";

async function youthCultureParams(params) {
  return { ...(await params), category: "culture/youth-culture" };
}

export async function generateMetadata({ params }) {
  return generateArticleMetadata({ params: await youthCultureParams(params) });
}

export default async function YouthCultureArticlePage({ params }) {
  return <ArticlePage params={await youthCultureParams(params)} />;
}
