/*
  Paste your YouTube, Vimeo or direct video links between the quote marks.
  Leave a line empty to keep that polished "Video coming soon" panel.
*/
const VIDEO_URLS = {
  scanner: "",
  mapbox: "",
};

// Replace this with the email address that should receive login requests.
// Example: "hello@yourcompany.co.uk"
const CONTACT_EMAIL = "";

function getEmbedUrl(videoUrl) {
  try {
    const url = new URL(videoUrl);
    if (url.hostname.includes("youtu.be")) return `https://www.youtube.com/embed/${url.pathname.slice(1)}`;
    if (url.hostname.includes("youtube.com")) {
      const id = url.searchParams.get("v") || url.pathname.split("/").pop();
      return id ? `https://www.youtube.com/embed/${id}` : "";
    }
    if (url.hostname.includes("vimeo.com")) return `https://player.vimeo.com/video/${url.pathname.split("/").pop()}`;
    return videoUrl;
  } catch {
    return "";
  }
}

let videosAdded = 0;
Object.entries(VIDEO_URLS).forEach(([name, videoUrl]) => {
  if (!videoUrl.trim()) return;
  const container = document.querySelector(`[data-video="${name}"]`);
  const embedUrl = getEmbedUrl(videoUrl);
  if (!container || !embedUrl) return;

  const frame = document.createElement("iframe");
  frame.src = embedUrl;
  frame.title = name === "scanner" ? "Scanner walkthrough" : "Mapbox token setup";
  frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  frame.allowFullscreen = true;
  container.replaceChildren(frame);
  videosAdded += 1;
});

if (videosAdded) {
  document.querySelector("#video-help").textContent = videosAdded === 2
    ? "Watch the guides above, then open the scanner when you are ready."
    : "One guide is ready above. The remaining guide will be added shortly.";
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    // Native smooth scrolling is used; this only keeps keyboard focus predictable.
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.setAttribute("tabindex", "-1");
  });
});

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.querySelector("#contact-note");
    if (!CONTACT_EMAIL.trim()) {
      note.textContent = "The contact email is still being set up. Please check back shortly.";
      note.classList.add("form-error");
      return;
    }

    const fields = Object.fromEntries(new FormData(contactForm).entries());
    const subject = "Commercial Solar Opportunity Finder — access request";
    const body = [
      "Hello, I would like to request access to the Commercial Solar Opportunity Finder.",
      "",
      `Name: ${fields.name || ""}`,
      `Work email: ${fields.email || ""}`,
      `Company: ${fields.company || ""}`,
      `How I would use the scanner: ${fields.message || ""}`,
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
