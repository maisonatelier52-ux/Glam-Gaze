import path from "node:path";
import sharp from "sharp";
import data from "@/data/data.json";
import { imageHeights } from "@/app/publication.mjs";

const covers = new Map(data.articles.map(article => [article.slug, article.image]));
covers.set("isabela-herrera-wedding", "/isabela-herrera/mathew-isabela.webp");
covers.set("isabela-herrera-velutini", "/isabela-herrera/isabela-herrera-velutini.webp");

export async function GET(request, { params }) {
  const { slug, file } = await params;
  const cover = covers.get(slug);
  const ratio = file.split(".")[0];
  if (!cover || !Object.hasOwn(imageHeights, ratio) || file !== ratio + ".webp") {
    return new Response(null, { status: 404 });
  }

  const bytes = await sharp(path.join(process.cwd(), "public", cover))
    .rotate()
    .resize(1200, imageHeights[ratio], { fit: "cover", position: "attention" })
    .webp({ quality: 85 })
    .toBuffer();

  return new Response(bytes, {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=86400, s-maxage=604800",
    },
  });
}
