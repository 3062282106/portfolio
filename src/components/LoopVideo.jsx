import { useEffect, useRef } from "react";

/**
 * 循环播放的短视频 — 用来替代动画 GIF 作展示素材。
 * 体积通常只有 GIF 的 1/5 到 1/10，滚出视口自动暂停省电。
 */
export default function LoopVideo({ src, alt, width, height, className = "" }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.play().catch(() => {});
      } else {
        element.pause();
      }
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      className={`loop-video ${className}`.trim()}
      aria-label={alt}
      width={width}
      height={height}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
