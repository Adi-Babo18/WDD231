import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        movie: "movie.html",
        movies: "movies.html",
        addReview: "add_review.html",
      },
    },
  },
});