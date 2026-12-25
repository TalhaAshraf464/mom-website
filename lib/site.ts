// Practice details shared by page metadata, structured data, robots.txt and the sitemap.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://saniaasif.org").replace(/\/$/, "");
export const absoluteUrl = (path: string) => `${siteUrl}${path}`;

export const practice = {
  name: "Sania Asif",
  brand: "Open Talk Counselling",
  jobTitle: "Clinical Psychologist",
  phone: "+923002025956",
  whatsapp: "https://wa.me/923002025956",
  instagram: "https://www.instagram.com/opentalkcounselling/",
  city: "Karachi",
  country: "PK",
  languages: ["Urdu", "English"],
  practisingSince: "2008",
};
