import { saveReview } from "./storage.js";

const reviewForm = document.querySelector("#new-review-form");
const reviewMessage = document.querySelector("#review-message");
reviewForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const review = {
    movie: document.querySelector("#movie-name").value,
    rating: document.querySelector("#rating").value,
    review: document.querySelector("#review").value,
  };
  saveReview(review);
  reviewMessage.textContent = "Your review was saved!";
  reviewMessage.classList.add("show-message");
  reviewForm.reset();
});