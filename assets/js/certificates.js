"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const albums = document.getElementById("certificate-albums");
  const detail = document.getElementById("certificate-album-detail");
  const gallery = document.getElementById("certificate-photos");
  const empty = document.getElementById("certificate-empty");
  const viewer = document.getElementById("certificate-viewer");
  if (!albums || !detail || !gallery || !empty || !viewer || typeof tsnCertificates === "undefined") return;

  const fullPhoto = document.getElementById("certificate-full-photo");
  const viewerTitle = document.getElementById("certificate-photo-title");
  const counter = document.getElementById("certificate-photo-counter");
  const previous = document.getElementById("certificate-previous");
  const next = document.getElementById("certificate-next");
  const albumTitle = document.getElementById("certificate-album-title");
  let activePhotos = [];
  let activeIndex = 0;
  let activeAlbumButton = null;

  function showPhoto(index) {
    activeIndex = (index + activePhotos.length) % activePhotos.length;
    const photo = activePhotos[activeIndex];
    fullPhoto.src = photo.image;
    fullPhoto.alt = photo.alt;
    viewerTitle.textContent = albumTitle.textContent;
    counter.textContent = (activeIndex + 1) + " / " + activePhotos.length;
  }

  previous.addEventListener("click", function () { showPhoto(activeIndex - 1); });
  next.addEventListener("click", function () { showPhoto(activeIndex + 1); });
  viewer.querySelector(".photo-close").addEventListener("click", function () { viewer.close(); });
  viewer.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(activeIndex + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  viewer.addEventListener("click", function (event) {
    if (event.target === viewer) {
      const bounds = viewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    }
  });
  viewer.addEventListener("close", function () { fullPhoto.removeAttribute("src"); });

  document.getElementById("certificate-album-back").addEventListener("click", function () {
    detail.hidden = true;
    albums.hidden = false;
    gallery.replaceChildren();
    if (activeAlbumButton) activeAlbumButton.focus();
  });

  const grouped = new Map();
  tsnCertificates.filter(photo => photo.image && photo.alt).forEach(function (photo) {
    const name = photo.album || "Certificate presentations";
    if (!grouped.has(name)) grouped.set(name, []);
    grouped.get(name).push(photo);
  });
  empty.hidden = grouped.size > 0;

  grouped.forEach(function (photos, name) {
    const albumButton = document.createElement("button");
    albumButton.className = "album-card";
    albumButton.type = "button";
    albumButton.setAttribute("aria-label", "Open album: " + name + ", " + photos.length + " photos");
    const cover = document.createElement("img");
    cover.src = photos[0].image;
    cover.alt = "";
    cover.width = 960;
    cover.height = 720;
    cover.loading = "lazy";
    const info = document.createElement("span");
    info.className = "album-card-info";
    const title = document.createElement("span");
    title.className = "album-card-title";
    title.textContent = name;
    const count = document.createElement("span");
    count.className = "album-card-count";
    count.textContent = photos.length + (photos.length === 1 ? " photo" : " photos") + " · View album →";
    info.append(title, count);
    albumButton.append(cover, info);
    albumButton.addEventListener("click", function () {
      activeAlbumButton = albumButton;
      activePhotos = photos;
      albums.hidden = true;
      detail.hidden = false;
      albumTitle.textContent = name;
      document.getElementById("certificate-album-count").textContent = photos.length + (photos.length === 1 ? " photo" : " photos");
      previous.disabled = next.disabled = photos.length < 2;
      gallery.replaceChildren();
      photos.forEach(function (photo, index) {
        const button = document.createElement("button");
        button.className = "certificate-photo-button";
        button.type = "button";
        button.setAttribute("aria-label", "View photo " + (index + 1) + " of " + photos.length);
        button.setAttribute("aria-haspopup", "dialog");
        const image = document.createElement("img");
        image.src = photo.image;
        image.alt = photo.alt;
        image.width = 960;
        image.height = 720;
        image.loading = "lazy";
        image.decoding = "async";
        button.append(image);
        button.addEventListener("click", function () {
          showPhoto(index);
          viewer.showModal();
        });
        gallery.append(button);
      });
      albumTitle.focus();
    });
    albums.append(albumButton);
  });
});
