export default function playingEffect(url) {
  const ifDocs = document.body.getAttribute("audio-effect-play") === "true";
  if (!ifDocs) return;
  const audio = new Audio(url);
  audio.play();
}