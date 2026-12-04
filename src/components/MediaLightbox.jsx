import { useEffect, useRef, useState } from "react";

const MIN_ZOOMABLE_WIDTH = 400;

/**
 * 全局媒体放大 — 点击正文里的内容图或循环视频，用原生 dialog 全屏预览。
 * 跳过：装饰图（空 alt）、小图标、链接/按钮内的媒体、带控制条的演示视频、预览窗自身。
 */
export default function MediaLightbox() {
  const dialogRef = useRef(null);
  const videoRef = useRef(null);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    function handleClick(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest("dialog")) return;

      const loopVideo = target.closest("video.loop-video");
      if (loopVideo) {
        event.preventDefault();
        const src = loopVideo.currentSrc || loopVideo.querySelector("source")?.src;
        if (!src) return;
        setCurrent({ kind: "video", src, alt: loopVideo.getAttribute("aria-label") || "" });
        dialogRef.current?.showModal();
        return;
      }

      const img = target.closest("img");
      if (!img) return;
      if (!img.alt) return;
      if (img.closest("a, button")) return;
      const width = img.naturalWidth || 0;
      if (width < MIN_ZOOMABLE_WIDTH) return;
      event.preventDefault();
      setCurrent({ kind: "image", src: img.currentSrc || img.src, alt: img.alt });
      dialogRef.current?.showModal();
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  function close() {
    videoRef.current?.pause();
    dialogRef.current?.close();
    setCurrent(null);
  }

  return (
    <dialog
      className="team-poster-preview media-lightbox"
      ref={dialogRef}
      aria-label={current?.alt || "媒体预览"}
      onClose={() => {
        videoRef.current?.pause();
        setCurrent(null);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <button type="button" aria-label="关闭预览" onClick={close}>×</button>
      {current?.kind === "image" && <img src={current.src} alt={current.alt} />}
      {current?.kind === "video" && (
        <video ref={videoRef} src={current.src} aria-label={current.alt} autoPlay muted loop controls playsInline />
      )}
    </dialog>
  );
}
