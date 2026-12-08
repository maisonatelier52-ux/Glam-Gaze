import Category, { generateMetadata as generateCategoryMetadata } from "@/app/[category]/page";

const params = { category: "culture/youth-culture" };

export function generateMetadata() {
  return generateCategoryMetadata({ params });
}

export default function YouthCulturePage() {
  return <Category params={params} />;
}
