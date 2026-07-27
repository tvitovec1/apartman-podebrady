"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/icons";

type Dictionary = ReturnType<typeof import("@/lib/i18n").getDictionary>;

const categoryMedia: Array<{
  id: string;
  icon: IconName;
  coverImage: string;
  objectPosition: string;
  images: string[];
}> = [
  {
    id: "cafes",
    icon: "coffee",
    coverImage: "/images/podebrady/cafes/cafe-interior.webp",
    objectPosition: "48% center",
    images: [
      "/images/podebrady/cafes/cafe-interior.webp",
      "/images/podebrady/cafes/garden-terrace.webp",
      "/images/podebrady/cafes/dinner-table.webp",
      "/images/podebrady/cafes/brunch-spread.webp",
    ],
  },
  {
    id: "elbe",
    icon: "river",
    coverImage: "/images/podebrady/elbe/river-promenade.webp",
    objectPosition: "55% center",
    images: [
      "/images/podebrady/elbe/river-promenade.webp",
      "/images/podebrady/elbe/river-cruise.webp",
      "/images/podebrady/elbe/castle-river.webp",
    ],
  },
  {
    id: "park",
    icon: "leaf",
    coverImage: "/images/podebrady/park/spa-gardens.webp",
    objectPosition: "62% center",
    images: [
      "/images/podebrady/park/spa-gardens.webp",
      "/images/podebrady/park/spring-pavilion.webp",
      "/images/podebrady/park/wooden-colonnade.webp",
      "/images/podebrady/park/sculpture-garden.webp",
    ],
  },
  {
    id: "evening",
    icon: "moon",
    coverImage: "/images/podebrady/evening/castle-evening.webp",
    objectPosition: "50% center",
    images: [
      "/images/podebrady/evening/castle-evening.webp",
      "/images/podebrady/evening/fountain-night.webp",
    ],
  },
];

export function DiscoverPodebrady({ d }: { d: Dictionary }) {
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeMedia = activeCategory === null ? null : categoryMedia[activeCategory];
  const activeCopy = activeCategory === null ? null : d.discover.categories[activeCategory];

  const closeGallery = useCallback(() => {
    const triggerIndex = activeCategory;
    setActiveCategory(null);
    if (triggerIndex !== null) {
      requestAnimationFrame(() => triggerRefs.current[triggerIndex]?.focus());
    }
  }, [activeCategory]);

  const move = useCallback((direction: 1 | -1) => {
    if (!activeMedia) return;
    setActiveImage((current) => (current + direction + activeMedia.images.length) % activeMedia.images.length);
  }, [activeMedia]);

  useEffect(() => {
    if (activeCategory === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLButtonElement>(".discover-lightbox-close")?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])"));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCategory, closeGallery, move]);

  const openGallery = (index: number) => {
    setActiveImage(0);
    setActiveCategory(index);
  };

  return (
    <section className="section discover-section" id="discover" aria-labelledby="discover-title">
      <div className="shell">
        <div className="discover-feature">
          <header className="discover-intro">
            <p className="eyebrow">{d.discover.eyebrow}</p>
            <h2 id="discover-title">{d.discover.title}</h2>
            <span aria-hidden="true" />
            <p>{d.discover.text}</p>
          </header>

          <figure className="discover-hero-card">
            <Image
              src="/images/podebrady/colonade/colonade-pavilion.webp"
              alt={d.discover.featured.alt}
              fill
              sizes="(max-width: 900px) 100vw, 62vw"
            />
            <figcaption>
              <span className="discover-icon" aria-hidden="true"><Icon name="pavilion" size={30} /></span>
              <div>
                <h3>{d.discover.featured.title}</h3>
                <p>{d.discover.featured.description}</p>
              </div>
            </figcaption>
          </figure>
        </div>

        <div className="discover-grid">
          {categoryMedia.map((category, index) => {
            const copy = d.discover.categories[index];
            return (
              <button
                className="discover-card"
                key={category.id}
                type="button"
                onClick={() => openGallery(index)}
                ref={(node) => { triggerRefs.current[index] = node; }}
                aria-haspopup="dialog"
                aria-label={`${d.discover.open}: ${copy.title}`}
              >
                <Image
                  src={category.coverImage}
                  alt=""
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw"
                  style={{ objectPosition: category.objectPosition }}
                />
                <span className="discover-card-shade" />
                <span className="discover-card-content">
                  <span className="discover-icon" aria-hidden="true"><Icon name={category.icon} size={26} /></span>
                  <span>
                    <strong>{copy.title}</strong>
                    <small>{copy.description}</small>
                    <em>{d.discover.openHint}<Icon name="arrow" size={15} /></em>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeMedia && activeCopy && (
        <div className="discover-lightbox" onMouseDown={(event) => { if (event.target === event.currentTarget) closeGallery(); }}>
          <div
            className="discover-lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`discover-dialog-${activeMedia.id}`}
            ref={dialogRef}
          >
            <header>
              <div>
                <p id={`discover-dialog-${activeMedia.id}`}>{activeCopy.title}</p>
                <span>{activeImage + 1} / {activeMedia.images.length}</span>
              </div>
              <button className="discover-lightbox-close" type="button" onClick={closeGallery} aria-label={d.discover.close}>
                <Icon name="close" size={25} />
              </button>
            </header>
            <div className="discover-lightbox-image">
              <Image
                src={activeMedia.images[activeImage]}
                alt={activeCopy.alts[activeImage]}
                fill
                sizes="100vw"
                priority
              />
            </div>
            <button className="discover-lightbox-nav prev" type="button" onClick={() => move(-1)} aria-label={d.discover.previous}>
              <Icon name="chevron" size={34} />
            </button>
            <button className="discover-lightbox-nav next" type="button" onClick={() => move(1)} aria-label={d.discover.next}>
              <Icon name="chevron" size={34} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
