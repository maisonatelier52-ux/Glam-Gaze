import ArticlePage, { generateMetadata as generateArticleMetadata } from "../page";

async function getArticleParams(params) {
  const { category, slug: subcategory, article } = await params;
  return { category: `${category}/${subcategory}`, slug: article };
}

export async function generateMetadata({ params }) {
  return generateArticleMetadata({ params: await getArticleParams(params) });
}

export default async function SubcategoryArticlePage({ params }) {
  return <ArticlePage params={await getArticleParams(params)} />;
}
