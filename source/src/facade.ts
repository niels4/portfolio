import { must } from "./dom.ts"

/** The poster (a 1080p frame of the video, in images/) loads at once; the YouTube player only after a click, so the first load stays light. */
export function initVideo(): void {
  const facade = must<HTMLElement>(".video-facade")
  const button = must<HTMLButtonElement>(".video-play", facade)
  button.addEventListener("click", () => {
    const id = facade.dataset["videoId"] ?? ""
    const frame = document.createElement("iframe")
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&rel=0`
    frame.title = "ProtectWise interface video"
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"
    frame.referrerPolicy = "strict-origin-when-cross-origin"
    frame.allowFullscreen = true
    button.replaceWith(frame)
    frame.focus()
  })
}
