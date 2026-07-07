"use strict";

const searchInput = document.querySelector(".nav-search-input");
const searchBtn = document.querySelector(".nav-search-button");
const searchBtnContainer = document.querySelector(".nav-search-container");

searchBtn.addEventListener("click", function () {
  if (!searchInput.value) searchInput.classList.toggle("hidden");
});
