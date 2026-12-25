/* LT Hub™ Movie Finder
   Movie Search Interface
*/

document.addEventListener("DOMContentLoaded", function () {

    const searchForm = document.getElementById("search-form");
    const searchInput = document.getElementById("movie-search");
    const movieResults = document.getElementById("movie-results");

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const movieName = searchInput.value.trim();

        if (!movieName) {
            movieResults.textContent = "Please enter a movie title.";
            return;
        }

        movieResults.textContent =
            "Search interface ready. Movie database connection is the next development step.";

        console.log("Movie search requested:", movieName);

    });

});