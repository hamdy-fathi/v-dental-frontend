export const SERVICE_SLUGS = [
  "dental-implants",
  "veneers-hollywood-smile",
  "teeth-whitening",
  "orthodontics",
  "pediatric-dentistry",
  "root-canal-treatment",
  "dental-cleaning-checkup",
  "crowns-bridges",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];
