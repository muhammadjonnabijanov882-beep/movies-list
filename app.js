// wrap elementini tutib olaman
const API_KEY = "2fe1c094670bf243c67aea4ca2e5692b";

const wrap = document.querySelector(".wrap")

async function getMovies() {
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=ru-RU`
  );

  const data = await response.json();

  data.results.map(item => {
    const card = document.createElement("div")
    card.classList.add("card")
    card.innerHTML = `
            <div class="card__img">
                <img src="https://image.tmdb.org/t/p/w500${item.poster_path}" alt="item.title" width="200px">
            </div>
            <div class="card__body">
                <h3>${item.title}</h3>
                <p>date: ${item.release_date}</p>
            </div>
        `
        wrap.appendChild(card)
  })

}

getMovies();
