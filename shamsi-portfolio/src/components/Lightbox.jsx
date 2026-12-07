import { useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./icons.jsx";

export default function Lightbox({ images, index, onClose, onIndexChange }) {
  const total = images.length;
  const current = images[index];

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && total > 1) {
        onIndexChange((index + 1) % total);
      } else if (event.key === "ArrowLeft" && total > 1) {
        onIndexChange((index - 1 + total) % total);
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, total, onClose, onIndexChange]);

  if (!current) return null;

  const goPrev = () => onIndexChange((index - 1 + total) % total);
  const goNext = () => onIndexChange((index + 1) % total);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={onClose}
    >
      <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close photo">
        <CloseIcon />
      </button>

      {total > 1 && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          aria-label="Previous photo"
          onClick={(event) => {
            event.stopPropagation();
            goPrev();
          }}
        >
          <ChevronLeftIcon />
        </button>
      )}

      <figure className="lightbox__figure" onClick={(event) => event.stopPropagation()}>
        <img src={current.src} alt={current.caption || "Photo"} />
        {current.caption && <figcaption>{current.caption}</figcaption>}
      </figure>

      {total > 1 && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          aria-label="Next photo"
          onClick={(event) => {
            event.stopPropagation();
            goNext();
          }}
        >
          <ChevronRightIcon />
        </button>
      )}

      {total > 1 && (
        <span className="lightbox__count">
          {index + 1} / {total}
        </span>
      )}
    </div>
  );
}
