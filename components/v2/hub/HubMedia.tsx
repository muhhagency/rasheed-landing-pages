import { HubVideo } from "./HubVideo";

// Background layers (rendered from the TapCeipt 3D model with real app screens): a still from the video (picture swaps to the mobile crop
// at 900px), the video on top, then the readability scrim. The still shows
// until the video plays, and stays if autoplay is blocked or motion reduced. The image alt carries
// the scene; the video repeats it in motion, so it is hidden from AT.
export function HubMedia({ alt }: { alt: string }) {
  return (
    <div className="hub-media">
      <picture>
        <source media="(max-width: 900px)" srcSet="/v2/poster-tap-mobile.webp" width={864} height={816} />
        <img className="hub-media__img" src="/v2/poster-tap.webp" alt={alt} width={1920} height={1080} fetchPriority="high" />
      </picture>
      <HubVideo src="/v2/hero-tap.mp4" mobileSrc="/v2/hero-tap-mobile.mp4" />
      <div className="hub-media__scrim" aria-hidden="true" />
    </div>
  );
}
