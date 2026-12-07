import { useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import Lightbox from "./Lightbox.jsx";
import { ImageIcon, PencilIcon, PlusIcon } from "./icons.jsx";

export default function Life({ life, name, canEdit, onEdit }) {
  const { portrait, gallery, intro, story, quote } = life;
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryOffset = portrait ? 1 : 0;
  const photos = [
    ...(portrait ? [{ src: portrait, caption: name || "" }] : []),
    ...gallery.map((photo) => ({ src: photo.src, caption: photo.caption })),
  ];

  const openGallery = (index) => setLightboxIndex(galleryOffset + index);

  return (
    <section className="section container" id="life">
      <SectionHeading
        eyebrow="My life"
        title="This is my life."
        description="Photos, words, and the moments that make me who I am."
      />

      <div className="life__top">
        <div className="life__media" data-reveal>
          <div className={`life__portrait ${portrait ? "" : "life__portrait--empty"}`}>
            {portrait ? (
              <>
                <button
                  type="button"
                  className="life__portrait-open"
                  onClick={() => setLightboxIndex(0)}
                  aria-label="View photo"
                >
                  <img src={portrait} alt={`Portrait of ${name || "me"}`} />
                </button>
                {canEdit && (
                  <button type="button" className="life__photo-edit" onClick={onEdit}>
                    <PencilIcon />
                    Change photo
                  </button>
                )}
              </>
            ) : canEdit ? (
              <button type="button" className="life__portrait-empty" onClick={onEdit}>
                <span className="life__portrait-initials">{(name || "S").charAt(0)}</span>
                <span className="life__portrait-upload">
                  <ImageIcon />
                  Upload your photo
                </span>
              </button>
            ) : (
              <div className="life__portrait-empty life__portrait-empty--static">
                <span className="life__portrait-initials">{(name || "S").charAt(0)}</span>
              </div>
            )}
          </div>
        </div>

        <div className="life__story" data-reveal>
          {intro && <p className="life__intro">{intro}</p>}

          {story.length > 0 ? (
            story.map((paragraph, index) => <p key={index}>{paragraph}</p>)
          ) : canEdit ? (
            <div className="empty-state">
              <h3>Your story starts here.</h3>
              <p>
                Share your journey, your values, and what makes you you. Write as much or as
                little as you like.
              </p>
              <button type="button" className="btn btn--ghost btn--sm" onClick={onEdit}>
                <PencilIcon />
                Write your story
              </button>
            </div>
          ) : (
            <p className="life__note">Her story hasn&apos;t been added yet. Check back soon.</p>
          )}

          {quote && (
            <blockquote className="life__quote">
              <span aria-hidden="true">&ldquo;</span>
              {quote}
            </blockquote>
          )}
        </div>
      </div>

      <div className="life__gallery" data-reveal>
        <div className="life__gallery-head">
          <h3>Moments</h3>
          {canEdit && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={onEdit}>
              <PlusIcon />
              Add photos
            </button>
          )}
        </div>

        {gallery.length > 0 ? (
          <div className="gallery">
            {gallery.map((photo, index) => (
              <figure
                className="gallery__item"
                key={index}
                role="button"
                tabIndex={0}
                onClick={() => openGallery(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openGallery(index);
                  }
                }}
                aria-label={`View ${photo.caption || `photo ${index + 1}`}`}
              >
                <img src={photo.src} alt={photo.caption || `Photo ${index + 1}`} loading="lazy" />
                {photo.caption && <figcaption>{photo.caption}</figcaption>}
              </figure>
            ))}
          </div>
        ) : canEdit ? (
          <button type="button" className="gallery-empty" onClick={onEdit}>
            <ImageIcon />
            <span>Add photos to share your life</span>
          </button>
        ) : (
          <div className="gallery-empty gallery-empty--static">
            <ImageIcon />
            <span>No photos yet. Check back soon.</span>
          </div>
        )}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={photos}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={setLightboxIndex}
        />
      )}
    </section>
  );
}
