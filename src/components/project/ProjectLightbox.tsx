import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRightIcon } from '@/components/ui/ArrowRightIcon';
import { EASE_OUT } from '@/lib/motion';
import type { ImageAsset } from '@/types/content';

interface ProjectLightboxProps {
  title: string;
  images: ImageAsset[];
  index: number;
  onClose: () => void;
  onNavigate: (direction: 1 | -1) => void;
}

const controlClasses =
  'flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors duration-150 hover:border-highlight hover:bg-highlight hover:text-on-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

/**
 * Modal image viewer. Focus moves to the close button, Tab stays inside the
 * dialog, Escape closes it, and the arrow keys move between gallery images.
 */
export function ProjectLightbox({
  title,
  images,
  index,
  onClose,
  onNavigate,
}: ProjectLightboxProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();

    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const bodyPaddingRight = Number.parseFloat(getComputedStyle(body).paddingRight) || 0;

    body.style.overflow = 'hidden';

    // Replace the width taken by a classic scrollbar so hiding it does not shift
    // the page behind the dialog.
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${bodyPaddingRight + scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      restoreFocusRef.current?.focus();
    };
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowRight' && images.length > 1) {
        event.preventDefault();
        onNavigate(1);
        return;
      }

      if (event.key === 'ArrowLeft' && images.length > 1) {
        event.preventDefault();
        onNavigate(-1);
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      );

      if (!focusable || focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) {
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [images.length, onClose, onNavigate],
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const image = images[index];

  if (!image) {
    return null;
  }

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image viewer`}
      aria-describedby="project-lightbox-instructions"
      className="fixed inset-0 z-[100] flex flex-col bg-[rgb(7_21_31_/_0.95)]"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <p id="project-lightbox-instructions" className="sr-only">
        Use the left and right arrow keys to move between images. Press Escape to close.
      </p>

      {/* Chrome stays outside the image so no control ever covers the slide. */}
      <header className="flex shrink-0 items-center justify-between gap-4 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2 md:px-8 md:pt-5">
        <p className="min-w-0 truncate text-small font-medium text-white/70">{title}</p>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className={controlClasses}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
            focusable="false"
            className="size-5"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </header>

      <div
        className="flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 py-1 md:px-10 md:py-4"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <motion.img
          key={`${image.src}-${index}`}
          src={image.src}
          width={image.width}
          height={image.height}
          alt={`${title} — image ${index + 1} of ${images.length}`}
          decoding="async"
          className="max-h-full max-w-full rounded-md object-contain shadow-card-hover"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.25,
            ease: EASE_OUT,
          }}
        />
      </div>

      <footer className="flex shrink-0 items-center justify-center gap-5 px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:gap-6 md:pt-3 md:pb-6">
        {images.length > 1 ? (
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            aria-label="Previous image"
            className={controlClasses}
          >
            <ArrowRightIcon className="size-6 rotate-180" />
          </button>
        ) : null}

        <p
          aria-live="polite"
          aria-atomic="true"
          className="min-w-14 text-center text-small font-medium text-white/80 tabular-nums"
        >
          {index + 1} / {images.length}
        </p>

        {images.length > 1 ? (
          <button
            type="button"
            onClick={() => onNavigate(1)}
            aria-label="Next image"
            className={controlClasses}
          >
            <ArrowRightIcon className="size-6" />
          </button>
        ) : null}
      </footer>
    </motion.div>,
    document.body,
  );
}
