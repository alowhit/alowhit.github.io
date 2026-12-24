const reel = document.querySelector(".reel");
const player = reel.querySelector("video");
const items = reel.querySelectorAll("nav a");
for (const link of items) {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    if (!link.hasAttribute("aria-current")) {
      for (const other of items) other.removeAttribute("aria-current");
      link.setAttribute("aria-current", "true");
      player.poster = link.querySelector("img").src;
      player.src = link.href;
      player.setAttribute("aria-label", link.dataset.title);
      reel.querySelector("#shot-name").textContent = link.dataset.title;
      reel.querySelector("#shot-text").textContent = link.dataset.desc;
    }
    if (player.getBoundingClientRect().top < 0) player.scrollIntoView({block:"center"});
    player.play().catch(error => {
      if (error.name === "NotSupportedError") window.location.assign(link.href);
    });
  });
}
