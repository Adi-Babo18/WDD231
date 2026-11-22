import { saveReview } from "./storage.js";
import {
  fetchMovies,
  searchMovies,
  fetchGenres,
} from "./movies.mjs";

const search = document.querySelector("#search");
const genre = document.querySelector("#genre");
const movieList = document.querySelector("#movie-list");
const reviewForm = document.querySelector("#review-form-element");
const message = document.querySelector("#message");
const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

let movies = [];

function displayMovies(movieListData) {
  movieList.innerHTML = "";

  movieListData.forEach((movie, index) => {
    const card = document.createElement("article");
    card.classList.add("movie-card", "movie-card-animation");
    card.style.animationDelay = `${index * 0.2}s`;

    const image = document.createElement("img");

    image.src = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "https://placehold.co/500x750?text=No+Poster";

    image.alt = `${movie.title} poster`;

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const description = document.createElement("p");
    description.textContent =
      movie.overview || "No description available.";

    const link = document.createElement("a");
    link.href = `movie.html?id=${movie.id}`;
    link.textContent = "Read More";

    card.append(image, title, description, link);
    movieList.appendChild(card);
  });
}

async function loadMovies() {
  try {
    movies = await fetchMovies();
    displayMovies(movies);
  } catch (error) {
    movieList.textContent = "Unable to load movies.";
    console.error(error);
  }
}

async function loadGenres() {
  try {
    const genres = await fetchGenres();

    genres.forEach((item) => {
      const option = document.createElement("option");

      option.value = item.id;
      option.textContent = item.name;

      genre.appendChild(option);
    });
  } catch (error) {
    console.error("Could not load genres:", error);
  }
}

async function handleSearch() {
  const searchText = search.value.trim();

  try {
    if (searchText === "") {
      movies = await fetchMovies();
    } else {
      movies = await searchMovies(searchText);
    }

    filterMovies();
  } catch (error) {
    console.error("Search failed:", error);
  }
}

function filterMovies() {
  const selectedGenre = genre.value;

  const filteredMovies = movies.filter((movie) => {
    if (selectedGenre === "all") {
      return true;
    }

    return movie.genre_ids?.includes(Number(selectedGenre));
  });

  displayMovies(filteredMovies);
}

function saveUserReview(event) {
  event.preventDefault();

  const review = {
    movie: document.querySelector("#movie-name").value,
    rating: document.querySelector("#rating").value,
    review: document.querySelector("#review").value,
  };

  saveReview(review);

  message.textContent = "Your review was saved!";
  message.classList.add("show-message");

  reviewForm.reset();
}

function toggleMenu() {
  const menuIsOpen =
    menuButton.getAttribute("aria-expanded") === "true";

  const newMenuState = !menuIsOpen;

  menuButton.setAttribute("aria-expanded", newMenuState);
  menuButton.setAttribute(
    "aria-label",
    newMenuState ? "Close menu" : "Open menu"
  );

  mainNav.classList.toggle("show-menu", newMenuState);
}

search.addEventListener("input", handleSearch);
genre.addEventListener("change", filterMovies);
reviewForm.addEventListener("submit", saveUserReview);
menuButton.addEventListener("click", toggleMenu);

loadMovies();
loadGenres();