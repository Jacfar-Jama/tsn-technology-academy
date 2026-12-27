"use strict";
document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("home-courses");
  if (!container || typeof tsnCourses === "undefined") return;
  const visible = tsnCourses.filter(course => course.published === true).slice(0, 3);
  container.replaceChildren();
  if (!visible.length) {
    const message = document.createElement("p");
    message.textContent = "New training opportunities will be announced soon.";
    container.append(message);
    return;
  }
  visible.forEach(function (course) {
    const article = document.createElement("article");
    article.className = "course-card";
    const image = document.createElement("img");
    image.className = "course-image";
    image.src = course.image;
    image.alt = course.imageAlt;
    image.width = 960;
    image.height = 540;
    image.loading = "lazy";
    image.decoding = "async";
    const info = document.createElement("div");
    info.className = "course-info";
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = course.provider.toUpperCase();
    const title = document.createElement("h3");
    title.textContent = course.title;
    const description = document.createElement("p");
    description.textContent = course.description;
    const intake = document.createElement("div");
    intake.className = "course-date";
    intake.textContent = course.intake;
    const link = document.createElement("a");
    link.className = "course-link";
    link.href = "courses.html";
    link.textContent = "Explore course →";
    info.append(tag, title, description, intake, link);
    article.append(image, info);
    container.append(article);
  });
});
