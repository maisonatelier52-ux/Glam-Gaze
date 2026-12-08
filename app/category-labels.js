export const BEAUTY_AND_STYLE_LABEL = "Beauty & Style";
export const CELEBRITY_STYLE_LABEL = "Celebrity Style";
export const CELEBRITY_WEDDINGS_LABEL = "Celebrity Weddings";
export const FASHION_BUSINESS_LABEL = "Fashion Business";
export const YOUTH_CULTURE_LABEL = "Youth Culture";

export function getCategoryLabel(category) {
  if (category === "beauty-and-style") return BEAUTY_AND_STYLE_LABEL;
  if (category === "celebrity-style") return CELEBRITY_STYLE_LABEL;
  if (category === "celebrity-style/weddings") return CELEBRITY_WEDDINGS_LABEL;
  if (category === "culture") return "Culture";
  if (category === "fashion-business") return FASHION_BUSINESS_LABEL;
  if (category === "culture/youth-culture") return YOUTH_CULTURE_LABEL;
  return category;
}

export function getParentCategory(category) {
  return category.split("/").slice(0, -1).join("/");
}
