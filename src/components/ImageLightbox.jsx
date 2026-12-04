import { useEffect, useRef, useState } from "react";

const MIN_ZOOMABLE_WIDTH = 400;

/**
 * 全局图片放大 — 点击正文里的内容图，用原生 dialog 全屏预览。
 * 跳过：装饰图（空 alt）、小图标、链接内图片、已有独立预览的海报按钮、预览窗自身。
 */
export default function ImageLightbox() {
  const dialogRef = useRef(null);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    function handleClick(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const img = target.closest("img");
      if (!img) return;
      if (!img.alt) return;
      if (img.closest("dialog, a, button")) return;
      const width = img.naturalWidth || 0;
      if (width < MIN_ZOOMABLE_WIDTH) return;
      event.preventDefault();
      setCurrent({ src: img.currentSrc || img.src, alt: img.alt });
      dialogRef.current?.showModal();
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  function close() {
    dialogRef.current?.close();
    setCurrent(null);
  }

  return (
    <dialog
      className="team-poster-preview image-lightbox"
      ref={dialogRef}
      aria-label={current?.alt || "图片预览"}
      onClose={() => setCurrent(null)}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <button type="button" aria-label="关闭图片预览" onClick={close}>×</button>
      {current && <img src={current.src} alt={current.alt} />}
    </dialog>
  );
}
