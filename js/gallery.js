// Adapted from the W3Schools Modal Images example.
var gallery = document.getElementById("gallery");
var largeImage = document.getElementById("large-image");
var closeButton = document.getElementById("close-image");
var selectedLink;

function openImage(link, title) {
  selectedLink = link;
  largeImage.src = link.href;
  largeImage.alt = link.querySelector("img").alt;
  document.getElementById("project-title").textContent = title;
  gallery.style.display = "flex";
  gallery.scrollTop = 0;
  document.body.style.overflow = "hidden";
  closeButton.focus();
  return false;
}

function closeImage() {
  gallery.style.display = "none";
  document.body.style.overflow = "";
  selectedLink.focus();
}

gallery.onclick = closeImage;

gallery.onkeydown = function (event) {
  if (event.key === "Escape") {
    closeImage();
  }
  if (event.key === "Tab") {
    event.preventDefault();
  }
};
