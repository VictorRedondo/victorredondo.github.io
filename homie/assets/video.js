// Click-to-play YouTube: nothing is loaded from YouTube until the visitor clicks.
document.querySelectorAll(".video[data-yt]").forEach(box => {
  const id = box.dataset.yt;
  if (!/^[\w-]{11}$/.test(id)) return;
  box.querySelector("button").addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
    f.title = "Homie video";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    box.replaceChildren(f);
  });
});
