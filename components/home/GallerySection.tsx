import { galleryAreas, GALLERY_UI, type GalleryData } from "@/lib/gallery";
import { optimizedImage } from "@/lib/images";
import type { Language } from "@/lib/unified-data";
import GalleryGrid, { type GridPhoto } from "./GalleryGrid";

type GallerySectionProps = {
  gallery: GalleryData | null;
  language: Language;
};

/** "Inside the clinic" photos on the homepage; edited in the admin under Section Gallery. */
export default function GallerySection({ gallery, language }: GallerySectionProps) {
  if (!gallery || gallery.photos.length === 0) return null;
  const ui = GALLERY_UI[language];

  const photos: GridPhoto[] = gallery.photos.map((photo) => ({
    caption: photo.caption,
    area: photo.area,
    branch: photo.branch,
    // Tiles are at most half the container wide on desktop and ~80% of the screen on phones.
    tile: optimizedImage(photo.src, "(min-width: 1280px) 600px, (min-width: 768px) 50vw, 80vw"),
    full: optimizedImage(photo.src, "(min-width: 1024px) 80vw, 100vw"),
  }));

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-white py-12 md:py-16">
      <div className="container">
        <div className="flex flex-col gap-5 md:gap-8">
          <GalleryGrid
            heading={
              <div className="max-w-xl text-center md:text-start">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#5f724f] rtl:tracking-normal">
                  {gallery.eyebrow}
                </p>
                <h2
                  id="gallery-title"
                  className="mb-0 mt-2 text-3xl font-semibold text-[#2F3C2B] sm:text-4xl"
                >
                  {gallery.title}
                </h2>
                <p className="mb-0 mt-3 text-base text-[#6C7A65]">{gallery.subtitle}</p>
              </div>
            }
            photos={photos}
            areas={galleryAreas(gallery.photos).map((area) => ({ id: area, label: ui.areas[area] }))}
            ui={{
              all: ui.all,
              filterLabel: ui.filterLabel,
              open: ui.open,
              more: ui.more,
              close: ui.close,
              previous: ui.previous,
              next: ui.next,
              photoOf: ui.photoOf,
              swipeHint: ui.swipeHint,
              areas: ui.areas,
            }}
            rtl={language === "ar"}
          />
        </div>
      </div>
    </section>
  );
}
