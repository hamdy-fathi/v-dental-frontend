import { serviceText } from "@/lib/services";
import { fetchServices } from "@/lib/services/data";
import Footer, { type HomeFooterProps } from "./Footer";

/** The site footer, with its treatment links from the admin (Services). */
export default async function SiteFooter(
  props: Omit<HomeFooterProps, "services">,
) {
  const services = (await fetchServices()).map((service) => ({
    slug: service.slug,
    name: {
      en: serviceText(service, "en").name,
      ar: serviceText(service, "ar").name,
    },
  }));
  return <Footer {...props} services={services} />;
}
