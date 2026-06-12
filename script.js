const filters = document.querySelectorAll(".filter");
const publications = document.querySelectorAll(".publication-list article");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    publications.forEach((publication) => {
      const topics = publication.dataset.topic.split(" ");
      const shouldShow = filter === "all" || topics.includes(filter);
      publication.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
