"use client";

import { useCallback, useEffect, useRef } from "react";
import styles from "./PhotoViewerOverlay.module.scss";

type Props = {
  images: string[];
  selectedIndex: number;
  altPrefix: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

const SWIPE_THRESHOLD = 50;

export function PhotoViewerOverlay({
  images,
  selectedIndex,
  altPrefix,
  onClose,
  onPrev,
  onNext,
}: Props) {
  const touchStartX = useRef<number | null>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const hasMultiple = images.length > 1;

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      if (!hasMultiple) return;
      e.preventDefault();
      if (e.deltaY > 0) onNext();
      else if (e.deltaY < 0) onPrev();
    },
    [hasMultiple, onPrev, onNext]
  );

  useEffect(() => {
    if (!hasMultiple) return;
    const el = backdropRef.current;
    if (!el) return;
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [hasMultiple, handleWheel]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const start = touchStartX.current;
      touchStartX.current = null;
      if (start === null || !hasMultiple) return;
      const end = e.changedTouches[0].clientX;
      const diff = start - end;
      if (diff > SWIPE_THRESHOLD) onNext();
      else if (diff < -SWIPE_THRESHOLD) onPrev();
    },
    [hasMultiple, onPrev, onNext]
  );

  return (
    <div
      ref={backdropRef}
      className={styles.viewerBackdrop}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      <button
        type="button"
        className={styles.closeBtn}
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close"
      >
        ×
      </button>
      {hasMultiple && (
        <>
          <button
            type="button"
            className={`${styles.navBtn} ${styles.navPrev}`}
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            type="button"
            className={`${styles.navBtn} ${styles.navNext}`}
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next image"
          >
            ›
          </button>
        </>
      )}
      <div
        className={styles.viewerContent}
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[selectedIndex]}
          alt={altPrefix ? `${altPrefix} — ${selectedIndex + 1}` : ""}
          className={styles.viewerImage}
          draggable={false}
        />
      </div>
    </div>
  );
}
