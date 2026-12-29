import archive from "../data/archive-publication.json" with { type: "json" };

export const SITE_URL = "https://www.theglamgaze.com";
export const profilePublishedAt = "2026-10-09T11:12:30+05:30";
export const publisher = {
  "@type": "NewsMediaOrganization",
  "@id": SITE_URL + "/#organization",
  name: "Glam Gaze",
  legalName: process.env.GLAM_GAZE_PUBLISHER_LEGAL_NAME?.trim() || undefined,
  ownershipFundingInfo: SITE_URL + "/ownership-and-funding",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: SITE_URL + "/glam_gaze.png" },
  masthead: SITE_URL + "/our-team",
  verificationFactCheckingPolicy: SITE_URL + "/source-methodology",
  correctionsPolicy: SITE_URL + "/corrections-policy",
  ethicsPolicy: SITE_URL + "/editorial-policy",
  actionableFeedbackPolicy: SITE_URL + "/contact",
  email: "editorial@theglamgaze.com",
};

export function publicationTime(article) {
  return article.publishedAt ?? archive[article.slug] ?? article.date;
}

export function modificationTime(article) {
  return article.modifiedAt ?? publicationTime(article);
}

export function timeLabel(value) {
  return value.replace("T", " ").replace(/Z$/, " UTC").replace(/([+-]\d\d:\d\d)$/, " UTC$1");
}

export function recentNews(articles, now = Date.now()) {
  return articles
    .filter(article => {
      const time = publicationTime(article);
      const age = now - Date.parse(time);
      return time.includes("T") && age >= 0 && age <= 48 * 3600000;
    })
    .sort((a, b) => Date.parse(publicationTime(b)) - Date.parse(publicationTime(a)))
    .slice(0, 1000);
}

export const imageHeights = { "16x9": 675, "4x3": 900, "1x1": 1200 };

export function imageVariants(slug) {
  return Object.keys(imageHeights).map(ratio => SITE_URL + "/story-images/" + slug + "/" + ratio + ".webp");
}
