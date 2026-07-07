"use strict";

const API_KEY = "a53223e1";
const API_URL = "http://www.omdbapi.com/?i=tt3896198&apikey=";

const searchInput = document.querySelector(".nav-search-input");
const searchBtn = document.querySelector(".nav-search-button");
const searchBtnContainer = document.querySelector(".nav-search-container");
const movieCards = document.querySelectorAll(".movie-card");

const renderData = function (markup) {};

const generateCardMarkup = function (data) {
  const markup = `
    <div class="movie-card">
      <img
        class="movie-card-image"
        src="${data.Poster}"
        alt=""
      />
      <div class="movie-information">
        <p class="movie-information-title">Hannibal</p>
        <p class="movie-information-category">Crime - Drama - Thriller</p>
        <div class="movie-information-details">
          <p class="movie-information-rated details">R</p>
          <p class="movie-information-runtime details">2h 11m</p>
          <p class="movie-information-imdb-ratings details">6.8</p>
        </div>
      </div>
      <p class="movie-plot hidden-plot">
        Living in exile, Dr. Hannibal Lecter tries to reconnect with now
        disgraced F.B.I. Agent Clarice Starling, and finds himself a target
        of revenge from a powerful victim.
      </p>
    </div>`;
};

const getData = async function (dataUrl, apiKey) {
  const response = await fetch(`${dataUrl}${apiKey}`);
  const data = await response.json();

  const markup = generateCardMarkup(data);

  renderData(markup);

  console.log(data);
};

getData(API_URL, API_KEY);

searchBtn.addEventListener("click", function () {
  if (!searchInput.value) searchInput.classList.toggle("hidden");
});

movieCards.forEach((card) =>
  card.addEventListener("mouseover", function () {
    const plot = card.querySelector(".movie-plot");
    if (!plot) return;
    plot.classList.toggle("hidden-plot");
  }),
);

movieCards.forEach((card) =>
  card.addEventListener("mouseout", function () {
    const plot = card.querySelector(".movie-plot");
    if (!plot) return;
    plot.classList.toggle("hidden-plot");
  }),
);
