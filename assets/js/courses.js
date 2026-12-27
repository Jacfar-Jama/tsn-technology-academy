"use strict";
document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("course-list");
  const filter = document.getElementById("course-filter");
  if (!container || typeof tsnCourses === "undefined") return;
  const available = tsnCourses.filter(course => course.published === true);
  function displayCourses(category) {
    container.replaceChildren();
    const selected = category === "all" ? available : available.filter(course => course.category === category);
    if (!selected.length) {
      const message = document.createElement("p");
      message.textContent = "No courses are currently listed in this category.";
      container.append(message);
      return;
    }
    selected.forEach(function (course) {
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
      const level = document.createElement("p");
      level.textContent = "Level: " + course.level;
      const intake = document.createElement("div");
      intake.className = "course-date";
      intake.textContent = course.intake;
      const link = document.createElement("a");
      link.className = "course-link";
      link.href = "https://wa.me/252637979800?text=" + encodeURIComponent("Hello TSN Technology Academy, I would like information about " + course.title + ".");
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Enquire about this course →";
      info.append(tag, title, description, level, intake, link);
      article.append(image, info);
      container.append(article);
    });
  }
  displayCourses("all");
  if (filter) filter.addEventListener("change", function () { displayCourses(filter.value); });
});
