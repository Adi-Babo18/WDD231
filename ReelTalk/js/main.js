import {
  saveReview,
  getReviews,
} from "./storage.js";
import "./menu.js";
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

const savedReviewsList = document.querySelector("#saved-reviews-list");
const savedReviewsMessage = document.querySelector("#saved-reviews-message");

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
    date: new Date().toLocaleDateString(),
  };

  saveReview(review);

  message.textContent = "Your review was saved!";
  message.classList.add("show-message");

  reviewForm.reset();

  displaySavedReviews();
}

function displaySavedReviews() {
  const reviews = getReviews();

  savedReviewsList.innerHTML = "";

  if (reviews.length === 0) {
    savedReviewsMessage.textContent =
      "No reviews have been added yet.";

    return;
  }

  savedReviewsMessage.textContent = "";

  reviews.forEach((review) => {
    const reviewItem = document.createElement("li");

    reviewItem.classList.add("saved-review");

    reviewItem.innerHTML = `
      <h3>${review.movie}</h3>

      <p class="saved-review-rating">
        ${"★".repeat(Number(review.rating))}
      </p>

      <p>${review.review}</p>

      <small>
        Added on ${review.date || "an earlier date"}
      </small>
    `;

    savedReviewsList.appendChild(reviewItem);
  });
}

search.addEventListener("input", handleSearch);
genre.addEventListener("change", filterMovies);
reviewForm.addEventListener("submit", saveUserReview);

loadMovies();
loadGenres();
displaySavedReviews();