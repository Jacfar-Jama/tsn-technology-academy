"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const gallery = document.getElementById("certificate-photos");
  const empty = document.getElementById("certificate-empty");
  const viewer = document.getElementById("certificate-viewer");
  if (!gallery || !empty || !viewer || typeof tsnCertificates === "undefined") return;

  const fullPhoto = document.getElementById("certificate-full-photo");
  const viewerTitle = document.getElementById("certificate-photo-title");
  const viewerCaption = document.getElementById("certificate-photo-caption");

  viewer.querySelector(".photo-close").addEventListener("click", function () {
    viewer.close();
  });
  viewer.addEventListener("click", function (event) {
    if (event.target === viewer) {
      const bounds = viewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    }
  });
  viewer.addEventListener("close", function () {
    fullPhoto.removeAttribute("src");
  });

  const photos = tsnCertificates.filter(photo => photo.image && photo.alt && photo.title);
  empty.hidden = photos.length > 0;
  photos.forEach(function (photo) {
    const figure = document.createElement("figure");
    figure.className = "certificate-card";
    const button = document.createElement("button");
    button.className = "certificate-photo-button";
    button.type = "button";
    button.setAttribute("aria-label", "View photo: " + photo.title);
    button.setAttribute("aria-haspopup", "dialog");
    const image = document.createElement("img");
    image.src = photo.image;
    image.alt = photo.alt;
    image.width = 960;
    image.height = 720;
    image.loading = "lazy";
    image.decoding = "async";
    const hint = document.createElement("span");
    hint.className = "certificate-photo-hint";
    hint.textContent = "View full photo ↗";
    hint.setAttribute("aria-hidden", "true");
    button.append(image, hint);

    const caption = document.createElement("figcaption");
    const title = document.createElement("h3");
    title.textContent = photo.title;
    caption.append(title);
    const details = [];
    if (photo.course) details.push(photo.course);
    if (photo.date && /^\d{4}-\d{2}-\d{2}$/.test(photo.date)) {
      const date = new Date(photo.date + "T00:00:00");
      if (!Number.isNaN(date.getTime())) {
        details.push(date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
      }
    }
    if (details.length) {
      const description = document.createElement("p");
      description.textContent = details.join(" · ");
      caption.append(description);
    }
    button.addEventListener("click", function () {
      fullPhoto.src = photo.image;
      fullPhoto.alt = photo.alt;
      viewerTitle.textContent = photo.title;
      viewerCaption.textContent = details.join(" · ");
      viewer.showModal();
    });
    figure.append(button, caption);
    gallery.append(figure);
  });
});
