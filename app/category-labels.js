export const BEAUTY_AND_STYLE_LABEL = "Beauty & Style";
export const CELEBRITY_STYLE_LABEL = "Celebrity Style";
export const CELEBRITY_WEDDINGS_LABEL = "Celebrity Weddings";
export const FASHION_BUSINESS_LABEL = "Fashion Business";
export const YOUTH_CULTURE_LABEL = "Youth Culture";

export const subcategories = {
  "fashion/runway": { label: "Runway", description: "Runway shows, fashion weeks, and the collections they introduce." },
  "fashion/trends": { label: "Trends", description: "The colours, silhouettes, and materials shaping how people dress." },
  "fashion/designers": { label: "Designers", description: "The designers, collaborations, and collections behind the clothes." },
  "beauty-and-style/beauty": { label: "Beauty", description: "Makeup, skincare, hair, and nail trends and techniques." },
  "beauty-and-style/personal-style": { label: "Personal Style", description: "Outfit ideas, wardrobe essentials, and how people make trends their own." },
  "celebrity-style/red-carpet": { label: "Red Carpet", description: "Fashion and beauty from premieres, awards ceremonies, and galas." },
  "celebrity-style/weddings": { label: CELEBRITY_WEDDINGS_LABEL, description: "Celebrity weddings, bridal style, engagements, and ceremonies." },
  "fashion-business/retail": { label: "Retail", description: "Stores, distribution, ecommerce, and retail expansion across fashion and beauty." },
  "culture/art-and-entertainment": { label: "Art and Entertainment", description: "Exhibitions, film, television, music, theatre, and performance." },
  "culture/youth-culture": { label: YOUTH_CULTURE_LABEL, description: "The fashion, beauty, entertainment, and emerging creatives shaping youth culture." },
  "living/travel": { label: "Travel", description: "Destination guides and experiences worth seeking out." },
  "living/interiors": { label: "Interiors", description: "Home design, furnishings, and ideas for entertaining." },
  "living/food": { label: "Food", description: "Food culture, dining, and everyday eating habits." },
};

export function getCategoryLabel(category) {
  if (category === "beauty-and-style") return BEAUTY_AND_STYLE_LABEL;
  if (category === "celebrity-style") return CELEBRITY_STYLE_LABEL;
  if (category === "culture") return "Culture";
  if (category === "fashion") return "Fashion";
  if (category === "fashion-business") return FASHION_BUSINESS_LABEL;
  if (category === "living") return "Living";
  return subcategories[category]?.label ?? category;
}

export function getParentCategory(category) {
  return category.split("/").slice(0, -1).join("/");
}

export function getChildCategories(category) {
  return Object.keys(subcategories).filter((path) => getParentCategory(path) === category);
}
