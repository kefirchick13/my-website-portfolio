"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { PhotoViewerOverlay } from "./PhotoViewerOverlay/PhotoViewerOverlay";
import styles from "./PhotoGroupViewer.module.scss";

type Props = {
  images: string[];
  altPrefix?: string;
  sizes?: string;
};

export function PhotoGroupViewer({ images, altPrefix = "", sizes }: Props) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const open = useCallback((index: number) => setSelectedIndex(index), []);
  const close = useCallback(() => setSelectedIndex(null), []);

  const goPrev = useCallback(() => {
    setSelectedIndex((i) => {
      if (i === null) return null;
      return i > 0 ? i - 1 : images.length - 1;
    });
  }, [images.length]);

  const goNext = useCallback(() => {
    setSelectedIndex((i) => {
      if (i === null) return null;
      return i < images.length - 1 ? i + 1 : 0;
    });
  }, [images.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, close, goPrev, goNext]);

  if (!images.length) return null;

  const count = Math.min(images.length, 6);
  const overflow = images.length > 6 ? images.length - 6 : 0;
  const layoutClass =
    count === 1
      ? styles.count1
      : count === 2
        ? styles.count2
        : count === 3
          ? styles.count3
          : count === 4
            ? styles.count4
            : count === 5
              ? styles.count5
              : styles.count6Plus;

  return (
    <>
      <div className={`${styles.root} ${layoutClass}`}>
        {images.slice(0, 6).map((src, i) => (
          <button
            key={i}
            type="button"
            className={styles.cell}
            onClick={() => open(i)}
            aria-label={altPrefix ? `View ${altPrefix} — ${i + 1}` : `View image ${i + 1}`}
          >
            <Image
              src={src}
              alt={altPrefix ? `${altPrefix} — ${i + 1}` : ""}
              fill
              sizes={sizes ?? "(max-width: 720px) 100vw, 420px"}
              className={styles.img}
            />
            {i === 5 && overflow > 0 && (
              <span className={styles.overflowBadge}>+{overflow}</span>
            )}
          </button>
        ))}
      </div>

      {selectedIndex !== null && (
        <PhotoViewerOverlay
          images={images}
          selectedIndex={selectedIndex}
          altPrefix={altPrefix}
          onClose={close}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </>
  );
}
