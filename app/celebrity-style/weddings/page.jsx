import Category, { generateMetadata as generateCategoryMetadata } from "@/app/[category]/page";

const params = { category: "celebrity-style/weddings" };

export function generateMetadata() {
  return generateCategoryMetadata({ params });
}

export default function WeddingsPage() {
  return <Category params={params} />;
}
