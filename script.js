"use strict";

const API_KEY = "&apikey=a53223e1";
const API_URL = "http://www.omdbapi.com/?s=";

const searchInput = document.querySelector(".nav-search-input");
const searchBtn = document.querySelector(".nav-search-button");
const searchBtnContainer = document.querySelector(".nav-search-container");
const movieCards = document.querySelectorAll(".movie-card");
const moviesContainer = document.querySelector(".movies-container");
const errorText = document.querySelector(".error-text");

const renderError = function (message) {
  errorText.textContent = message;
  errorText.classList.remove("hidden-details");
};

const renderData = function (markup) {
  moviesContainer.insertAdjacentHTML("beforeend", markup);
};

const generateCardMarkup = function (data) {
  const markup = `
      <div class="movie-card">
        <img
          class="movie-card-image"
          src="${data.primaryImage.url}"
          alt="${data.originalTitle} ${data.type}"
        />
        <div class="movie-information">
          <p class="movie-information-title">${data.originalTitle}</p>
          <p class="movie-information-category">${
            data.genres
              ? data.genres
                  .slice(0, 3)
                  .map((genre) => genre)
                  .join(" - ")
              : data.startYear
          }</p>
          <div class="movie-information-details">
            <p class="movie-information-runtime details ${data.runtimeSeconds ? "" : "hidden-details"}">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="runtime-icon details-icon "
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" /></svg
              >${Math.floor(data.runtimeSeconds / 60 / 60) ? Math.floor(data.runtimeSeconds / 60 / 60) + "hr" : ""} ${(data.runtimeSeconds / 60) % 60 ? ((data.runtimeSeconds / 60) % 60) + "min" : ""}
            </p>
            <p class="movie-information-imdb-ratings details ${data.rating?.aggregateRating ? "" : "hidden-details"}">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="ratings-icon details-icon"
              >
                <path
                  d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
                /></svg
              >${data.rating?.aggregateRating || ""}
            </p>
          </div>
        </div>
        <p class="movie-plot hidden-plot">
          ${data.plot ? data.plot : ""}
        </p>
      </div>`;

  return markup;
};

const getData = async function (query = undefined) {
  try {
    if (!query) {
      const response = await fetch(`https://api.imdbapi.dev/titles`);

      if (!response.ok)
        throw new Error("Something went wrong. please try again.");

      const data = await response.json();

      if (!data) throw new Error("No results found.");

      data.titles.forEach((info) => {
        const markup = generateCardMarkup(info);
        renderData(markup);
      });
    } else {
      const response = await fetch(
        `https://api.imdbapi.dev/search/titles?query=${query}`,
      );

      if (!response.ok)
        throw new Error("Something went wrong. please try again.");

      const data = await response.json();

      if (!data) throw new Error("No results found.");

      moviesContainer.innerHTML = "";
      data.titles.forEach((info) => {
        const markup = generateCardMarkup(info);
        renderData(markup);
      });
    }
  } catch (err) {
    renderError(err.message);
    console.error(err);
  }
};

searchInput.addEventListener("keydown", function (e) {
  if (!searchInput.value) return;
  if (e.key === "Enter") {
    const query = searchInput.value;
    if (!query) return;
    getData(query);
    searchInput.value = "";
  }
});

searchBtn.addEventListener("click", function (e) {
  if (!searchInput.value) searchInput.classList.toggle("hidden");
  const query = searchInput.value;
  if (!query) return;
  getData(query);
  searchInput.value = "";
});

const togglePlotClass = function (e) {
  const card = e.target.closest(".movie-card");
  if (!card) return;
  const plot = card.querySelector(".movie-plot");
  if (!plot) return;
  plot.classList.toggle("hidden-plot");
};

["mouseover", "mouseout"].forEach((event) =>
  moviesContainer.addEventListener(event, togglePlotClass),
);

const init = function () {
  getData();
};

init();
