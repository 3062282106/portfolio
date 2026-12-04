import { useEffect, useRef } from "react";

/**
 * 演示视频 — 滚动进入视口自动播放，离开暂停。
 * 统一 muted + loop，避免浏览器的自动播放拦截；需要声音可点控制条解除静音。
 */
export default function DemoVideo({ title, video, poster, width, height, ariaLabel, className = "platform-demo-video" }) {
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
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      aria-label={ariaLabel || `${title}演示`}
      width={width}
      height={height}
      controls
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
    >
      <source src={video} type="video/mp4" />
      <a href={video}>查看{title}演示视频</a>
    </video>
  );
}
